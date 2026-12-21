const crypto = require('crypto');

function tokenFor(password) {
  return crypto.createHash('sha256').update(String(password) + '::lantern-desk-auth').digest('hex');
}

function parseBody(req) {
  const body = req.body;
  if (!body) return {};
  if (typeof body === 'object') return body;
  if (typeof body === 'string') {
    try { return JSON.parse(body); } catch {}
    const params = new URLSearchParams(body);
    const out = {};
    for (const [k,v] of params) out[k]=v;
    return out;
  }
  return {};
}

module.exports = async (req, res) => {
  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Method not allowed' });
    return;
  }
  const password = process.env.APP_PASSWORD;
  if (!password) {
    res.status(503).json({ error: 'APP_PASSWORD is not set.' });
    return;
  }
  const body = parseBody(req);
  const supplied = body.password || '';
  if (String(supplied) !== String(password)) {
    // If form post, redirect back with error
    const accept = String(req.headers.accept || '');
    if (String(req.headers['content-type'] || '').includes('application/x-www-form-urlencoded') || accept.includes('text/html')) {
      res.status(302).setHeader('Location', '/?e=1').end();
      return;
    }
    res.status(401).json({ error: 'Wrong password' });
    return;
  }
  const token = tokenFor(password);
  const secure = String(req.headers['x-forwarded-proto'] || 'https') === 'https' ? '; Secure' : '';
  res.setHeader('Set-Cookie', `lantern_auth=${encodeURIComponent(token)}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${60 * 60 * 24 * 30}${secure}`);
  const accept = String(req.headers.accept || '');
  if (String(req.headers['content-type'] || '').includes('application/x-www-form-urlencoded') || accept.includes('text/html')) {
    res.status(302).setHeader('Location', '/').end();
    return;
  }
  res.status(200).json({ ok: true });
};
