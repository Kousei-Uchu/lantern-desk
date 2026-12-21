export const config = { matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'] };

async function tokenFor(password) {
  const data = new TextEncoder().encode(String(password) + '::lantern-desk-auth');
  const hash = await crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(hash)).map(b => b.toString(16).padStart(2, '0')).join('');
}

function getCookie(req, name) {
  const raw = req.headers.get('cookie') || '';
  for (const part of raw.split(';')) {
    const [k, ...rest] = part.trim().split('=');
    if (k === name) return decodeURIComponent(rest.join('='));
  }
  return '';
}

function loginPage(error) {
  const msg = error ? `<p style="color:#ff9a9a;margin:10px 0 0">${error}</p>` : '';
  return new Response(`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Lantern Desk</title>
<style>
body{margin:0;min-height:100vh;display:grid;place-items:center;background:radial-gradient(ellipse at 50% 40%,#232334 0,#101018 75%);color:#e9ebf7;font:16px/1.5 Inter,system-ui,sans-serif}
.card{width:min(92vw,420px);background:rgba(16,16,24,.82);border:1px solid rgba(255,255,255,.1);border-radius:16px;padding:28px;box-shadow:0 20px 60px rgba(0,0,0,.35);backdrop-filter:blur(8px)}
h1{margin:0 0 6px;font-size:28px}p{margin:0;color:#9aa3d6}
label{display:block;margin:18px 0 6px;color:#c9cde8;font-size:14px}
input{width:100%;box-sizing:border-box;padding:12px 14px;border-radius:10px;border:1px solid rgba(255,255,255,.14);background:#171721;color:#fff;font:inherit}
button{margin-top:16px;width:100%;padding:12px 14px;border-radius:10px;border:0;background:linear-gradient(90deg,#ffbf7a,#7fd6ff);color:#101018;font:inherit;font-weight:700;cursor:pointer}
small{display:block;margin-top:14px;color:#7f86ab}
</style></head>
<body><form class="card" method="POST" action="/api/login">
<h1>Lantern Desk</h1><p>Enter the password to continue.</p>
<label for="password">Password</label>
<input id="password" name="password" type="password" autocomplete="current-password" required autofocus>
<button type="submit">Open desk</button>
${msg}
<small>Protected workspace.</small>
</form></body></html>`, {
    status: error ? 401 : 200,
    headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store' }
  });
}

import { next } from '@vercel/edge';

export default async function middleware(req) {
  const password = process.env.APP_PASSWORD;
  if (!password) return next(); // local/dev mode: no password configured
  const url = new URL(req.url);
  if (url.pathname === '/api/login') return next();

  const expected = await tokenFor(password);
  const got = getCookie(req, 'lantern_auth');
  if (got && got === expected) return next();

  // API calls get a 401 JSON, pages get login form
  if (url.pathname.startsWith('/api/')) {
    return new Response(JSON.stringify({ error: 'Unauthorized' }), { status: 401, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' } });
  }
  return loginPage(url.searchParams.get('e') ? 'Wrong password.' : '');
}
