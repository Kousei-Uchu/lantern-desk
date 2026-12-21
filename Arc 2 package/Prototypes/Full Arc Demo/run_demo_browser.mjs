// Real-browser check of the full-arc demo (Chromium via Playwright, fake clock so a run takes seconds).
// Usage:  npm i playwright && npx playwright install chromium && node run_demo_browser.mjs
// Checks: no script errors, both guided paths reach an ending, and the audio follows v1.6 sections 1.6 and 5.7.
import { chromium } from 'playwright';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const url = pathToFileURL(path.resolve('musical_memories_arc2_full_demo.html')).href;
let fails = 0;
const check = (name, ok, extra = '') => { console.log(`${ok ? 'PASS' : 'FAIL'} ${name}${extra ? ' :: ' + extra : ''}`); if (!ok) fails++; };

async function run(btn) {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1100, height: 760 } });
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  // record every sound the page starts, with where the player was
  await page.addInitScript(() => {
    window.__plays = [];
    HTMLMediaElement.prototype.play = function () {
      const st = window.__zone ? window.__zone() : {};
      window.__plays.push({ src: decodeURIComponent((this.src || '').split('/').slice(-2).join('/')), zone: st.zone, gates: st.gates });
      return Promise.resolve();
    };
  });
  await page.clock.install();
  await page.goto(url);
  await page.clock.runFor(300);
  await page.click('#' + btn);
  const lines = new Set();
  let over = false;
  for (let i = 0; i < 400 && !over; i++) {
    await page.clock.runFor(1000);
    const r = await page.evaluate(() => {
      const e = document.getElementById('ly');
      return { ly: e && e.classList.contains('on') ? e.textContent : '', over: document.getElementById('s-rd') && /maker/i.test(document.getElementById('rl').textContent || '') };
    });
    if (r.ly) lines.add(r.ly);
    over = r.over;
  }
  const plays = await page.evaluate(() => window.__plays);
  const name = btn === 'go-f' ? 'fight' : 'help';
  const tracks = plays.filter(p => /^Audio\/0\d /.test(p.src));
  const song = plays.filter(p => /Listen Close/.test(p.src));
  check(`${name}: no script errors`, errors.length === 0, errors.slice(0, 2).join(' | '));
  check(`${name}: reached the ending`, over);
  check(`${name}: no music-page track used as score`, tracks.length === 0, tracks.map(p => p.src).join(','));
  check(`${name}: no chime from chapter 4`, !plays.some(p => /Chime/.test(p.src) && (p.gates || '')[3] === '1'));
  check(`${name}: closing song plays once, in the market`, song.length === 1 && song[0].zone === 'market', song.map(p => p.zone).join(','));
  check(`${name}: song lines shown on screen`, lines.size >= 8, `${lines.size} lines`);
  check(`${name}: door sound once`, plays.filter(p => /Door unlatch/.test(p.src)).length === 1);
  await browser.close();
}

await run('go-f');
await run('go-h');
console.log(fails ? `FAILS=${fails}` : 'ALL PASS');
process.exit(fails ? 1 : 0);
