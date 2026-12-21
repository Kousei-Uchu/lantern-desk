import fs from 'fs';
import vm from 'vm';
import path from 'path';

const htmlPath = path.resolve('musical_memories_arc2_full_demo.html');
const html = fs.readFileSync(htmlPath, 'utf8');
const script = html.match(/<script>\s*\n\(\(\)=>\{([\s\S]*?)\}\)\(\);\s*\n<\/script>/)?.[0]
  ?.replace(/^<script>\s*/, '').replace(/\s*<\/script>$/, '');
if (!script) { console.error('SCRIPT NOT FOUND'); process.exit(2); }

const LOG = [];
const log = (...a) => { const line = a.map(x => typeof x === 'string' ? x : JSON.stringify(x)).join(' '); LOG.push(line); console.log(line); };
const section = (t) => log(`\n=== ${t} ===`);

class AudioMock {
  static all = [];
  constructor(src='') {
    this.src = String(src);
    this.loop = false;
    this.volume = 1;
    this.currentTime = 0;
    this.paused = true;
    this.ended = false;
    this._plays = 0; this._pauses = 0;
    this._events = [];
    AudioMock.all.push(this);
    log(`[AUDIO:new] src=${this.src}`);
  }
  play() { this.paused = false; this._plays++; this._events.push({t:'play',ct:this.currentTime,vol:this.volume,loop:this.loop,src:this.src}); log(`[AUDIO:play] #${this._plays} src=${this.src} vol=${this.volume} loop=${this.loop} ct=${this.currentTime}`); return Promise.resolve(); }
  pause() { this.paused = true; this._pauses++; this._events.push({t:'pause',ct:this.currentTime,src:this.src}); log(`[AUDIO:pause] #${this._pauses} src=${this.src} ct=${this.currentTime}`); }
  load() { log(`[AUDIO:load] src=${this.src}`); }
  addEventListener(){} removeEventListener(){}
}

class AudioCtxMock {
  constructor(){ this.currentTime=0; this.destination={}; this.state='running'; log('[AudioContext] created'); }
  createGain(){ return {gain:{value:1,setValueAtTime(){},linearRampToValueAtTime(){},exponentialRampToValueAtTime(){}},connect(){},disconnect(){}}; }
  createOscillator(){ return {type:'sine',frequency:{value:440},connect(){},start(){},stop(){},disconnect(){}}; }
  createBuffer(){ return {getChannelData:()=>new Float32Array(10)}; }
  createBufferSource(){ return {buffer:null,loop:false,connect(){},start(){},stop(){},disconnect(){}}; }
  createBiquadFilter(){ return {type:'lowpass',frequency:{value:0},connect(){},disconnect(){}}; }
  resume(){ return Promise.resolve(); }
}

function makeClassList(el){
  const s=new Set();
  return { add(...a){a.forEach(x=>s.add(x)); el._class=[...s].join(' ');}, remove(...a){a.forEach(x=>s.delete(x)); el._class=[...s].join(' ');}, contains(x){return s.has(x);}, toggle(x,on){const v=on===undefined?!s.has(x):!!on; v?s.add(x):s.delete(x); el._class=[...s].join(' '); return v;} };
}
function makeStyle(){ return new Proxy({},{set:(o,k,v)=>{o[k]=v; return true;}, get:(o,k)=>o[k]??''}); }
function makeEl(tag='div', id=''){
  const listeners={};
  const el={ tagName:tag.toUpperCase(), id, children:[], style:makeStyle(), dataset:{}, width:320,height:192, value:'', textContent:'', innerHTML:'', hidden:false, className:'', _class:'',
    classList:null,
    appendChild(c){this.children.push(c); c.parentNode=this; return c;},
    append(...cs){cs.forEach(c=>this.appendChild(typeof c==='string'?makeEl('text'):c));},
    removeChild(c){this.children=this.children.filter(x=>x!==c);},
    replaceChildren(...cs){this.children=[]; cs.forEach(c=>this.appendChild(c));},
    setAttribute(k,v){this[k]=v; if(k==='id') this.id=v;},
    getAttribute(k){return this[k];},
    addEventListener(ev,fn){(listeners[ev]=listeners[ev]||[]).push(fn);},
    removeEventListener(ev,fn){listeners[ev]=(listeners[ev]||[]).filter(f=>f!==fn);},
    dispatchEvent(e){ (listeners[e.type]||[]).forEach(fn=>fn(e)); if(this['on'+e.type]) this['on'+e.type](e); },
    click(){ if(this.onclick) this.onclick({preventDefault(){},currentTarget:this,target:this}); this.dispatchEvent({type:'click',preventDefault(){},currentTarget:this,target:this}); },
    focus(){}, blur(){},
    getContext(){ return new Proxy({canvas:el, measureText:()=>({width:8}), getImageData:()=>({data:[]}), putImageData(){}, createLinearGradient:()=>({addColorStop(){}}), createRadialGradient:()=>({addColorStop(){}}), createPattern:()=>null, drawImage(){}, fillRect(){}, clearRect(){}, beginPath(){}, moveTo(){}, lineTo(){}, arc(){}, fill(){}, stroke(){}, strokeRect(){}, fillText(){}, save(){}, restore(){}, translate(){}, scale(){}, rotate(){}, setTransform(){}, fillStyle:'', strokeStyle:'', lineWidth:1, font:'', textAlign:'', textBaseline:'', globalAlpha:1, globalCompositeOperation:'source-over', lineJoin:'miter', lineCap:'butt'}, {get:(o,k)=>k in o?o[k]:(()=>{})}); },
    querySelector(sel){ return this.querySelectorAll(sel)[0]||null; },
    querySelectorAll(sel){ return findAll(this, sel); },
  };
  el.classList=makeClassList(el);
  if(id) el.id=id;
  return el;
}
function matchesSimple(el, sel){
  if(!el||!el.tagName) return false;
  if(sel.startsWith('#')) return el.id===sel.slice(1);
  if(sel.startsWith('.')) return (el._class||el.className||'').split(/\s+/).includes(sel.slice(1));
  if(sel.includes('[')){
    const m=sel.match(/^([a-zA-Z0-9_-]*)\[data-([^=]+)="([^"]+)"\]$/);
    if(m){ if(m[1] && el.tagName!==m[1].toUpperCase()) return false; return (el.dataset?.[m[2].replace(/-([a-z])/g,(_,c)=>c.toUpperCase())]||el.dataset?.[m[2]])==m[3]; }
  }
  return el.tagName.toLowerCase()===sel.toLowerCase();
}
function findAll(root, sel){
  const out=[]; const walk=n=>{ (n.children||[]).forEach(c=>{ if(matchesSimple(c,sel)) out.push(c); walk(c); }); };
  // handle comma selectors
  if(sel.includes(',')) return sel.split(',').flatMap(s=>findAll(root,s.trim()));
  // handle descendant
  const parts=sel.trim().split(/\s+/);
  if(parts.length===1){ walk(root); return out; }
  // simple two-part descendant
  const [a,b]=parts;
  const parents=findAll(root,a);
  parents.forEach(p=>out.push(...findAll(p,b)));
  return out;
}

const elements={};
const body=makeEl('body','body');
const document = {
  body,
  createElement(tag){ return makeEl(tag); },
  getElementById(id){ if(!elements[id]) { elements[id]=makeEl('div',id); body.appendChild(elements[id]); } return elements[id]; },
  querySelector(sel){ return body.querySelector(sel); },
  querySelectorAll(sel){ return body.querySelectorAll(sel); },
  addEventListener(ev,fn){ (body._docListeners=body._docListeners||{})[ev]=(body._docListeners[ev]||[]); fn && (body._docListeners[ev].push(fn)); },
  removeEventListener(){},
};
const window = {
  document, Audio:AudioMock, AudioContext:AudioCtxMock, webkitAudioContext:AudioCtxMock,
  addEventListener(ev,fn){ (window._listeners=window._listeners||{})[ev]=(window._listeners[ev]||[]).push(fn); },
  removeEventListener(ev,fn){ if(window._listeners?.[ev]) window._listeners[ev]=window._listeners[ev].filter(f=>f!==fn); },
  innerWidth:1024, innerHeight:768, devicePixelRatio:1,
  location:{protocol:'file:',href:'file:///test.html'},
  performance:{now:()=>perfNow},
  requestAnimationFrame(fn){ rafs.push(fn); return rafs.length; },
  cancelAnimationFrame(){},
  setTimeout(fn,ms){ timers.push({fn,ms,at:perfNow+ms,type:'timeout'}); return timers.length; },
  clearTimeout(id){ const t=timers[id-1]; if(t) t.cancelled=true; },
  setInterval(){ return 0; }, clearInterval(){},
  getComputedStyle:()=>({getPropertyValue:()=>''}),
  matchMedia:()=>({matches:false,addEventListener(){},removeEventListener(){}}),
};
let perfNow=0; const rafs=[]; const timers=[];
function runTimers(limit=2000){
  let ran=0;
  for(let i=0;i<limit;i++){
    timers.sort((a,b)=>a.at-b.at);
    const t=timers.find(x=>!x.cancelled && !x.ran);
    if(!t) break;
    t.ran=true; perfNow=Math.max(perfNow,t.at); try{ t.fn(); }catch(e){ log('[TIMER ERROR]', e.message, e.stack); }
    ran++;
  }
  return ran;
}
function dispatchKey(type, code, extra={}){
  const ev={type,code,key:extra.key||code,repeat:!!extra.repeat,preventDefault(){},target:document.body};
  (window._listeners?.[type]||[]).forEach(fn=>fn(ev));
}
function clickId(id){ const el=document.getElementById(id); log(`[CLICK] #${id} (exists=${!!el && (el.onclick||el._docListeners||el.children.length>=0)})`); el.click(); }

globalThis.window=window; globalThis.document=document; globalThis.Audio=AudioMock; globalThis.AudioContext=AudioCtxMock;
globalThis.HTMLElement=Object; globalThis.requestAnimationFrame=window.requestAnimationFrame;
globalThis.cancelAnimationFrame=window.cancelAnimationFrame; globalThis.performance=window.performance;
globalThis.localStorage={_m:{},getItem(k){return this._m[k]??null;},setItem(k,v){this._m[k]=String(v);},removeItem(k){delete this._m[k];}};
globalThis.getComputedStyle=window.getComputedStyle; globalThis.matchMedia=window.matchMedia;
globalThis.addEventListener=window.addEventListener.bind(window);
globalThis.removeEventListener=window.removeEventListener.bind(window);
globalThis.setTimeout=window.setTimeout.bind(window); globalThis.clearTimeout=window.clearTimeout.bind(window);
try{globalThis.location=window.location;}catch(e){ /* node readonly */ }
try{Object.defineProperty(globalThis,'navigator',{value:{userAgent:'node-test',platform:'test'},configurable:true,writable:true});}catch(e){}
globalThis.Image=class{constructor(){this.onload=null;this.onerror=null;this._src='';} set src(v){this._src=v; setTimeout(()=>this.onload&&this.onload(),0);} get src(){return this._src;}};
globalThis.fetch=async()=>{ log('[FETCH] called (stubbed)'); return {ok:true,json:async()=>({}),text:async()=>''}; };
globalThis.alert=(m)=>log('[ALERT]',m); globalThis.confirm=()=>true; globalThis.prompt=()=>'';

// prime common ids so they exist
['cv','st','ts','bn','objt','chapter','chip','s-t','s-j','s-c','s-rd','s-g','s-h','s-hint','s-e','jl','cl','ch','co','rl','rh','rb','gl','gw','gs','ec','hl','hb','hn','hxx','hx','b-help','b-help2','b-stuck','bg','bg2','go-f','go-h','be','bh','bj','bs','gs2','go','nm','sw','gd','gdt','b-int','b-hum','b-jou','jc','rx','jx','phase','prompt','stage','sws','start','nm','again','endlog'].forEach(id=>document.getElementById(id));

section('EVAL SCRIPT');
try {
  // run script
  (0,eval)(script);
  log('[EVAL] ok');
} catch(e) {
  log('[EVAL ERROR]', e.message);
  log(e.stack);
  process.exit(1);
}

const S = window.__S;
const dbg = window.__dbg;
if(!S || !dbg) { log('[ERROR] missing __S or __dbg'); process.exit(1); }
log('[STATE] initial zone=' + S().zone + ' on=' + S().on);


function guideState(){
  const gd=document.getElementById('gd');
  const gdt=document.getElementById('gdt');
  const GG = window.__dbg?.g ? window.__dbg.g() : (window.__G ? window.__G() : null);
  return {
    cap: gdt.textContent||'',
    gdOn: (gd._class||'').includes('on') || gd.classList.contains('on'),
    i: GG?.i, wait:+(GG?.wait||0).toFixed(2), on:GG?.on, auto:GG?.auto, hold:GG?.hold,
    stepCap: GG?.steps?.[GG?.i]?.cap || null,
    stepsTotal: GG?.steps?.length || 0
  };
}
function uiState(){
  const ids=['s-j','s-c','s-rd','s-g','s-h','s-hint','s-e','s-t'];
  const open=ids.filter(id=>document.getElementById(id).classList.contains('on'));
  const co=document.getElementById('co');
  const choices=co.children.map(c=>({text:(c.textContent||c.innerHTML||'').slice(0,80), hasOnclick:!!c.onclick}));
  const gw=document.getElementById('gw');
  return {open, choices, gw:gw.value||''};
}
function snapshot(label){
  const s=S();
  const playing=AudioMock.all.filter(a=>!a.paused).map(a=>({src:a.src.split('/').slice(-1)[0],loop:a.loop,vol:+a.volume.toFixed(2),ct:+a.currentTime.toFixed(2),plays:a._plays}));
  const pausedUsed=AudioMock.all.filter(a=>a.paused&&a._plays>0).map(a=>({src:a.src.split('/').slice(-1)[0],plays:a._plays,pauses:a._pauses,loop:a.loop}));
  log(`[SNAP:${label}] zone=${s.zone} gates=${s.gates.join('')} over=${s.over} path=${s.path||'-'} stalled=${s.stalled} air=${s.airing} broadcast=${s.broadcast} letter=${s.letterReady} listenT=${s.listenT?.toFixed?.(2)}`);
  log(`[SNAP:${label}] audio.playing=${JSON.stringify(playing)}`);
  log(`[SNAP:${label}] audio.pausedUsed=${JSON.stringify(pausedUsed)}`);
}

function tickFrame(dt=0.05){
  perfNow += dt*1000;
  // run due timers
  for(const t of timers){ if(!t.cancelled && !t.ran && t.at<=perfNow){ t.ran=true; try{ t.fn(); }catch(e){ log('[TIMER ERROR]',e.message); } } }
  // run one raf
  const fn = rafs.shift();
  if(fn) { try{ fn(perfNow); }catch(e){ log('[RAF ERROR]', e.message, e.stack); } }
}

function runFrames(n, dt=0.05, labelEvery=0, label=''){
  for(let i=0;i<n;i++){ tickFrame(dt); if(labelEvery && i%labelEvery===0) snapshot(`${label}tick+${i}`); }
}

function assert(name, cond, detail=''){
  const ok=!!cond; log(`[ASSERT] ${ok?'PASS':'FAIL'} ${name}${detail? ' :: '+detail:''}`);
  if(!ok) FAILS.push(name);
  return ok;
}
const FAILS=[];

function audioSummary(){
  section('AUDIO SUMMARY');
  log(`total Audio objects: ${AudioMock.all.length}`);
  for(const a of AudioMock.all){
    log(`- ${a.src.split('/').slice(-1)[0] || '(empty)'} | plays=${a._plays} pauses=${a._pauses} paused=${a.paused} loop=${a.loop} vol=${a.volume} ct=${a.currentTime}`);
  }
  const playing = AudioMock.all.filter(a=>!a.paused);
  log(`currently playing: ${JSON.stringify(playing.map(a=>({src:a.src.split('/').slice(-1)[0],loop:a.loop,vol:a.volume})))}`);
}

function checkAudioInvariants(label){
  section(`AUDIO INVARIANTS ${label}`);
  const playing = AudioMock.all.filter(a=>!a.paused);
  const playingNames = playing.map(a=>a.src.split('/').slice(-1)[0]);
  // no two ambience tracks playing at once (ambience = hum or m1-m5)
  const ambiences = playing.filter(a=>/N hum ambient|01 |02 |03 |04 |05 /.test(a.src));
  assert(`${label}: <=1 ambience playing`, ambiences.length<=1, ambiences.map(a=>a.src.split('/').slice(-1)[0]).join(', '));
  // no static/broadcast looping after end
  // no duplicate same-src looping tracks
  const loopSrcs = playing.filter(a=>a.loop).map(a=>a.src);
  const dupLoop = loopSrcs.filter((s,i)=>loopSrcs.indexOf(s)!==i);
  assert(`${label}: no duplicate looping src`, dupLoop.length===0, dupLoop.join(','));
  // volumes sane
  for(const a of AudioMock.all){
    assert(`${label}: volume in range ${a.src.split('/').slice(-1)[0]}`, a.volume>=0 && a.volume<=1.1, `vol=${a.volume}`);
  }
}

function runGuidedPath(pathName){
  section(`GUIDED ${pathName.toUpperCase()} PATH`);
  // reset (keep raf loop alive)
  // NOTE: don't clear AudioMock.all - demo caches Audio objects in AO closure
  timers.forEach(t=>t.cancelled=true);
  // don't clear rafs - the loop reschedules itself; clearing it would kill the loop
  // keep perfNow monotonic (loop() uses it for dt)
  // rebuild fresh state via page reload semantics: re-eval script in fresh globals
  // easiest: call fresh() and reset DOM state by hiding overlays
  try { if(window.__dbg.fresh) window.__dbg.fresh(); else { /* gstart will call fresh */ } } catch(e) { log('[RESET ERROR]', e.message); }
  // hide overlays
  ['s-t','s-j','s-c','s-rd','s-g','s-h','s-hint','s-e'].forEach(id=>document.getElementById(id).classList.remove('on'));
  // reset sound toggle text
  document.getElementById('bs').textContent='Sound on';
  // reset guide stop
  try { window.__dbg.g && window.__dbg.g(); } catch(e){}
  // start guide (gstart calls fresh+audioInit+start)
  clickId(pathName==='fight' ? 'go-f' : 'go-h');
  runFrames(5);
  snapshot(`${pathName}-after-start`);
  let lastZone=''; let lastGate=''; let lastStep=-1; let stuckCount=0; let lastPx=0,lastPy=0;
  for(let i=0;i<6000;i++){
    tickFrame(0.05);
    const s=S();
    const z=s.zone, g=s.gates.join('');
    if(z!==lastZone){ log(`[ZONE] ${lastZone} -> ${z} at t=${s.t.toFixed(1)}s px=${s.px.toFixed(1)} py=${s.py.toFixed(1)}`); snapshot(`${pathName}-zone-${z}`); lastZone=z; }
    if(g!==lastGate){ log(`[GATES] ${lastGate} -> ${g} at t=${s.t.toFixed(1)}`); lastGate=g; }

    const gs=guideState();
    if(gs.i !== lastStep){
      log(`[STEP] #${gs.i}/${gs.stepsTotal} wait=${gs.wait} cap=${JSON.stringify(gs.stepCap||'').slice(0,140)}`);
      lastStep=gs.i;
      stuckCount=0;
    }

    // detect stuckness and help the guide through DOM issues
    if(i%20===0){
      const moved = Math.abs(s.px-lastPx)+Math.abs(s.py-lastPy);
      if(moved < 0.5 && !s.over) stuckCount++; else stuckCount=0;
      lastPx=s.px; lastPy=s.py;
    }

    if(i%200===0) {
      snapshot(`${pathName}-frame-${i}`);
      log(`[GUIDE] ${JSON.stringify({i:gs.i,total:gs.stepsTotal,wait:gs.wait,on:gs.on,auto:gs.auto,stepCap:(gs.stepCap||'').slice(0,100)})}`);
      const ui=uiState();
      log(`[UI] open=${JSON.stringify(ui.open)} choiceCount=${ui.choices.length}`);
      if(ui.choices.length) log(`[CHOICES] ${JSON.stringify(ui.choices.slice(0,5).map(c=>c.text.slice(0,60)))}`);
    }

    // if stuck on a choice sheet, auto-click a sensible choice
    if(stuckCount>20){
      const ui=uiState();
      if(ui.open.includes('s-c') && ui.choices.length>0){
        // prefer a non-cancel option that looks right, else first
        const pick = ui.choices.findIndex(c=>/continue|help|fight|give|wait|keep|stay|leave|play|yes|name it/i.test(c.text));
        const idx = pick>=0?pick:0;
        log(`[AUTO-CLICK] stuck on choice, clicking index ${idx}: ${JSON.stringify(ui.choices[idx]?.text?.slice(0,80))}`);
        const co=document.getElementById('co');
        if(co.children[idx] && co.children[idx].onclick) { co.children[idx].onclick({preventDefault(){},currentTarget:co.children[idx],target:co.children[idx]}); stuckCount=0; }
      } else if(ui.open.includes('s-rd')){
        log('[AUTO-CLICK] stuck on read card, closing');
        const rx=document.getElementById('rx'); if(rx.onclick) rx.onclick(); stuckCount=0;
      } else if(ui.open.includes('s-g')){
        log('[AUTO-CLICK] stuck on gate, trying ALLEY');
        const gw=document.getElementById('gw'); gw.value='ALLEY';
        const gs2=document.getElementById('gs'); if(gs2.onclick) gs2.onclick(); stuckCount=0;
      } else if(ui.open.includes('s-j')){
        log('[AUTO-CLICK] stuck on journal, closing');
        const jx=document.getElementById('jx'); if(jx.onclick) jx.onclick(); stuckCount=0;
      } else if(stuckCount===40 || stuckCount===120){
        log(`[STUCK] count=${stuckCount} step=${gs.i} cap=${JSON.stringify(gs.stepCap)} ui=${JSON.stringify(uiState().open)} pos=${s.px.toFixed(1)},${s.py.toFixed(1)} pageGiven=${s.pageGiven} pageChose=${s.pageChose} pageResolved=${s.pageResolved} nightDone=${s.nightDone} lights=${s.lights} sim2=${s.sim2}`);
      }
      // special recovery for known fragile guide states
      if((stuckCount===80 || stuckCount===160) && gs.stepCap==='Compare the copies.' && !s.pageResolved){
        log('[RECOVER] forcing page compare flow');
        try{
          if(!s.pageChose && !s.pageGiven){
            // offer page and pick first
            window.__dbg.offerPage && window.__dbg.offerPage();
            runFrames(5);
            const ui2=uiState();
            if(ui2.open.includes('s-c') && ui2.choices.length){ const co=document.getElementById('co'); co.children[0].onclick(); runFrames(5); }
          }
          if(s.pageChose && !s.pageResolved){ window.__dbg.comparePage && window.__dbg.comparePage(); runFrames(5); }
        }catch(e){ log('[RECOVER ERROR]', e.message); }
        stuckCount=0;
      }
      if(stuckCount>300){ log(`[STUCK-ABORT] giving up on ${pathName} at step ${gs.i}`); break; }
    }

    if(s.over) { log(`[END] ${pathName} over at frame ${i} t=${s.t.toFixed(1)} path=${s.path}`); break; }
  }
  snapshot(`${pathName}-end`);
  runFrames(120);

  section(`ASSERT ${pathName.toUpperCase()}`);
  const s=S();
  assert(`${pathName} ended`, s.over===1, `over=${s.over} step=${guideState().i}`);
  assert(`${pathName} path`, s.path===pathName, `path=${s.path}`);
  assert(`${pathName} all gates open`, s.gates.join('')==='111111', `gates=${s.gates.join('')}`);
  if(pathName==='fight') assert('fight layers 3', s.layers===3, `layers=${s.layers}`);
  const playedSrcs = AudioMock.all.filter(a=>a._plays>0).map(a=>a.src);
  assert(`${pathName} hum ambience played`, playedSrcs.some(x=>x.includes('N hum ambient')), playedSrcs.filter(x=>x.includes('hum')).join(','));
  assert(`${pathName} chime played`, playedSrcs.some(x=>x.includes('Chime')), playedSrcs.filter(x=>x.includes('Chime')).join(','));
  assert(`${pathName} door sound played`, playedSrcs.some(x=>x.includes('Door unlatch')), playedSrcs.filter(x=>x.includes('Door')).join(','));
  assert(`${pathName} closing song played`, playedSrcs.some(x=>x.includes('Listen Close')), playedSrcs.filter(x=>x.includes('Listen')).join(','));
  const playingAtEnd = AudioMock.all.filter(a=>!a.paused);
  log('[AUDIO END STATE] playing=' + JSON.stringify(playingAtEnd.map(a=>({src:a.src.split('/').slice(-1)[0],loop:a.loop,vol:a.volume}))));
  assert(`${pathName} no radio/static looping at end`, !playingAtEnd.some(a=>a.src.includes('Radio static')||a.src.includes('Broadcast')), playingAtEnd.map(a=>a.src.split('/').slice(-1)[0]).join(','));
  checkAudioInvariants(pathName);
  audioSummary();
  return s;
}

section('START');
log('[INFO] skipping manual start; guided paths call gstart() which does fresh+start');

runGuidedPath('fight');
runGuidedPath('help');

section('SOUND TOGGLE TEST');
/* keep AudioMock.all for AO cache consistency */ timers.forEach(t=>t.cancelled=true);
try{ const gg=window.__dbg.g(); if(gg) { gg.on=0; gg.auto=null; } }catch(e){}
['s-t','s-j','s-c','s-rd','s-g','s-h','s-hint','s-e'].forEach(id=>document.getElementById(id).classList.remove('on'));
document.getElementById('gd').classList.remove('on');
// start fresh via gstart (resets state+audioInit) then stop the guide
clickId('go-f'); runFrames(10);
try{ const gg=window.__dbg.g(); gg.on=0; gg.auto=null; }catch(e){}
document.getElementById('gd').classList.remove('on');
// make sure we're "in game" with sound on
const Sstate=S(); Sstate.on=1; Sstate.over=0;
window.__dbg.zoneAmbience && window.__dbg.zoneAmbience(Sstate.zone||'alley');
runFrames(10);
snapshot('toggle-start');
clickId('bs'); // sound off
runFrames(5);
const playingAfterOff = AudioMock.all.filter(a=>!a.paused);
log('[TOGGLE OFF] playing=' + JSON.stringify(playingAfterOff.map(a=>a.src.split('/').slice(-1)[0])));
assert('sound off stops audio', playingAfterOff.length===0, JSON.stringify(playingAfterOff.map(a=>a.src.split('/').slice(-1)[0])));
clickId('bs'); // sound on
runFrames(10);
const playingAfterOn = AudioMock.all.filter(a=>!a.paused);
log('[TOGGLE ON] playing=' + JSON.stringify(playingAfterOn.map(a=>a.src.split('/').slice(-1)[0])));
assert('sound on restores ambience', playingAfterOn.length>=1, JSON.stringify(playingAfterOn.map(a=>a.src.split('/').slice(-1)[0])));

section('AUDIO PATH/CONFIG CHECKS');
const srcs = AudioMock.all.map(a=>a.src);
assert('uses N hum ambient', srcs.some(s=>s.includes('N hum ambient 40s.flac')));
assert('uses local-relative or raw.github base', srcs.every(s=>s.startsWith('../../Audio/') || s.startsWith('https://raw.githubusercontent.com/Kousei-Uchu/lantern-desk/main/Arc%202%20package/Audio/')), JSON.stringify([...new Set(srcs)].slice(0,3)));
checkAudioInvariants('toggle');

section('DONE');
log(`FAILS=${FAILS.length}`);
if(FAILS.length) { log('FAILED:'); FAILS.forEach(f=>log(' - '+f)); }
process.exit(FAILS.length?1:0);
