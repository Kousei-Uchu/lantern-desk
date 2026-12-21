/**
 * Lantern Desk — GitHub-backed storage.
 *
 * The repo is an ordinary project folder. The app is a file explorer and editor on top of it:
 *
 *   <folder>/<Title>.md                 notes and documents (Markdown)
 *   <folder>/<Title>.csv                tables (plain CSV, header row = column names)
 *   <folder>/<Title>.html               code demos
 *   <folder>/<Title>.typesheet.txt      typesheets (one "a=b" pair per line)
 *   <folder>/<Title>.<kind>.json        app-specific types: character, font, rules,
 *                                       tracker, flow, board, timeline
 *   Attachments/<name>                  uploaded files, original name and bytes
 *   .lantern/                           app bookkeeping only (ids, tags, column types, ...)
 *
 * Everything outside .lantern/ is readable and editable without the app. Any other file you add
 * to the repo shows up in the app as an attachment. Files in "Apps Script Source/", dot-files and
 * LICENSE are ignored by the app.
 *
 * Apps Script is only a thin authenticated proxy. The GitHub token lives in Script Properties and
 * is never sent to the browser.
 *
 * SETUP (once): Project Settings > Script Properties > add
 *   GITHUB_TOKEN = fine-grained PAT, repo Kousei-Uchu/lantern-desk, permission "Contents: Read and write"
 * optional:  GITHUB_REPO (owner/name), GITHUB_BRANCH (default main)
 * Deploy > New deployment > Web app > Execute as: Me, Who has access: Only myself.
 *
 * An older repo (items/*.json + meta.json) is converted automatically the first time the app opens.
 */

var API = 'https://api.github.com';
var LAYOUT_DIR = '.lantern', SIDE_DIR = '.lantern/items/', VAULT_FILE = '.lantern/vault.json', LAYOUT_README = '.lantern/README.md';
var ATTACH_DIR = 'Attachments';
var STUB_README_SHA_ = '3caf9a533a7a4b8c3eb4d63da5094649d80bcafe'; // git blob sha of the one-line README the app creates in an empty repo
var JSON_KINDS = { character: 1, font: 1, rules: 1, tracker: 1, flow: 1, board: 1, timeline: 1 };
var MIME = {
  png: 'image/png', jpg: 'image/jpeg', jpeg: 'image/jpeg', gif: 'image/gif', webp: 'image/webp', svg: 'image/svg+xml', bmp: 'image/bmp', ico: 'image/x-icon',
  pdf: 'application/pdf', mid: 'audio/midi', midi: 'audio/midi', mp3: 'audio/mpeg', wav: 'audio/wav', ogg: 'audio/ogg', m4a: 'audio/mp4', flac: 'audio/flac',
  mp4: 'video/mp4', webm: 'video/webm', mov: 'video/quicktime', zip: 'application/zip', txt: 'text/plain', json: 'application/json', css: 'text/css',
  js: 'text/javascript', ttf: 'font/ttf', otf: 'font/otf', woff: 'font/woff', woff2: 'font/woff2', xlsx: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
};

function doGet() {
  return HtmlService.createHtmlOutputFromFile('Index')
    .setTitle('Lantern Desk')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}

/* ---------- GitHub plumbing ---------- */
function cfg_() {
  var p = PropertiesService.getScriptProperties();
  var token = p.getProperty('GITHUB_TOKEN');
  if (!token) throw new Error('Set the GITHUB_TOKEN script property (see the comment at the top of Code.gs).');
  return { token: token, repo: p.getProperty('GITHUB_REPO') || 'Kousei-Uchu/lantern-desk', branch: p.getProperty('GITHUB_BRANCH') || 'main' };
}
function req_(path, method, body, accept) {
  var c = cfg_();
  return {
    url: API + '/repos/' + c.repo + path, method: method || 'get', muteHttpExceptions: true,
    headers: { Authorization: 'Bearer ' + c.token, Accept: accept || 'application/vnd.github+json', 'X-GitHub-Api-Version': '2022-11-28' },
    contentType: 'application/json', payload: body ? JSON.stringify(body) : null
  };
}
function gh_(path, method, body, ok) {
  var rq = req_(path, method, body);
  var r = UrlFetchApp.fetch(rq.url, rq);
  var code = r.getResponseCode();
  if (code >= 200 && code < 300) return r.getContentText() ? JSON.parse(r.getContentText()) : {};
  if (ok && ok.indexOf(code) >= 0) return { _status: code };
  throw new Error('GitHub ' + code + ' on ' + (method || 'GET') + ' ' + path + ': ' + r.getContentText().slice(0, 300));
}
function head_() {
  var c = cfg_();
  var r = gh_('/git/ref/heads/' + c.branch, 'get', null, [404, 409]);
  if (r._status) {
    // empty repo or missing branch: create the first commit through the contents API
    var put = gh_('/contents/README.md', 'put', {
      message: 'Initialise Lantern Desk', branch: c.branch,
      content: Utilities.base64Encode('# Lantern Desk\n', Utilities.Charset.UTF_8)
    }, [404, 409, 422]);
    if (put._status) throw new Error('Could not initialise the repo. Check the token has Contents read/write and the repo exists.');
    r = gh_('/git/ref/heads/' + c.branch);
  }
  return r.object.sha;
}
function treeOf_(commitSha) {
  var cm = gh_('/git/commits/' + commitSha);
  var t = gh_('/git/trees/' + cm.tree.sha + '?recursive=1');
  var map = {}, sizes = {};
  (t.tree || []).forEach(function (e) { if (e.type === 'blob') { map[e.path] = e.sha; sizes[e.path] = e.size || 0; } });
  return { tree: cm.tree.sha, files: map, sizes: sizes };
}
function blobs_(shas) { // sha -> text, with cache and parallel fetch
  var cache = CacheService.getScriptCache(), out = {}, miss = [];
  var hit = cache.getAll(shas.map(function (s) { return 'b' + s; }));
  shas.forEach(function (s) { if (hit['b' + s] != null) out[s] = hit['b' + s]; else if (miss.indexOf(s) < 0) miss.push(s); });
  for (var i = 0; i < miss.length; i += 25) {
    var chunk = miss.slice(i, i + 25);
    var rs = UrlFetchApp.fetchAll(chunk.map(function (s) { return req_('/git/blobs/' + s, 'get', null, 'application/vnd.github.raw+json'); }));
    var put = {};
    rs.forEach(function (r, k) {
      if (r.getResponseCode() !== 200) throw new Error('Could not read blob ' + chunk[k] + ' (' + r.getResponseCode() + ')');
      var t = r.getContentText(); out[chunk[k]] = t;
      if (t.length < 90000) put['b' + chunk[k]] = t;
    });
    try { cache.putAll(put, 21600); } catch (e) { }
  }
  return out;
}
function mkBlob_(text, b64) {
  var r = gh_('/git/blobs', 'post', b64 ? { content: text, encoding: 'base64' } : { content: text, encoding: 'utf-8' });
  return r.sha;
}
function commit_(parent, baseTree, entries, message) {
  var t = gh_('/git/trees', 'post', { base_tree: baseTree, tree: entries });
  var cm = gh_('/git/commits', 'post', { message: message, tree: t.sha, parents: [parent] });
  var c = cfg_();
  var r = gh_('/git/refs/heads/' + c.branch, 'patch', { sha: cm.sha, force: false }, [422, 409]);
  return r._status ? null : cm.sha; // null = someone else moved the branch; caller retries
}
function safeId_(id) { if (!/^[A-Za-z0-9_\-]+$/.test(id)) throw new Error('Unsafe id: ' + id); return id; }
function encPath_(p) { return p.split('/').map(encodeURIComponent).join('/'); }

/* ---------- naming ---------- */
function h8_(s) { // deterministic 8-char [a-z0-9] id from a string
  var a = 5381, b = 52711, i, c;
  for (i = 0; i < s.length; i++) { c = s.charCodeAt(i); a = ((a * 33) ^ c) >>> 0; b = ((b * 31) + c) >>> 0; }
  var x = (a * 2097152) + (b & 0x1fffff);
  return ('00000000' + x.toString(36)).slice(-8);
}
function safeName_(s) {
  s = String(s == null ? '' : s).replace(/[\\\/:*?"<>|\u0000-\u001f]/g, '-').replace(/^\s+|\s+$/g, '').replace(/^\.+/, function (m) { return new Array(m.length + 1).join('_'); });
  if (s.length > 120) s = s.slice(0, 120).replace(/\s+$/, '');
  return s || 'Untitled';
}
function folderPath_(f) { return String(f || '').split('/').map(function (x) { return x.replace(/^\s+|\s+$/g, ''); }).filter(Boolean).map(safeName_).join('/'); }
function dirOf_(p) { var i = p.lastIndexOf('/'); return i < 0 ? '' : p.slice(0, i); }
function baseOf_(p) { return p.slice(p.lastIndexOf('/') + 1); }
function extOf_(p) { var b = baseOf_(p), i = b.lastIndexOf('.'); return i > 0 ? b.slice(i + 1).toLowerCase() : ''; }
function managed_(p) {
  if (p.indexOf(LAYOUT_DIR + '/') === 0) return false;
  if (/^(\.git|\.github)(\/|$)/.test(p) || p.indexOf('Apps Script Source/') === 0) return false;
  if (baseOf_(p).charAt(0) === '.' || /^LICENSE/i.test(p)) return false;
  return true;
}
/* which kind of item a file is, from its name alone (null = plain attachment) */
function kindOf_(p) {
  var lp = p.toLowerCase();
  if (/\.typesheet\.txt$/.test(lp)) return 'typesheet';
  var m = lp.match(/\.([a-z]+)\.json$/); if (m && JSON_KINDS[m[1]]) return m[1];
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
function stemOf_(p, kind) { var e = extFor_(kind); return p.slice(0, p.length - e.length); }

/* ---------- CSV ---------- */
function csvCell_(v) {
  if (v === true) v = 'TRUE'; else if (v === false) v = 'FALSE';
  v = v == null ? '' : String(v);
  return /[",\n\r]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v;
}
function csvLine_(cells) { return cells.length === 1 && cells[0] === '' ? '""' : cells.join(','); }
function csvOut_(d) {
  var cols = d.cols || [], out = [csvLine_(cols.map(function (c) { return csvCell_(c.name); }))];
  (d.rows || []).forEach(function (r) { out.push(csvLine_(cols.map(function (c) { return csvCell_(r[c.id]); }))); });
  return out.join('\n') + '\n';
}
function csvParse_(t) { // keeps empty rows (they are real rows); drops only the final blank line
  var rows = [], r = [], c = '', q = false, i, ch;
  for (i = 0; i < t.length; i++) {
    ch = t.charAt(i);
    if (q) { if (ch === '"') { if (t.charAt(i + 1) === '"') { c += '"'; i++; } else q = false; } else c += ch; }
    else if (ch === '"') q = true;
    else if (ch === ',') { r.push(c); c = ''; }
    else if (ch === '\n') { r.push(c); rows.push(r); r = []; c = ''; }
    else if (ch !== '\r') c += ch;
  }
  if (c !== '' || r.length) { r.push(c); rows.push(r); }
  return rows;
}
var SELCOL_ = { canon: 'c4', inferred: 'c5', proposed: 'c3', open: 'c1', scheduled: 'c6', high: 'c1', medium: 'c3', low: 'c4', planned: 'c5', done: 'c4', must: 'c1', should: 'c3', could: 'c5', played: 'c4', 'in-universe': 'c6', 'real-world': 'c5', solved: 'c4', 'solved (partly)': 'c3', yes: 'c4', no: 'c1', scaffold: 'c3', hard: 'c1', easy: 'c4', medium2: 'c3' };
var OPTPAL_ = ['c5', 'c3', 'c4', 'c6', 'c2', 'c7', 'c1'];
/* a table made from a bare CSV: same column-type guessing as the app's own CSV import */
function buildTable_(header, body, path) {
  var cols = header.map(function (name, j) {
    name = name || 'Column ' + (j + 1);
    var vals = body.map(function (r) { return (r[j] == null ? '' : r[j]).toString(); }), ne = vals.filter(function (v) { return v !== ''; });
    var col = { id: 'c' + h8_(path + ':col:' + j + ':' + name), name: name, type: 'text', w: 0 };
    if (ne.length && ne.every(function (v) { return /^(true|false)$/i.test(v); })) col.type = 'check';
    else if (ne.length >= 3 && ne.every(function (v) { return /^-?\d+(\.\d+)?$/.test(v); }) && !/^(#|step|chapter|id|ch)$/i.test(name.trim())) col.type = 'num';
    else {
      var seen = {}, dist = ne.filter(function (v) { return seen[v] ? false : (seen[v] = 1); });
      var avg = ne.reduce(function (s, v) { return s + v.length; }, 0) / (ne.length || 1), mx = Math.max.apply(null, [0].concat(ne.map(function (v) { return v.length; })));
      if (body.length >= 5 && dist.length >= 2 && dist.length <= 8 && avg < 26 && mx < 40 && ne.length >= body.length * 0.5 && !/^(date|when|time|name|title|hex|letter|source|handle)/i.test(name)) {
        col.type = 'select'; col.opts = dist.map(function (v, k) { return { v: v, c: SELCOL_[v.toLowerCase()] || OPTPAL_[k % OPTPAL_.length] }; });
      } else if (avg > 70 || mx > 160) col.type = 'long';
    }
    return col;
  });
  var rows = body.map(function (r, i) {
    var o = { id: 'r' + h8_(path + ':row:' + i) };
    cols.forEach(function (c, j) { var v = (r[j] == null ? '' : r[j]).toString(); if (c.type === 'check') v = /^true$/i.test(v); o[c.id] = v; });
    return o;
  });
  var sel = cols.filter(function (c) { return c.type === 'select'; })[0];
  return { desc: '', cols: cols, rows: rows, view: { q: '', sort: null, mode: 'grid', filters: {}, hidden: [], group: sel ? sel.id : undefined } };
}
function decodeTable_(text, side, path) {
  var rows = csvParse_(text), header = rows.length ? rows[0] : [], body = rows.slice(1), dx = side && side.dx;
  if (!dx || !dx.cols) return buildTable_(header.length === 1 && header[0] === '' ? [] : header, body, path);
  if (!dx.cols.length && header.length === 1 && header[0] === '') header = [];
  var cols = [], used = {}, j;
  for (j = 0; j < header.length; j++) {
    var name = header[j], s = dx.cols[j], c = null;
    if (s && s.name === name && !used[s.id]) c = s;
    else c = dx.cols.filter(function (x) { return x.name === name && !used[x.id]; })[0];
    if (!c) c = { id: 'c' + h8_(path + ':col:' + j + ':' + name), name: name, type: 'text', w: 0 };
    used[c.id] = 1; cols.push(c);
  }
  var ids = dx.rowIds || [], out = {};
  Object.keys(dx).forEach(function (k) { if (k !== 'rowIds') out[k] = dx[k]; });
  out.rows = body.map(function (r, i) {
    var o = { id: ids[i] || ('r' + h8_(path + ':row:' + i)) };
    cols.forEach(function (c, k) { var v = r[k] == null ? '' : r[k]; o[c.id] = c.type === 'check' ? /^true$/i.test(v) : v; });
    return o;
  });
  out.cols = cols;
  if (out.desc == null) out.desc = '';
  if (!out.view) out.view = { q: '', sort: null, mode: 'grid', filters: {}, hidden: [] };
  return out;
}

/* ---------- item <-> files ----------
 * encodeItem_ returns the item's files plus a "sidecar" holding everything that doesn't fit the
 * file format (id, tags, column types, row ids, ...). decodeItem_ reverses it. */
function encodeItem_(it) {
  var d = it.data || {}, dx = {}, parts = [], t = it.type;
  var x = {}; Object.keys(it).forEach(function (k) { if (['id', 'type', 'title', 'folder', 'data', 'sheet', 'doc'].indexOf(k) < 0) x[k] = it[k]; });
  var rest = function (skip) { var o = {}; Object.keys(d).forEach(function (k) { if (skip.indexOf(k) < 0) o[k] = d[k]; }); return o; };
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
  var dx = (side && side.dx) || {}, d = {};
  if (kind === 'doc' || kind === 'note') { Object.keys(dx).forEach(function (k) { d[k] = dx[k]; }); d.text = texts[0]; if (!d.mode) d.mode = 'read'; return d; }
  if (kind === 'table') return decodeTable_(texts[0], side, path);
  if (kind === 'demo') { Object.keys(dx).forEach(function (k) { if (k !== 'companions') d[k] = dx[k]; }); d.html = texts[0]; d.css = ''; d.js = ''; (dx.companions || []).forEach(function (e, i) { d[e.slice(1)] = texts[i + 1] || ''; }); return d; }
  if (kind === 'typesheet') { Object.keys(dx).forEach(function (k) { d[k] = dx[k]; }); d.pairs = texts[0]; return d; }
  return JSON.parse(texts[0]);
}

/* ---------- read the whole vault at a commit ---------- */
function parseJson_(t, dflt) { try { var o = JSON.parse(t); return o && typeof o === 'object' ? o : dflt; } catch (e) { return dflt; } }

function readRemote_(commitSha) {
  var t = treeOf_(commitSha), files = t.files, paths = Object.keys(files), now = Date.now();
  var rem = { tree: t, items: {}, meta: { folders: [], gone: [], assets: {} }, texts: {}, paths: {}, sidePaths: {}, adopt: [], dropSides: [], any: false, legacy: null };
  if (files['meta.json'] && !files[VAULT_FILE]) return readLegacy_(t, rem);

  // round 1: bookkeeping
  var sidePaths = paths.filter(function (p) { return p.indexOf(SIDE_DIR) === 0 && /\.json$/.test(p); });
  var need = sidePaths.map(function (p) { return files[p]; }); if (files[VAULT_FILE]) need.push(files[VAULT_FILE]);
  var tx = blobs_(need);
  var vm = files[VAULT_FILE] ? parseJson_(tx[files[VAULT_FILE]], {}) : {};
  var vmeta = { folders: vm.folders || [], gone: vm.gone || [], assets: vm.assets || {} };
  if (files[VAULT_FILE]) rem.texts[VAULT_FILE] = tx[files[VAULT_FILE]];
  var sideByPath = {}, sideById = {}, claimed = {}, assetByPath = {};
  sidePaths.forEach(function (p) {
    var s = parseJson_(tx[files[p]], null); if (!s || !s.id || !s.path) return;
    rem.texts[p] = tx[files[p]]; rem.sidePaths[s.id] = p; sideById[s.id] = s; sideByPath[s.path] = s;
    if (s.type === 'demo' && s.dx && s.dx.companions) s.dx.companions.forEach(function (e) { claimed[stemOf_(s.path, 'demo') + e] = 1; });
  });
  Object.keys(vmeta.assets).forEach(function (id) { if (vmeta.assets[id].path) assetByPath[vmeta.assets[id].path] = id; });

  // classify files
  var cand = {}, kinds = {}, attach = [], gitkeeps = {};
  paths.forEach(function (p) {
    if (baseOf_(p) === '.gitkeep' && managed_(dirOf_(p) + '/x')) { gitkeeps[dirOf_(p)] = p; return; }
    if (!managed_(p) || (p === 'README.md' && files[p] === STUB_README_SHA_)) return;
    var k = (assetByPath[p] || p.indexOf(ATTACH_DIR + '/') === 0 || claimed[p]) ? null : kindOf_(p);
    if (k) { cand[p] = 1; kinds[p] = k; } else if (!claimed[p]) attach.push(p);
  });

  // round 2: item content (companions too)
  var needP = Object.keys(cand);
  Object.keys(claimed).forEach(function (p) { if (files[p]) needP.push(p); });
  var tx2 = blobs_(needP.map(function (p) { return files[p]; }));
  needP.forEach(function (p) { rem.texts[p] = tx2[files[p]]; });

  // orphan sidecars (their file is gone) may be a move/rename: match by content hash
  var orphans = Object.keys(sideById).filter(function (id) { return !files[sideById[id].path]; }).map(function (id) { return sideById[id]; });
  var adopted = {};
  var sideFor = function (p) {
    if (sideByPath[p] && files[p]) return sideByPath[p];
    for (var i = 0; i < orphans.length; i++) {
      var o = orphans[i]; if (adopted[o.id] || !o.files) continue;
      if (o.files[o.path] === files[p] && (o.type === kinds[p] || ((o.type === 'note' || o.type === 'doc') && kinds[p] === 'doc'))) { adopted[o.id] = 1; return o; }
    }
    return null;
  };

  var seenId = {};
  Object.keys(cand).sort().forEach(function (p) {
    var kind = kinds[p], side = sideFor(p), id = side ? side.id : 'i_' + h8_(p);
    if (seenId[id]) id = 'i_' + h8_(p + '#' + id);
    seenId[id] = 1;
    var companions = side && side.dx && side.dx.companions || [], stem = stemOf_(p, kind);
    var texts = [rem.texts[p]]; companions.forEach(function (e) { texts.push(rem.texts[stem + e]); });
    var data; try { data = decodeData_(kind, texts, side, p); } catch (e) { delete cand[p]; attach.push(p); return; }
    var name = baseOf_(stemOf_(p, kind)), dir = dirOf_(p);
    var title = side && safeName_(side.title) === name ? side.title : name;
    var folder = side && folderPath_(side.folder) === dir ? side.folder : dir;
    var type = side && (side.type === 'note' || side.type === 'doc') && kind === 'doc' ? side.type : kind;
    var item = { id: id, type: type, title: title, folder: folder };
    var x = side && side.x || { tags: [], props: {}, attachments: [], created: now, updated: now };
    Object.keys(x).forEach(function (k) { item[k] = x[k]; });
    var same = side && side.files && side.path === p && Object.keys(side.files).every(function (q) { return files[q] === side.files[q]; }) && companions.every(function (e) { return files[stem + e]; });
    if (!side) rem.adopt.push(id);
    else if (!same || title !== side.title || folder !== side.folder) { item.updated = now; rem.adopt.push(id); } // edited, moved or renamed outside the app
    item.data = data; rem.items[id] = item; rem.paths[id] = [p].concat(companions.map(function (e) { return stem + e; }).filter(function (q) { return files[q]; }));
    rem.any = true;
  });
  Object.keys(sideById).forEach(function (id) { if (!adopted[id] && !rem.items[id]) { rem.dropSides.push(id); vmeta.gone.push(id); } });

  // attachments
  attach.forEach(function (p) {
    var id = assetByPath[p] || 'a_' + h8_(p), old = vmeta.assets[id] || {};
    rem.meta.assets[id] = { id: id, name: baseOf_(p), type: old.type || MIME[extOf_(p)] || 'application/octet-stream', size: t.sizes[p] || 0, added: old.added || now, path: p };
    rem.any = true;
  });
  Object.keys(vmeta.assets).forEach(function (id) { // keep uploads that haven't been committed yet; forget files deleted outside the app
    var a = vmeta.assets[id];
    if (!a.path) rem.meta.assets[id] = a; else if (!files[a.path]) vmeta.gone.push(id);
  });

  // folders
  var fs = {}, addF = function (f) { var s = f.split('/'); for (var i = 1; i <= s.length; i++) fs[s.slice(0, i).join('/')] = 1; };
  vmeta.folders.forEach(function (f) { if (f) addF(f); });
  Object.keys(rem.items).forEach(function (id) { if (rem.items[id].folder) addF(rem.items[id].folder); });
  Object.keys(gitkeeps).forEach(function (f) { if (f) addF(f); });
  var seenF = {}, ordered = vmeta.folders.filter(function (f) { if (!f || !fs[f] || seenF[f]) return false; return (seenF[f] = 1); }); // keep the stored order, add new ones after
  rem.meta.folders = ordered.concat(Object.keys(fs).sort().filter(function (f) { return !seenF[f]; }));
  rem.meta.gone = vmeta.gone.filter(function (g, i, a) { return a.indexOf(g) === i; });
  rem.gitkeeps = gitkeeps;
  if (files[VAULT_FILE]) rem.any = true;
  return rem;
}

/* the old layout: items/<id>.json + assets/<id> + meta.json */
function readLegacy_(t, rem) {
  var files = t.files, paths = Object.keys(files);
  var ip = paths.filter(function (p) { return /^items\/[^\/]+\.json$/.test(p); });
  var tx = blobs_(ip.map(function (p) { return files[p]; }).concat([files['meta.json']]));
  var meta = parseJson_(tx[files['meta.json']], {});
  rem.meta = { folders: meta.folders || [], gone: meta.gone || [], assets: meta.assets || {} };
  rem.legacy = { deletes: ['meta.json'].concat(ip), assetShas: {} };
  ip.forEach(function (p) { var o = parseJson_(tx[files[p]], null); if (o && o.id) { delete o.sheet; delete o.doc; rem.items[o.id] = o; rem.paths[o.id] = []; } });
  paths.forEach(function (p) { var m = p.match(/^assets\/([^\/]+)$/); if (m) { rem.legacy.assetShas[m[1]] = files[p]; rem.legacy.deletes.push(p); } });
  rem.any = true; rem.texts = {};
  return rem;
}
function part_(r) { return { items: r.items, folders: r.meta.folders, assets: r.meta.assets, gone: r.meta.gone }; }

/* ---------- sync ----------
 * client sends {vault: {items, folders, assets, gone} | null, rev}
 * returns     {rev, vault?}   vault is only included when the client is stale
 */
function sync(json) {
  var q = JSON.parse(json), lock = LockService.getScriptLock();
  lock.waitLock(30000);
  try {
    for (var attempt = 0; attempt < 4; attempt++) {
      var head = head_(), stale = q.rev !== head;
      if (!q.vault && !stale) return JSON.stringify({ rev: head });
      var rem = readRemote_(head);
      if (!q.vault && !rem.any) return JSON.stringify({ rev: head, vault: null });

      var c = q.vault || { items: {}, folders: null, assets: {}, gone: [] };
      var gone = {}, merged = {};
      rem.meta.gone.concat(c.gone || []).forEach(function (g) { gone[g] = 1; });
      var goneList = Object.keys(gone);
      Object.keys(rem.items).forEach(function (id) { if (!gone[id]) merged[id] = rem.items[id]; });
      Object.keys(c.items || {}).forEach(function (id) {
        if (gone[id]) return;
        var mine = c.items[id], theirs = merged[id];
        if (!theirs || mine.updated > theirs.updated) merged[id] = mine;
      });
      var assets = {};
      Object.keys(rem.meta.assets).forEach(function (k) { assets[k] = rem.meta.assets[k]; });
      Object.keys(c.assets || {}).forEach(function (k) { assets[k] = Object.assign({}, assets[k] || {}, c.assets[k]); });
      var goneAssets = [];
      Object.keys(assets).forEach(function (k) { if (gone[k]) { goneAssets.push(assets[k]); delete assets[k]; } });
      var folders = c.folders || rem.meta.folders;

      var built = buildCommit_(rem, merged, assets, goneAssets, folders, goneList);
      var out = { items: merged, folders: folders, assets: built.assets, gone: goneList };
      var newHead = head;
      if (built.entries.length) {
        newHead = commit_(head, rem.tree.tree, built.entries, rem.legacy ? 'Lantern Desk: convert to plain files' : 'Lantern Desk sync ' + new Date().toISOString());
        if (!newHead) { q.rev = null; continue; } // lost a race; re-read and re-merge
      }
      return JSON.stringify({ rev: newHead, vault: stale ? out : null });
    }
    throw new Error('GitHub kept changing under the sync. Try again.');
  } finally { lock.releaseLock(); }
}

/* turn the merged vault into tree entries: write what changed, delete what disappeared */
function buildCommit_(rem, merged, assets, goneAssets, folders, goneList) {
  var files = rem.tree.files, want = {}, used = {}, entries = {}, ids = Object.keys(merged).sort();
  var add = function (path, sha) { entries[path] = { path: path, mode: '100644', type: 'blob', sha: sha }; want[path] = 1; };
  var del = function (path) { if (files[path] && !entries[path]) entries[path] = { path: path, mode: '100644', type: 'blob', sha: null }; };

  // attachments keep their path; ones still on the old layout move to Attachments/<name>
  Object.keys(assets).forEach(function (k) { if (assets[k].path) used[assets[k].path] = 1; });
  var uniq = function (path) {
    var dir = dirOf_(path), b = baseOf_(path), i = b.lastIndexOf('.'), stem = i > 0 ? b.slice(0, i) : b, ext = i > 0 ? b.slice(i) : '', n = 1, p = path;
    while (used[p]) p = (dir ? dir + '/' : '') + stem + ' (' + (++n) + ')' + ext;
    return p;
  };
  if (rem.legacy) Object.keys(assets).forEach(function (k) {
    var a = assets[k]; if (a.path || !rem.legacy.assetShas[k]) return;
    var p = uniq(ATTACH_DIR + '/' + safeName_(a.name)); used[p] = 1; a.path = p; add(p, rem.legacy.assetShas[k]);
  });

  // item files
  var sides = {};
  ids.forEach(function (id) {
    var it = merged[id], e = encodeItem_(it), name = e.name, k = 1, clash = true;
    while (clash) {
      clash = e.parts.some(function (pt) { var p = (e.dir ? e.dir + '/' : '') + name + pt.ext; return used[p]; });
      if (clash) name = e.name + ' (' + (++k) + ')';
    }
    var shas = {}, paths = [];
    e.parts.forEach(function (pt) {
      var p = (e.dir ? e.dir + '/' : '') + name + pt.ext; used[p] = 1; paths.push(p);
      if (files[p] && rem.texts[p] === pt.text) shas[p] = files[p]; else { shas[p] = mkBlob_(pt.text); add(p, shas[p]); }
      want[p] = 1;
    });
    e.side.path = paths[0]; e.side.files = shas; sides[id] = e.side;
    (rem.paths[id] || []).forEach(function (p) { if (paths.indexOf(p) < 0) del(p); });
  });
  Object.keys(rem.paths).forEach(function (id) { if (!merged[id]) rem.paths[id].forEach(del); });

  // sidecars
  ids.forEach(function (id) {
    var p = SIDE_DIR + safeId_(id) + '.json', text = JSON.stringify(sides[id], null, 2) + '\n';
    want[p] = 1; if (!(files[p] && rem.texts[p] === text)) add(p, mkBlob_(text));
  });
  Object.keys(rem.sidePaths).forEach(function (id) { if (!merged[id]) del(rem.sidePaths[id]); });

  // attachments deleted in the app
  goneAssets.forEach(function (a) { if (a.path && !used[a.path]) del(a.path); });

  // vault.json: folders, tombstones, attachment metadata
  var am = {}; Object.keys(assets).sort().forEach(function (k) { am[k] = assets[k]; });
  var vtext = JSON.stringify({ v: 2, folders: folders, gone: goneList, assets: am }, null, 2) + '\n';
  want[VAULT_FILE] = 1; if (!(files[VAULT_FILE] && rem.texts[VAULT_FILE] === vtext)) add(VAULT_FILE, mkBlob_(vtext));
  if (!files[LAYOUT_README]) add(LAYOUT_README, mkBlob_(LAYOUT_TEXT_));

  // empty folders are kept alive with a .gitkeep
  var wantKeep = {};
  folders.forEach(function (f) {
    var fp = folderPath_(f); if (!fp) return;
    var busy = Object.keys(want).some(function (p) { return p.indexOf(fp + '/') === 0; }) || Object.keys(used).some(function (p) { return p.indexOf(fp + '/') === 0; }) || folders.some(function (o) { return folderPath_(o).indexOf(fp + '/') === 0; });
    if (!busy) wantKeep[fp + '/.gitkeep'] = 1;
  });
  Object.keys(wantKeep).forEach(function (p) { if (!files[p]) add(p, mkBlob_('')); });
  Object.keys(rem.gitkeeps || {}).forEach(function (f) { var p = rem.gitkeeps[f]; if (!wantKeep[p]) del(p); });

  // old layout clean-up
  if (rem.legacy) rem.legacy.deletes.forEach(function (p) { if (!want[p]) del(p); });

  var list = Object.keys(entries).sort().map(function (p) { return entries[p]; });
  // an add and a delete of the same path: the add wins (already guaranteed by `del` ordering above)
  return { entries: list, assets: assets };
}

var LAYOUT_TEXT_ = [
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

/* ---------- attachments ---------- */
function readVault_(t) {
  var sha = t.files[VAULT_FILE]; if (!sha) return { v: 2, folders: [], gone: [], assets: {} };
  var o = parseJson_(blobs_([sha])[sha], {}); o.folders = o.folders || []; o.gone = o.gone || []; o.assets = o.assets || {}; o.v = 2; return o;
}
function putFile(id, type, b64, name) {
  safeId_(id);
  var lock = LockService.getScriptLock(); lock.waitLock(30000);
  try {
    var sha = mkBlob_(b64, true), size = Math.floor(b64.length * 3 / 4) - (b64.slice(-2) === '==' ? 2 : b64.slice(-1) === '=' ? 1 : 0);
    for (var i = 0; i < 4; i++) {
      var head = head_(), t = treeOf_(head);
      if (t.files['meta.json'] && !t.files[VAULT_FILE]) throw new Error('This repo is still in the old layout. Reload the app once so it can convert it, then upload again.');
      var v = readVault_(t), old = v.assets[id] || {}, path = old.path;
      if (!path || !t.files[path]) {
        var dir = ATTACH_DIR, nm = safeName_(name || old.name || id), j = nm.lastIndexOf('.'), stem = j > 0 ? nm.slice(0, j) : nm, ext = j > 0 ? nm.slice(j) : '', n = 1, taken = {};
        Object.keys(v.assets).forEach(function (k) { if (v.assets[k].path) taken[v.assets[k].path] = 1; });
        path = dir + '/' + nm; while (t.files[path] || taken[path]) path = dir + '/' + stem + ' (' + (++n) + ')' + ext;
      }
      v.assets[id] = { id: id, name: name || old.name || baseOf_(path), type: type || old.type || 'application/octet-stream', size: size, added: old.added || Date.now(), path: path };
      var entries = [{ path: path, mode: '100644', type: 'blob', sha: sha }, { path: VAULT_FILE, mode: '100644', type: 'blob', sha: mkBlob_(JSON.stringify(v, null, 2) + '\n') }];
      if (commit_(head, t.tree, entries, 'Add attachment ' + baseOf_(path))) return true;
    }
    throw new Error('Could not commit the attachment.');
  } finally { lock.releaseLock(); }
}
function getFile(id) {
  safeId_(id);
  var c = cfg_(), opt = { muteHttpExceptions: true, headers: { Authorization: 'Bearer ' + c.token, Accept: 'application/vnd.github.raw+json', 'X-GitHub-Api-Version': '2022-11-28' } };
  var base = API + '/repos/' + c.repo + '/contents/', ref = '?ref=' + encodeURIComponent(c.branch);
  var vr = UrlFetchApp.fetch(base + encPath_(VAULT_FILE) + ref, opt), a = null;
  if (vr.getResponseCode() === 200) a = (parseJson_(vr.getContentText(), {}).assets || {})[id];
  var path = a && a.path || ('assets/' + id), type = a && a.type || 'application/octet-stream';
  var r = UrlFetchApp.fetch(base + encPath_(path) + ref, opt);
  if (r.getResponseCode() !== 200) return null;
  return 'data:' + type + ';base64,' + Utilities.base64Encode(r.getContent());
}

/* ---------- complete backup ZIP, returned to the browser ---------- */
function exportVaultZip(json) {
  var name = 'lantern-desk-backup-' + Utilities.formatDate(new Date(), 'UTC', 'yyyy-MM-dd');
  var blob = Utilities.newBlob(json, 'application/json', name + '.json');
  var zip = Utilities.zip([blob], name + '.zip');
  return { name: name + '.zip', size: json.length, b64: Utilities.base64Encode(zip.getBytes()) };
}