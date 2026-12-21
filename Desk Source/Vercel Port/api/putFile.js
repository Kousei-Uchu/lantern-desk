const { putFile } = require('./_lib');
module.exports = async (req, res) => {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body) : (req.body || []);
    const args = Array.isArray(body) ? body : (body.args || []);
    const v = await putFile(args[0], args[1], args[2], args[3]);
    res.status(200).json({ v });
  } catch (e) {
    res.status(500).json({ error: e.message || String(e) });
  }
};
