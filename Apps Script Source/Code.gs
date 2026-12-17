/**
 * Lantern Desk — GitHub-backed storage.
 *
 * All data lives in a private GitHub repo (default Kousei-Uchu/lantern-desk):
 *   items/<id>.json   one file per item (note, board, timeline, table, ...)
 *   assets/<id>       attachments, stored as raw binary files
 *   meta.json         { folders, gone (tombstones), assets (metadata) }
 *
 * Apps Script is only a thin authenticated proxy. The GitHub token lives in
 * Script Properties and is never sent to the browser.
 *
 * SETUP (once): Project Settings > Script Properties > add
 *   GITHUB_TOKEN = fine-grained PAT, repo Kousei-Uchu/lantern-desk, permission "Contents: Read and write"
 * optional:  GITHUB_REPO (owner/name), GITHUB_BRANCH (default main)
 * Deploy > New deployment > Web app > Execute as: Me, Who has access: Only myself.
 */

var API = 'https://api.github.com';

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
  var r = UrlFetchApp.fetch(req_(path, method, body).url, req_(path, method, body));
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
      content: Utilities.base64Encode('# Lantern Desk data\n\nManaged by the Lantern Desk app. Do not edit by hand.\n', Utilities.Charset.UTF_8)
    }, [404, 409, 422]);
    if (put._status) throw new Error('Could not initialise the repo. Check the token has Contents read/write and the repo exists.');
    r = gh_('/git/ref/heads/' + c.branch);
  }
  return r.object.sha;
}
function treeOf_(commitSha) {
  var cm = gh_('/git/commits/' + commitSha);
  var t = gh_('/git/trees/' + cm.tree.sha + '?recursive=1');
  var map = {};
  (t.tree || []).forEach(function (e) { if (e.type === 'blob') map[e.path] = e.sha; });
  return { tree: cm.tree.sha, files: map };
}
function blobs_(shas) { // sha -> text, with cache and parallel fetch
  var cache = CacheService.getScriptCache(), out = {}, miss = [];
  var hit = cache.getAll(shas.map(function (s) { return 'b' + s; }));
  shas.forEach(function (s) { if (hit['b' + s] != null) out[s] = hit['b' + s]; else miss.push(s); });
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

/* ---------- read the whole vault at a commit ---------- */
function readRemote_(commitSha) {
  var t = treeOf_(commitSha), paths = [], shas = [];
  Object.keys(t.files).forEach(function (p) { if (p === 'meta.json' || /^items\/[^\/]+\.json$/.test(p)) { paths.push(p); shas.push(t.files[p]); } });
  var txt = blobs_(shas), items = {}, meta = { folders: [], gone: [], assets: {} };
  paths.forEach(function (p, i) {
    var o; try { o = JSON.parse(txt[shas[i]]); } catch (e) { return; }
    if (p === 'meta.json') meta = { folders: o.folders || [], gone: o.gone || [], assets: o.assets || {} };
    else items[p.slice(6, -5)] = o;
  });
  return { tree: t, items: items, meta: meta, any: paths.length > 0 };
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
      if (!q.vault) return JSON.stringify({ rev: head, vault: rem.any ? part_(rem) : null });

      var c = q.vault, gone = {}, entries = [], changed = false;
      rem.meta.gone.concat(c.gone || []).forEach(function (g) { gone[g] = 1; });
      var goneList = Object.keys(gone);
      var merged = {};
      Object.keys(rem.items).forEach(function (id) { if (!gone[id]) merged[id] = rem.items[id]; });

      Object.keys(c.items || {}).forEach(function (id) {
        if (gone[id]) return;
        var mine = c.items[id], theirs = merged[id];
        if (!theirs || mine.updated > theirs.updated) {
          merged[id] = mine;
          var text = JSON.stringify(mine);
          if (!rem.items[id] || JSON.stringify(rem.items[id]) !== text) {
            entries.push({ path: 'items/' + safeId_(id) + '.json', mode: '100644', type: 'blob', sha: mkBlob_(text) });
          }
        }
      });
      Object.keys(rem.items).forEach(function (id) {
        if (gone[id]) entries.push({ path: 'items/' + safeId_(id) + '.json', mode: '100644', type: 'blob', sha: null });
      });

      var assets = {};
      Object.keys(rem.meta.assets).forEach(function (k) { assets[k] = rem.meta.assets[k]; });
      Object.keys(c.assets || {}).forEach(function (k) { assets[k] = c.assets[k]; });
      Object.keys(assets).forEach(function (k) {
        if (gone[k]) { delete assets[k]; if (rem.tree.files['assets/' + k]) entries.push({ path: 'assets/' + safeId_(k), mode: '100644', type: 'blob', sha: null }); }
      });
      var meta = { folders: c.folders || rem.meta.folders, gone: goneList, assets: assets };
      if (JSON.stringify(meta) !== JSON.stringify(rem.meta) || !rem.tree.files['meta.json']) {
        entries.push({ path: 'meta.json', mode: '100644', type: 'blob', sha: mkBlob_(JSON.stringify(meta)) });
      }
      var out = { items: merged, folders: meta.folders, assets: assets, gone: goneList };
      var newHead = head;
      if (entries.length) {
        newHead = commit_(head, rem.tree.tree, entries, 'Lantern Desk sync ' + new Date().toISOString());
        if (!newHead) { q.rev = null; continue; } // lost a race; re-read and re-merge
      }
      return JSON.stringify({ rev: newHead, vault: stale ? out : null });
    }
    throw new Error('GitHub kept changing under the sync. Try again.');
  } finally { lock.releaseLock(); }
}

/* ---------- attachments ---------- */
function putFile(id, type, b64) {
  safeId_(id);
  var lock = LockService.getScriptLock(); lock.waitLock(30000);
  try {
    var sha = mkBlob_(b64, true);
    for (var i = 0; i < 4; i++) {
      var head = head_(), t = treeOf_(head);
      var ok = commit_(head, t.tree, [{ path: 'assets/' + id, mode: '100644', type: 'blob', sha: sha }], 'Add attachment ' + id);
      if (ok) return true;
    }
    throw new Error('Could not commit the attachment.');
  } finally { lock.releaseLock(); }
}
function getFile(id) {
  safeId_(id);
  var c = cfg_(), type = 'application/octet-stream';
  var r = UrlFetchApp.fetch(API + '/repos/' + c.repo + '/contents/assets/' + id + '?ref=' + encodeURIComponent(c.branch), {
    muteHttpExceptions: true, headers: { Authorization: 'Bearer ' + c.token, Accept: 'application/vnd.github.raw+json', 'X-GitHub-Api-Version': '2022-11-28' }
  });
  if (r.getResponseCode() !== 200) return null;
  try {
    var m = JSON.parse(readMeta_()).assets[id]; if (m && m.type) type = m.type;
  } catch (e) { }
  return 'data:' + type + ';base64,' + Utilities.base64Encode(r.getContent());
}
function readMeta_() {
  var c = cfg_();
  var r = UrlFetchApp.fetch(API + '/repos/' + c.repo + '/contents/meta.json?ref=' + encodeURIComponent(c.branch), {
    muteHttpExceptions: true, headers: { Authorization: 'Bearer ' + c.token, Accept: 'application/vnd.github.raw+json' }
  });
  return r.getResponseCode() === 200 ? r.getContentText() : '{}';
}

/* ---------- complete backup ZIP, returned to the browser ---------- */
function exportVaultZip(json) {
  var name = 'lantern-desk-backup-' + Utilities.formatDate(new Date(), 'UTC', 'yyyy-MM-dd');
  var blob = Utilities.newBlob(json, 'application/json', name + '.json');
  var zip = Utilities.zip([blob], name + '.zip');
  return { name: name + '.zip', size: json.length, b64: Utilities.base64Encode(zip.getBytes()) };
}
