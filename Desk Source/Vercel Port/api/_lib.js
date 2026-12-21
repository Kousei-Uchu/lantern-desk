const API = 'https://api.github.com';
const LAYOUT_DIR = '.lantern', SIDE_DIR = '.lantern/items/', VAULT_FILE = '.lantern/vault.json', LAYOUT_README = '.lantern/README.md';
const ATTACH_DIR = 'Attachments';
const STUB_README_SHA_ = '3caf9a533a7a4b8c3eb4d63da5094649d80bcafe';
const JSON_KINDS = { character: 1, font: 1, rules: 1, tracker: 1, flow: 1, board: 1, timeline: 1 };
const MIME = {
  png: 'image/png', jpg: 'image/jpeg', jpeg: 'image/jpeg', gif: 'image/gif', webp: 'image/webp', svg: 'image/svg+xml', bmp: 'image/bmp', ico: 'image/x-icon',
  pdf: 'application/pdf', mid: 'audio/midi', midi: 'audio/midi', mp3: 'audio/mpeg', wav: 'audio/wav', ogg: 'audio/ogg', m4a: 'audio/mp4', flac: 'audio/flac',
  mp4: 'video/mp4', webm: 'video/webm', mov: 'video/quicktime', zip: 'application/zip', txt: 'text/plain', json: 'application/json', css: 'text/css',
  js: 'text/javascript', ttf: 'font/ttf', otf: 'font/otf', woff: 'font/woff', woff2: 'font/woff2', xlsx: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
};

function cfg_() {
  const token = process.env.GITHUB_TOKEN;
  if (!token) throw new Error('Set the GITHUB_TOKEN environment variable.');
  return { token, repo: process.env.GITHUB_REPO || 'Kousei-Uchu/lantern-desk', branch: process.env.GITHUB_BRANCH || 'main' };
}
async function gh_(path, method, body, ok) {
  const c = cfg_();
  const r = await fetch(API + '/repos/' + c.repo + path, {
    method: (method || 'GET').toUpperCase(),
    headers: { Authorization: 'Bearer ' + c.token, Accept: 'application/vnd.github+json', 'X-GitHub-Api-Version': '2022-11-28', 'User-Agent': 'lantern-desk-vercel' },
    body: body ? JSON.stringify(body) : undefined,
  });
  const text = await r.text();
  if (r.status >= 200 && r.status < 300) return text ? JSON.parse(text) : {};
  if (ok && ok.indexOf(r.status) >= 0) return { _status: r.status };
  throw new Error('GitHub ' + r.status + ' on ' + (method || 'GET') + ' ' + path + ': ' + text.slice(0, 300));
}
async function ghRaw_(path) {
  const c = cfg_();
  const r = await fetch(API + '/repos/' + c.repo + path, {
    headers: { Authorization: 'Bearer ' + c.token, Accept: 'application/vnd.github.raw+json', 'X-GitHub-Api-Version': '2022-11-28', 'User-Agent': 'lantern-desk-vercel' },
  });
  const buf = Buffer.from(await r.arrayBuffer());
  return { status: r.status, buf, text: buf.toString('utf8') };
}
let _localHead = null, _localFiles = null;
function _localScan_() {
  const root = localRoot_();
  const paths = _walkLocal_(root, '', []).sort();
  const files = {}, sizes = {};
  for (const p of paths) {
    const buf = _fs.readFileSync(_path.join(root, p));
    const sha = _lsha(buf);
    files[p] = sha; sizes[p] = buf.length;
    _localBlobs[sha] = buf;
  }
  _localFiles = { tree: 'local', files, sizes };
  _localHead = 'local-' + _lsha(Buffer.from(paths.map(p => p + '\0' + files[p]).join('\n'), 'utf8'));
  return _localHead;
}

async function head_() {
  if (localMode_()) return _localScan_();
  const c = cfg_();
  let r = await gh_('/git/ref/heads/' + c.branch, 'get', null, [404, 409]);
  if (r._status) {
    const put = await gh_('/contents/README.md', 'put', {
      message: 'Initialise Lantern Desk', branch: c.branch,
      content: Buffer.from('# Lantern Desk\n', 'utf8').toString('base64')
    }, [404, 409, 422]);
    if (put._status) throw new Error('Could not initialise the repo. Check the token has Contents read/write and the repo exists.');
    r = await gh_('/git/ref/heads/' + c.branch);
  }
  return r.object.sha;
}
async function treeOf_(commitSha) {
  if (localMode_()) return _localFiles;
  const cm = await gh_('/git/commits/' + commitSha);
  const t = await gh_('/git/trees/' + cm.tree.sha + '?recursive=1');
  const map = {}, sizes = {};
  (t.tree || []).forEach(function (e) { if (e.type === 'blob') { map[e.path] = e.sha; sizes[e.path] = e.size || 0; } });
  return { tree: cm.tree.sha, files: map, sizes: sizes };
}
async function blobs_(shas) {
  const out = {};
  const uniq = [...new Set(shas)];
  if (localMode_()) {
    uniq.forEach(function (s) { if (_localBlobs[s]) out[s] = _localBlobs[s].toString('utf8'); else throw new Error('Missing local blob ' + s); });
    return out;
  }
  for (let i = 0; i < uniq.length; i += 25) {
    const chunk = uniq.slice(i, i + 25);
    const rs = await Promise.all(chunk.map(s => ghRaw_('/git/blobs/' + s)));
    rs.forEach((r, k) => {
      if (r.status !== 200) throw new Error('Could not read blob ' + chunk[k] + ' (' + r.status + ')');
      out[chunk[k]] = r.text;
    });
  }
  return out;
}
async function mkBlob_(text, b64) {
  const buf = b64 ? Buffer.from(String(text), 'base64') : Buffer.from(String(text), 'utf8');
  const sha = _lsha(buf);
  _localBlobs[sha] = buf;
  if (!localMode_()) {
    const r = await gh_('/git/blobs', 'post', b64 ? { content: text, encoding: 'base64' } : { content: String(text), encoding: 'utf-8' });
    return r.sha;
  }
  return sha;
}
async function commit_(parent, baseTree, entries, message) {
  if (localMode_()) {
    const root = localRoot_();
    for (const e of entries) {
      const full = _path.join(root, e.path);
      if (e.sha === null) { try { _fs.unlinkSync(full); } catch {} }
      else {
        _fs.mkdirSync(_path.dirname(full), { recursive: true });
        const buf = _localBlobs[e.sha];
        if (!buf) throw new Error('Missing local blob for ' + e.path);
        _fs.writeFileSync(full, buf);
      }
    }
    return _localScan_();
  }
  const t = await gh_('/git/trees', 'post', { base_tree: baseTree, tree: entries });
  const cm = await gh_('/git/commits', 'post', { message: message, tree: t.sha, parents: [parent] });
  const c = cfg_();
  const r = await gh_('/git/refs/heads/' + c.branch, 'patch', { sha: cm.sha, force: false }, [422, 409]);
  return r._status ? null : cm.sha;
}

function safeId_(id) { if (!/^[A-Za-z0-9_\-]+$/.test(id)) throw new Error('Unsafe id: ' + id); return id; }
function encPath_(p) { return p.split('/').map(encodeURIComponent).join('/'); }
function h8_(s) {
  let a = 5381, b = 52711;
  for (let i = 0; i < s.length; i++) { const c = s.charCodeAt(i); a = ((Math.imul(a, 33)) ^ c) >>> 0; b = ((Math.imul(b, 31)) + c) >>> 0; }
  const x = (a * 2097152) + (b & 0x1fffff);
  return ('00000000' + x.toString(36)).slice(-8);
}
function safeName_(s) {
  s = String(s == null ? '' : s).replace(/[\\\/:*?"<>|\u0000-\u001f]/g, '-').replace(/^\s+|\s+$/g, '').replace(/^\.+/, function (m) { return new Array(m.length + 1).join('_'); });
  if (s.length > 120) s = s.slice(0, 120).replace(/\s+$/, '');
  return s || 'Untitled';
}
function folderPath_(f) { return String(f || '').split('/').map(function (x) { return x.replace(/^\s+|\s+$/g, ''); }).filter(Boolean).map(safeName_).join('/'); }
function dirOf_(p) { const i = p.lastIndexOf('/'); return i < 0 ? '' : p.slice(0, i); }
function baseOf_(p) { return p.slice(p.lastIndexOf('/') + 1); }
function extOf_(p) { const b = baseOf_(p), i = b.lastIndexOf('.'); return i > 0 ? b.slice(i + 1).toLowerCase() : ''; }
function managed_(p) {
  if (p.indexOf(LAYOUT_DIR + '/') === 0) return false;
  if (/^(\.git|\.github)(\/|$)/.test(p) || p.indexOf('Apps Script Source/') === 0) return false;
  if (baseOf_(p).charAt(0) === '.' || /^LICENSE/i.test(p)) return false;
  return true;
}
function kindOf_(p) {
  const lp = p.toLowerCase();
  if (/\.typesheet\.txt$/.test(lp)) return 'typesheet';
  const m = lp.match(/\.([a-z]+)\.json$/); if (m && JSON_KINDS[m[1]]) return m[1];
  if (/\.md$/.test(lp)) return 'doc';
  if (/\.csv$/.test(lp)) return 'table';
  if (/\.html$/.test(lp)) return 'demo';
  return null;
}
function extFor_(kind) {
  if (kind === 'doc' || kind === 'note') return '.md';
  if (kind === 'table') return '.csv';
  if (kind === 'demo') return '.html';
  if (kind === 'typesheet') return '.typesheet.txt';
  return '.' + kind + '.json';
}
function stemOf_(p, kind) { const e = extFor_(kind); return p.slice(0, p.length - e.length); }

function csvCell_(v) {
  if (v === true) v = 'TRUE'; else if (v === false) v = 'FALSE';
  v = v == null ? '' : String(v);
  return /[",\n\r]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v;
}
function csvLine_(cells) { return cells.length === 1 && cells[0] === '' ? '""' : cells.join(','); }
function csvOut_(d) {
  const cols = d.cols || [], out = [csvLine_(cols.map(function (c) { return csvCell_(c.name); }))];
  (d.rows || []).forEach(function (r) { out.push(csvLine_(cols.map(function (c) { return csvCell_(r[c.id]); }))); });
  return out.join('\n') + '\n';
}
function csvParse_(t) {
  const rows = []; let r = [], c = '', q = false;
  for (let i = 0; i < t.length; i++) {
    const ch = t.charAt(i);
    if (q) { if (ch === '"') { if (t.charAt(i + 1) === '"') { c += '"'; i++; } else q = false; } else c += ch; }
    else if (ch === '"') q = true;
    else if (ch === ',') { r.push(c); c = ''; }
    else if (ch === '\n') { r.push(c); rows.push(r); r = []; c = ''; }
    else if (ch !== '\r') c += ch;
  }
  if (c !== '' || r.length) { r.push(c); rows.push(r); }
  return rows;
}
const SELCOL_ = { canon: 'c4', inferred: 'c5', proposed: 'c3', open: 'c1', scheduled: 'c6', high: 'c1', medium: 'c3', low: 'c4', planned: 'c5', done: 'c4', must: 'c1', should: 'c3', could: 'c5', played: 'c4', 'in-universe': 'c6', 'real-world': 'c5', solved: 'c4', 'solved (partly)': 'c3', yes: 'c4', no: 'c1', scaffold: 'c3', hard: 'c1', easy: 'c4', medium2: 'c3' };
const OPTPAL_ = ['c5', 'c3', 'c4', 'c6', 'c2', 'c7', 'c1'];
function buildTable_(header, body, path) {
  const cols = header.map(function (name, j) {
    name = name || 'Column ' + (j + 1);
    const vals = body.map(function (r) { return (r[j] == null ? '' : r[j]).toString(); });
    const ne = vals.filter(function (v) { return v !== ''; });
    const col = { id: 'c' + h8_(path + ':col:' + j + ':' + name), name: name, type: 'text', w: 0 };
    if (ne.length && ne.every(function (v) { return /^(true|false)$/i.test(v); })) col.type = 'check';
    else if (ne.length >= 3 && ne.every(function (v) { return /^-?\d+(\.\d+)?$/.test(v); }) && !/^(#|step|chapter|id|ch)$/i.test(name.trim())) col.type = 'num';
    else {
      const seen = {}; const dist = ne.filter(function (v) { return seen[v] ? false : (seen[v] = 1); });
      const avg = ne.reduce(function (s, v) { return s + v.length; }, 0) / (ne.length || 1);
      const mx = Math.max.apply(null, [0].concat(ne.map(function (v) { return v.length; })));
      if (body.length >= 5 && dist.length >= 2 && dist.length <= 8 && avg < 26 && mx < 40 && ne.length >= body.length * 0.5 && !/^(date|when|time|name|title|hex|letter|source|handle)/i.test(name)) {
        col.type = 'select'; col.opts = dist.map(function (v, k) { return { v: v, c: SELCOL_[v.toLowerCase()] || OPTPAL_[k % OPTPAL_.length] }; });
      } else if (avg > 70 || mx > 160) col.type = 'long';
    }
    return col;
  });
  const rows = body.map(function (r, i) {
    const o = { id: 'r' + h8_(path + ':row:' + i) };
    cols.forEach(function (c, j) { let v = (r[j] == null ? '' : r[j]).toString(); if (c.type === 'check') v = /^true$/i.test(v); o[c.id] = v; });
    return o;
  });
  const sel = cols.filter(function (c) { return c.type === 'select'; })[0];
  return { desc: '', cols: cols, rows: rows, view: { q: '', sort: null, mode: 'grid', filters: {}, hidden: [], group: sel ? sel.id : undefined } };
}
function decodeTable_(text, side, path) {
  let rows = csvParse_(text), header = rows.length ? rows[0] : [], body = rows.slice(1);
  const dx = side && side.dx;
  if (!dx || !dx.cols) return buildTable_(header.length === 1 && header[0] === '' ? [] : header, body, path);
  if (!dx.cols.length && header.length === 1 && header[0] === '') header = [];
  const cols = [], used = {};
  for (let j = 0; j < header.length; j++) {
    const name = header[j], s = dx.cols[j];
    let c = null;
    if (s && s.name === name && !used[s.id]) c = s;
    else c = dx.cols.filter(function (x) { return x.name === name && !used[x.id]; })[0];
    if (!c) c = { id: 'c' + h8_(path + ':col:' + j + ':' + name), name: name, type: 'text', w: 0 };
    used[c.id] = 1; cols.push(c);
  }
  const ids = dx.rowIds || [], out = {};
  Object.keys(dx).forEach(function (k) { if (k !== 'rowIds') out[k] = dx[k]; });
  out.rows = body.map(function (r, i) {
    const o = { id: ids[i] || ('r' + h8_(path + ':row:' + i)) };
    cols.forEach(function (c, k) { let v = r[k] == null ? '' : r[k]; o[c.id] = c.type === 'check' ? /^true$/i.test(v) : v; });
    return o;
  });
  out.cols = cols;
  if (out.desc == null) out.desc = '';
  if (!out.view) out.view = { q: '', sort: null, mode: 'grid', filters: {}, hidden: [] };
  return out;
}
function encodeItem_(it) {
  const d = it.data || {}; let dx = {}; const parts = []; const t = it.type;
  const x = {}; Object.keys(it).forEach(function (k) { if (['id', 'type', 'title', 'folder', 'data', 'sheet', 'doc'].indexOf(k) < 0) x[k] = it[k]; });
  const rest = function (skip) { const o = {}; Object.keys(d).forEach(function (k) { if (skip.indexOf(k) < 0) o[k] = d[k]; }); return o; };
  if (t === 'doc' || t === 'note') { parts.push({ ext: '.md', text: d.text == null ? '' : String(d.text) }); dx = rest(['text']); }
  else if (t === 'table') { parts.push({ ext: '.csv', text: csvOut_(d) }); dx = rest(['rows']); dx.rowIds = (d.rows || []).map(function (r) { return r.id; }); }
  else if (t === 'demo') {
    parts.push({ ext: '.html', text: d.html == null ? '' : String(d.html) }); dx = rest(['html', 'css', 'js']); dx.companions = [];
    if (d.css) { parts.push({ ext: '.css', text: String(d.css) }); dx.companions.push('.css'); }
    if (d.js) { parts.push({ ext: '.js', text: String(d.js) }); dx.companions.push('.js'); }
  }
  else if (t === 'typesheet') { parts.push({ ext: '.typesheet.txt', text: d.pairs == null ? '' : String(d.pairs) }); dx = rest(['pairs']); }
  else parts.push({ ext: '.' + t + '.json', text: JSON.stringify(d, null, 2) + '\n' });
  return { dir: folderPath_(it.folder), name: safeName_(it.title), parts: parts, side: { v: 2, id: it.id, type: t, title: it.title, folder: it.folder || '', dx: dx, x: x } };
}
function decodeData_(kind, texts, side, path) {
  const dx = (side && side.dx) || {}; const d = {};
  if (kind === 'doc' || kind === 'note') { Object.keys(dx).forEach(function (k) { d[k] = dx[k]; }); d.text = texts[0]; if (!d.mode) d.mode = 'read'; return d; }
  if (kind === 'table') return decodeTable_(texts[0], side, path);
  if (kind === 'demo') { Object.keys(dx).forEach(function (k) { if (k !== 'companions') d[k] = dx[k]; }); d.html = texts[0]; d.css = ''; d.js = ''; (dx.companions || []).forEach(function (e, i) { d[e.slice(1)] = texts[i + 1] || ''; }); return d; }
  if (kind === 'typesheet') { Object.keys(dx).forEach(function (k) { d[k] = dx[k]; }); d.pairs = texts[0]; return d; }
  return JSON.parse(texts[0]);
}
function parseJson_(t, dflt) { try { const o = JSON.parse(t); return o && typeof o === 'object' ? o : dflt; } catch (e) { return dflt; } }

async function readRemote_(commitSha) {
  const t = await treeOf_(commitSha), files = t.files, paths = Object.keys(files), now = Date.now();
  const rem = { tree: t, items: {}, meta: { folders: [], gone: [], assets: {} }, texts: {}, paths: {}, sidePaths: {}, adopt: [], dropSides: [], any: false, legacy: null };
  if (files['meta.json'] && !files[VAULT_FILE]) return readLegacy_(t, rem);

  const sidePaths = paths.filter(function (p) { return p.indexOf(SIDE_DIR) === 0 && /\.json$/.test(p); });
  const need = sidePaths.map(function (p) { return files[p]; }); if (files[VAULT_FILE]) need.push(files[VAULT_FILE]);
  const tx = await blobs_(need);
  const vm = files[VAULT_FILE] ? parseJson_(tx[files[VAULT_FILE]], {}) : {};
  const vmeta = { folders: vm.folders || [], gone: vm.gone || [], assets: vm.assets || {} };
  if (files[VAULT_FILE]) rem.texts[VAULT_FILE] = tx[files[VAULT_FILE]];
  const sideByPath = {}, sideById = {}, claimed = {}, assetByPath = {};
  sidePaths.forEach(function (p) {
    const s = parseJson_(tx[files[p]], null); if (!s || !s.id || !s.path) return;
    rem.texts[p] = tx[files[p]]; rem.sidePaths[s.id] = p; sideById[s.id] = s; sideByPath[s.path] = s;
    if (s.type === 'demo' && s.dx && s.dx.companions) s.dx.companions.forEach(function (e) { claimed[stemOf_(s.path, 'demo') + e] = 1; });
  });
  Object.keys(vmeta.assets).forEach(function (id) { if (vmeta.assets[id].path) assetByPath[vmeta.assets[id].path] = id; });

  const cand = {}, kinds = {}, attach = [], gitkeeps = {};
  paths.forEach(function (p) {
    if (baseOf_(p) === '.gitkeep' && managed_(dirOf_(p) + '/x')) { gitkeeps[dirOf_(p)] = p; return; }
    if (!managed_(p) || (p === 'README.md' && files[p] === STUB_README_SHA_)) return;
    const k = (assetByPath[p] || p.indexOf(ATTACH_DIR + '/') === 0 || claimed[p]) ? null : kindOf_(p);
    if (k) { cand[p] = 1; kinds[p] = k; } else if (!claimed[p]) attach.push(p);
  });

  const needP = Object.keys(cand);
  Object.keys(claimed).forEach(function (p) { if (files[p]) needP.push(p); });
  const tx2 = await blobs_(needP.map(function (p) { return files[p]; }));
  needP.forEach(function (p) { rem.texts[p] = tx2[files[p]]; });

  const orphans = Object.keys(sideById).filter(function (id) { return !files[sideById[id].path]; }).map(function (id) { return sideById[id]; });
  const adopted = {};
  const sideFor = function (p) {
    if (sideByPath[p] && files[p]) return sideByPath[p];
    for (let i = 0; i < orphans.length; i++) {
      const o = orphans[i]; if (adopted[o.id] || !o.files) continue;
      if (o.files[o.path] === files[p] && (o.type === kinds[p] || ((o.type === 'note' || o.type === 'doc') && kinds[p] === 'doc'))) { adopted[o.id] = 1; return o; }
    }
    return null;
  };

  const seenId = {};
  Object.keys(cand).sort().forEach(function (p) {
    const kind = kinds[p], side = sideFor(p); let id = side ? side.id : 'i_' + h8_(p);
    if (seenId[id]) id = 'i_' + h8_(p + '#' + id);
    seenId[id] = 1;
    const companions = side && side.dx && side.dx.companions || [], stem = stemOf_(p, kind);
    const texts = [rem.texts[p]]; companions.forEach(function (e) { texts.push(rem.texts[stem + e]); });
    let data; try { data = decodeData_(kind, texts, side, p); } catch (e) { delete cand[p]; attach.push(p); return; }
    const name = baseOf_(stemOf_(p, kind)), dir = dirOf_(p);
    const title = side && safeName_(side.title) === name ? side.title : name;
    const folder = side && folderPath_(side.folder) === dir ? side.folder : dir;
    const type = side && (side.type === 'note' || side.type === 'doc') && kind === 'doc' ? side.type : kind;
    const item = { id: id, type: type, title: title, folder: folder };
    const x = side && side.x || { tags: [], props: {}, attachments: [], created: now, updated: now };
    Object.keys(x).forEach(function (k) { item[k] = x[k]; });
    const same = side && side.files && side.path === p && Object.keys(side.files).every(function (q) { return files[q] === side.files[q]; }) && companions.every(function (e) { return files[stem + e]; });
    if (!side) rem.adopt.push(id);
    else if (!same || title !== side.title || folder !== side.folder) { item.updated = now; rem.adopt.push(id); }
    item.data = data; rem.items[id] = item; rem.paths[id] = [p].concat(companions.map(function (e) { return stem + e; }).filter(function (q) { return files[q]; }));
    rem.any = true;
  });
  Object.keys(sideById).forEach(function (id) { if (!adopted[id] && !rem.items[id]) { rem.dropSides.push(id); vmeta.gone.push(id); } });

  attach.forEach(function (p) {
    const id = assetByPath[p] || 'a_' + h8_(p), old = vmeta.assets[id] || {};
    rem.meta.assets[id] = { id: id, name: baseOf_(p), type: old.type || MIME[extOf_(p)] || 'application/octet-stream', size: t.sizes[p] || 0, added: old.added || now, path: p };
    rem.any = true;
  });
  Object.keys(vmeta.assets).forEach(function (id) {
    const a = vmeta.assets[id];
    if (!a.path) rem.meta.assets[id] = a; else if (!files[a.path]) vmeta.gone.push(id);
  });

  const fs = {}, addF = function (f) { const s = f.split('/'); for (let i = 1; i <= s.length; i++) fs[s.slice(0, i).join('/')] = 1; };
  vmeta.folders.forEach(function (f) { if (f) addF(f); });
  Object.keys(rem.items).forEach(function (id) { if (rem.items[id].folder) addF(rem.items[id].folder); });
  Object.keys(gitkeeps).forEach(function (f) { if (f) addF(f); });
  const seenF = {}, ordered = vmeta.folders.filter(function (f) { if (!f || !fs[f] || seenF[f]) return false; return (seenF[f] = 1); });
  rem.meta.folders = ordered.concat(Object.keys(fs).sort().filter(function (f) { return !seenF[f]; }));
  rem.meta.gone = vmeta.gone.filter(function (g, i, a) { return a.indexOf(g) === i; });
  rem.gitkeeps = gitkeeps;
  if (files[VAULT_FILE]) rem.any = true;
  return rem;
}
async function readLegacy_(t, rem) {
  const files = t.files, paths = Object.keys(files);
  const ip = paths.filter(function (p) { return /^items\/[^\/]+\.json$/.test(p); });
  const tx = await blobs_(ip.map(function (p) { return files[p]; }).concat([files['meta.json']]));
  const meta = parseJson_(tx[files['meta.json']], {});
  rem.meta = { folders: meta.folders || [], gone: meta.gone || [], assets: meta.assets || {} };
  rem.legacy = { deletes: ['meta.json'].concat(ip), assetShas: {} };
  ip.forEach(function (p) { const o = parseJson_(tx[files[p]], null); if (o && o.id) { delete o.sheet; delete o.doc; rem.items[o.id] = o; rem.paths[o.id] = []; } });
  paths.forEach(function (p) { const m = p.match(/^assets\/([^\/]+)$/); if (m) { rem.legacy.assetShas[m[1]] = files[p]; rem.legacy.deletes.push(p); } });
  rem.any = true; rem.texts = {};
  return rem;
}
function part_(r) { return { items: r.items, folders: r.meta.folders, assets: r.meta.assets, gone: r.meta.gone }; }

const _fs = require('fs');
const _path = require('path');
const _CACHE = '/tmp/ld-sync-cache.json';
function localMode_() { return process.env.LOCAL_MODE === '1'; }
function localRoot_() { return process.env.LOCAL_ROOT || _path.resolve(__dirname, '..', '..'); }
const _localBlobs = {};
function _lsha(buf) { let h = 2166136261; for (let i = 0; i < buf.length; i++) { h ^= buf[i]; h = Math.imul(h, 16777619) >>> 0; } return 'l' + ('0000000' + h.toString(16)).slice(-8) + buf.length.toString(16); }
function _walkLocal_(dir, base, out) {
  for (const name of _fs.readdirSync(dir)) {
    if (name === '.git' || name === '.vercel' || name === 'node_modules') continue;
    const full = _path.join(dir, name), rel = base ? base + '/' + name : name, st = _fs.statSync(full);
    if (st.isDirectory()) _walkLocal_(full, rel, out);
    else if (st.isFile()) out.push(rel);
  }
  return out;
}
function _rcache(){ try { return JSON.parse(_fs.readFileSync(_CACHE, 'utf8')); } catch { return null; } }
function _wcache(v){ try { _fs.writeFileSync(_CACHE, JSON.stringify(v)); } catch {} }

async function sync(json) {
  const q = JSON.parse(json);
  for (let attempt = 0; attempt < 4; attempt++) {
    const head = await head_(), stale = q.rev !== head;
    if (!q.vault && !stale) return JSON.stringify({ rev: head });
    if (!q.vault && stale) {
      const cached = _rcache();
      if (cached && cached.head === head && cached.vault) return JSON.stringify({ rev: head, vault: cached.vault });
    }
    const rem = await readRemote_(head);
    if (!q.vault && !rem.any) { _wcache({ head, vault: null }); return JSON.stringify({ rev: head, vault: null }); }

    const c = q.vault || { items: {}, folders: null, assets: {}, gone: [] };
    const gone = {}, merged = {};
    rem.meta.gone.concat(c.gone || []).forEach(function (g) { gone[g] = 1; });
    const goneList = Object.keys(gone);
    Object.keys(rem.items).forEach(function (id) { if (!gone[id]) merged[id] = rem.items[id]; });
    Object.keys(c.items || {}).forEach(function (id) {
      if (gone[id]) return;
      const mine = c.items[id], theirs = merged[id];
      if (!theirs || mine.updated > theirs.updated) merged[id] = mine;
    });
    const assets = {};
    Object.keys(rem.meta.assets).forEach(function (k) { assets[k] = rem.meta.assets[k]; });
    Object.keys(c.assets || {}).forEach(function (k) { assets[k] = Object.assign({}, assets[k] || {}, c.assets[k]); });
    const goneAssets = [];
    Object.keys(assets).forEach(function (k) { if (gone[k]) { goneAssets.push(assets[k]); delete assets[k]; } });
    const folders = c.folders || rem.meta.folders;

    const built = await buildCommit_(rem, merged, assets, goneAssets, folders, goneList);
    const out = { items: merged, folders: folders, assets: built.assets, gone: goneList };
    let newHead = head;
    if (built.entries.length) {
      newHead = await commit_(head, rem.tree.tree, built.entries, rem.legacy ? 'Lantern Desk: convert to plain files' : 'Lantern Desk sync ' + new Date().toISOString());
      if (!newHead) { q.rev = null; continue; }
      _wcache({ head: newHead, vault: out });
    } else if (stale) {
      _wcache({ head, vault: out });
    }
    return JSON.stringify({ rev: newHead, vault: stale ? out : null });
  }
  throw new Error('GitHub kept changing under the sync. Try again.');
}

async function buildCommit_(rem, merged, assets, goneAssets, folders, goneList) {
  const files = rem.tree.files, want = {}, used = {}, entries = {}; const ids = Object.keys(merged).sort();
  const add = function (path, sha) { entries[path] = { path: path, mode: '100644', type: 'blob', sha: sha }; want[path] = 1; };
  const del = function (path) { if (files[path] && !entries[path]) entries[path] = { path: path, mode: '100644', type: 'blob', sha: null }; };

  Object.keys(assets).forEach(function (k) { if (assets[k].path) used[assets[k].path] = 1; });
  const uniq = function (path) {
    const dir = dirOf_(path), b = baseOf_(path), i = b.lastIndexOf('.'), stem = i > 0 ? b.slice(0, i) : b, ext = i > 0 ? b.slice(i) : '';
    let n = 1, p = path;
    while (used[p]) p = (dir ? dir + '/' : '') + stem + ' (' + (++n) + ')' + ext;
    return p;
  };
  if (rem.legacy) for (const k of Object.keys(assets)) {
    const a = assets[k]; if (a.path || !rem.legacy.assetShas[k]) continue;
    const p = uniq(ATTACH_DIR + '/' + safeName_(a.name)); used[p] = 1; a.path = p; add(p, rem.legacy.assetShas[k]);
  }

  const sides = {};
  for (const id of ids) {
    const it = merged[id], e = encodeItem_(it); let name = e.name, k = 1, clash = true;
    while (clash) {
      clash = e.parts.some(function (pt) { const p = (e.dir ? e.dir + '/' : '') + name + pt.ext; return used[p]; });
      if (clash) name = e.name + ' (' + (++k) + ')';
    }
    const shas = {}, paths = [];
    for (const pt of e.parts) {
      const p = (e.dir ? e.dir + '/' : '') + name + pt.ext; used[p] = 1; paths.push(p);
      if (files[p] && rem.texts[p] === pt.text) { shas[p] = files[p]; } else { shas[p] = await mkBlob_(pt.text); add(p, shas[p]); }
      want[p] = 1;
    }
    e.side.path = paths[0]; e.side.files = shas; sides[id] = e.side;
    (rem.paths[id] || []).forEach(function (p) { if (paths.indexOf(p) < 0) del(p); });
  }
  Object.keys(rem.paths).forEach(function (id) { if (!merged[id]) rem.paths[id].forEach(del); });

  for (const id of ids) {
    const p = SIDE_DIR + safeId_(id) + '.json', text = JSON.stringify(sides[id], null, 2) + '\n';
    want[p] = 1; if (!(files[p] && rem.texts[p] === text)) add(p, await mkBlob_(text));
  }
  Object.keys(rem.sidePaths).forEach(function (id) { if (!merged[id]) del(rem.sidePaths[id]); });

  goneAssets.forEach(function (a) { if (a.path && !used[a.path]) del(a.path); });

  const am = {}; Object.keys(assets).sort().forEach(function (k) { am[k] = assets[k]; });
  const vtext = JSON.stringify({ v: 2, folders: folders, gone: goneList, assets: am }, null, 2) + '\n';
  want[VAULT_FILE] = 1; if (!(files[VAULT_FILE] && rem.texts[VAULT_FILE] === vtext)) add(VAULT_FILE, await mkBlob_(vtext));
  if (!files[LAYOUT_README]) add(LAYOUT_README, await mkBlob_(LAYOUT_TEXT_));

  const wantKeep = {};
  folders.forEach(function (f) {
    const fp = folderPath_(f); if (!fp) return;
    const busy = Object.keys(want).some(function (p) { return p.indexOf(fp + '/') === 0; }) || Object.keys(used).some(function (p) { return p.indexOf(fp + '/') === 0; }) || folders.some(function (o) { return folderPath_(o).indexOf(fp + '/') === 0; });
    if (!busy) wantKeep[fp + '/.gitkeep'] = 1;
  });
  for (const p of Object.keys(wantKeep)) { if (!files[p]) add(p, await mkBlob_('')); }
  Object.keys(rem.gitkeeps || {}).forEach(function (f) { const p = rem.gitkeeps[f]; if (!wantKeep[p]) del(p); });

  if (rem.legacy) rem.legacy.deletes.forEach(function (p) { if (!want[p]) del(p); });

  const list = Object.keys(entries).sort().map(function (p) { return entries[p]; });
  return { entries: list, assets: assets };
}

const LAYOUT_TEXT_ = [
  '# Lantern Desk: how this repo is laid out',
  '',
  'This repo is a normal folder of files. The Lantern Desk web app is a file explorer and editor on top of it.',
  '',
  '| What | Stored as |',
  '| --- | --- |',
  '| Notes and documents | `<folder>/<Title>.md` |',
  '| Tables | `<folder>/<Title>.csv` (header row = column names) |',
  '| Code demos | `<folder>/<Title>.html` (plus `.css` / `.js` next to it if the demo has them) |',
  '| Typesheets | `<folder>/<Title>.typesheet.txt` (`a=b` per line) |',
  '| Characters, fonts, rulebooks, trackers, choice maps, canvases, timelines | `<folder>/<Title>.<kind>.json` |',
  '| Uploaded files | `Attachments/<original name>` |',
  '',
  'Folders in the app are real folders here. Empty folders hold a `.gitkeep`.',
  '',
  '## What `.lantern/` is',
  '',
  'Only app bookkeeping, nothing you need to read: a small file per item (`.lantern/items/`) with its id, tags, properties, column types and row ids, and `vault.json` with the folder list, deleted-item markers and attachment info. The app rebuilds this if it is missing.',
  '',
  '## Editing outside the app',
  '',
  '- Edit, add, rename, move or delete files freely. The app picks the changes up on its next sync.',
  '- Any other file you add (images, audio, PDFs, ...) appears in the app as an attachment.',
  '- A renamed or moved file keeps its identity if its content is unchanged. If you rename and edit in one go it counts as a new item, so links that pointed at the old one (timelines bound to a table, characters linked to table rows) need re-linking.',
  '- Reordering rows in a CSV also reorders their hidden ids, which can detach row links. Appending rows is safe.',
  '- `Apps Script Source/`, dot-files and `LICENSE` are ignored by the app.',
  ''
].join('\n');
async function readVault_(t) {
  const sha = t.files[VAULT_FILE]; if (!sha) return { v: 2, folders: [], gone: [], assets: {} };
  const tx = await blobs_([sha]);
  const o = parseJson_(tx[sha], {}); o.folders = o.folders || []; o.gone = o.gone || []; o.assets = o.assets || {}; o.v = 2; return o;
}

async function putFile(id, type, b64, name) {
  safeId_(id);
  const sha = await mkBlob_(b64, true);
  const buf = Buffer.from(b64, 'base64');
  const size = buf.length;
  for (let i = 0; i < 4; i++) {
    const head = await head_(), t = await treeOf_(head);
    if (t.files['meta.json'] && !t.files[VAULT_FILE]) throw new Error('This repo is still in the old layout. Reload the app once so it can convert it, then upload again.');
    const v = await readVault_(t), old = v.assets[id] || {};
    let path = old.path;
    if (!path || !t.files[path]) {
      const dir = ATTACH_DIR, nm = safeName_(name || old.name || id), j = nm.lastIndexOf('.'), stem = j > 0 ? nm.slice(0, j) : nm, ext = j > 0 ? nm.slice(j) : '';
      let n = 1; const taken = {};
      Object.keys(v.assets).forEach(function (k) { if (v.assets[k].path) taken[v.assets[k].path] = 1; });
      path = dir + '/' + nm; while (t.files[path] || taken[path]) path = dir + '/' + stem + ' (' + (++n) + ')' + ext;
    }
    v.assets[id] = { id: id, name: name || old.name || baseOf_(path), type: type || old.type || 'application/octet-stream', size: size, added: old.added || Date.now(), path: path };
    const entries = [{ path: path, mode: '100644', type: 'blob', sha: sha }, { path: VAULT_FILE, mode: '100644', type: 'blob', sha: await mkBlob_(JSON.stringify(v, null, 2) + '\n') }];
    if (await commit_(head, t.tree, entries, 'Add attachment ' + baseOf_(path))) return true;
  }
  throw new Error('Could not commit the attachment.');
}

async function getFile(id) {
  safeId_(id);
  if (localMode_()) {
    const root = localRoot_();
    let a = null;
    try { a = (JSON.parse(_fs.readFileSync(_path.join(root, VAULT_FILE), 'utf8')).assets || {})[id]; } catch {}
    const p = a && a.path ? a.path : ('assets/' + id);
    const type = a && a.type || 'application/octet-stream';
    try {
      const buf = _fs.readFileSync(_path.join(root, p));
      return 'data:' + type + ';base64,' + buf.toString('base64');
    } catch { return null; }
  }
  const c = cfg_();
  const base = API + '/repos/' + c.repo + '/contents/';
  const ref = '?ref=' + encodeURIComponent(c.branch);
  const headers = { Authorization: 'Bearer ' + c.token, Accept: 'application/vnd.github.raw+json', 'X-GitHub-Api-Version': '2022-11-28', 'User-Agent': 'lantern-desk-vercel' };
  const vr = await fetch(base + encPath_(VAULT_FILE) + ref, { headers });
  let a = null;
  if (vr.status === 200) a = (parseJson_(await vr.text(), {}).assets || {})[id];
  const path = a && a.path || ('assets/' + id);
  const type = a && a.type || 'application/octet-stream';
  const r = await fetch(base + encPath_(path) + ref, { headers });
  if (r.status !== 200) return null;
  const buf = Buffer.from(await r.arrayBuffer());
  return 'data:' + type + ';base64,' + buf.toString('base64');
}

function crc32(buf) {
  let c = ~0 >>> 0;
  for (let i = 0; i < buf.length; i++) {
    c ^= buf[i];
    for (let k = 0; k < 8; k++) c = (c >>> 1) ^ (0xedb88320 & -(c & 1));
  }
  return (~c) >>> 0;
}
function zipStore(files) {
  // files: [{name, data(Buffer)}]
  const local = [];
  const central = [];
  let offset = 0;
  for (const f of files) {
    const name = Buffer.from(f.name, 'utf8');
    const data = Buffer.isBuffer(f.data) ? f.data : Buffer.from(f.data);
    const crc = crc32(data);
    const lh = Buffer.alloc(30);
    lh.writeUInt32LE(0x04034b50, 0);
    lh.writeUInt16LE(20, 4); // version
    lh.writeUInt16LE(0, 6); // flags
    lh.writeUInt16LE(0, 8); // method store
    lh.writeUInt16LE(0, 10); lh.writeUInt16LE(0, 12); // time/date
    lh.writeUInt32LE(crc, 14);
    lh.writeUInt32LE(data.length, 18);
    lh.writeUInt32LE(data.length, 22);
    lh.writeUInt16LE(name.length, 26);
    lh.writeUInt16LE(0, 28);
    local.push(lh, name, data);

    const ch = Buffer.alloc(46);
    ch.writeUInt32LE(0x02014b50, 0);
    ch.writeUInt16LE(20, 4);
    ch.writeUInt16LE(20, 6);
    ch.writeUInt16LE(0, 8);
    ch.writeUInt16LE(0, 10);
    ch.writeUInt16LE(0, 12); ch.writeUInt16LE(0, 14);
    ch.writeUInt32LE(crc, 16);
    ch.writeUInt32LE(data.length, 20);
    ch.writeUInt32LE(data.length, 24);
    ch.writeUInt16LE(name.length, 28);
    ch.writeUInt16LE(0, 30); ch.writeUInt16LE(0, 32); ch.writeUInt16LE(0, 34); ch.writeUInt16LE(0, 36);
    ch.writeUInt32LE(0, 38);
    ch.writeUInt32LE(offset, 42);
    central.push(ch, name);
    offset += lh.length + name.length + data.length;
  }
  const centralSize = central.reduce((n,b)=>n+b.length,0);
  const eocd = Buffer.alloc(22);
  eocd.writeUInt32LE(0x06054b50, 0);
  eocd.writeUInt16LE(0, 4); eocd.writeUInt16LE(0, 6);
  eocd.writeUInt16LE(files.length, 8); eocd.writeUInt16LE(files.length, 10);
  eocd.writeUInt32LE(centralSize, 12);
  eocd.writeUInt32LE(offset, 16);
  eocd.writeUInt16LE(0, 20);
  return Buffer.concat([...local, ...central, eocd]);
}

async function exportVaultZip(json) {
  const name = 'lantern-desk-backup-' + new Date().toISOString().slice(0, 10);
  const inner = name + '.json';
  const zip = zipStore([{ name: inner, data: Buffer.from(String(json), 'utf8') }]);
  return { name: name + '.zip', size: String(json).length, b64: zip.toString('base64') };
}

module.exports = { sync, getFile, putFile, exportVaultZip };
