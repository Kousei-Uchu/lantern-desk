#!/usr/bin/env node
const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = process.env.PORT || 3210;
const ROOT = path.resolve(__dirname);
const REPO_ROOT = process.env.LOCAL_ROOT || path.resolve(__dirname, '..', '..');

process.env.LOCAL_MODE = process.env.LOCAL_MODE || '1';
process.env.LOCAL_ROOT = REPO_ROOT;

const routes = {
  '/api/sync': require('./api/sync'),
  '/api/getFile': require('./api/getFile'),
  '/api/putFile': require('./api/putFile'),
  '/api/exportVaultZip': require('./api/exportVaultZip'),
  '/api/login': require('./api/login'),
};

function readBody(req) {
  return new Promise((resolve) => {
    let data = '';
    req.on('data', c => data += c);
    req.on('end', () => resolve(data));
  });
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, 'http://localhost');
  if (routes[url.pathname]) {
    const raw = await readBody(req);
    let body = raw;
    try { body = JSON.parse(raw); } catch {}
    req.body = body;
    req.query = Object.fromEntries(url.searchParams.entries());
    let status = 200;
    const out = {
      status(code) { status = code; return this; },
      json(obj) { const s = JSON.stringify(obj); res.writeHead(status, { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' }); res.end(s); },
      send(s) { res.writeHead(status, { 'content-type': 'text/plain; charset=utf-8', 'cache-control': 'no-store' }); res.end(s); },
      setHeader(k, v) { res.setHeader(k, v); return this; },
      end(s) { if (!res.headersSent) res.writeHead(status); res.end(s); },
    };
    try { await routes[url.pathname](req, out); }
    catch (e) { if (!res.headersSent) res.writeHead(500, { 'content-type': 'application/json' }); res.end(JSON.stringify({ error: e.message })); }
    return;
  }

  const filePath = url.pathname === '/' ? path.join(ROOT, 'index.html') : path.join(ROOT, decodeURIComponent(url.pathname));
  try {
    const buf = fs.readFileSync(filePath);
    const ext = path.extname(filePath).toLowerCase();
    const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.json': 'application/json; charset=utf-8', '.png': 'image/png', '.svg': 'image/svg+xml' };
    res.writeHead(200, { 'content-type': types[ext] || 'application/octet-stream', 'cache-control': 'no-store' });
    res.end(buf);
  } catch {
    res.writeHead(404, { 'content-type': 'text/plain; charset=utf-8' });
    res.end('Not found');
  }
});

server.listen(PORT, () => {
  console.log(`Lantern Desk local server running at http://localhost:${PORT}`);
  console.log(`LOCAL_MODE=${process.env.LOCAL_MODE}  LOCAL_ROOT=${REPO_ROOT}`);
  console.log('Manual git push/pull in your clone when you want to sync with GitHub.');
});
