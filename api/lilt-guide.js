const crypto = require('node:crypto');
module.exports = (req, res) => {
  res.setHeader('Cache-Control', 'private, no-store, max-age=0, must-revalidate');
  res.setHeader('CDN-Cache-Control', 'no-store');
  res.setHeader('Vercel-CDN-Cache-Control', 'no-store');
  res.setHeader('X-Robots-Tag', 'noindex, nofollow, noarchive');
  res.setHeader('Referrer-Policy', 'no-referrer');
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Content-Security-Policy', "default-src 'none'; style-src 'unsafe-inline'; script-src 'unsafe-inline'; img-src data:; base-uri 'none'; form-action 'none'; frame-ancestors 'none'");
  if (!['GET', 'HEAD'].includes(req.method)) {
    res.setHeader('Allow', 'GET, HEAD');
    return res.status(405).end();
  }
  const hash = process.env.LILT_GUIDE_PASSWORD_HASH;
  const count = Number(process.env.LILT_GUIDE_PART_COUNT);
  if (!/^[a-f0-9]{64}$/i.test(hash || '') || !Number.isInteger(count) || count < 1 || count > 16) {
    return res.status(503).send('Guide unavailable.');
  }
  const auth = req.headers.authorization || '';
  let valid = false;
  if (typeof auth === 'string' && auth.length <= 512 && /^Basic [A-Za-z0-9+/=]+$/i.test(auth)) {
    const decoded = Buffer.from(auth.slice(6), 'base64').toString('utf8');
    const colon = decoded.indexOf(':');
    if (colon >= 0 && decoded.slice(0, colon) === 'lilt') {
      const digest = crypto.createHash('sha256').update(decoded.slice(colon + 1), 'utf8').digest();
      valid = crypto.timingSafeEqual(digest, Buffer.from(hash, 'hex'));
    }
  }
  if (!valid) {
    res.setHeader('WWW-Authenticate', 'Basic realm="Private guide", charset="UTF-8"');
    res.setHeader('Content-Type', 'text/plain; charset=utf-8');
    return res.status(401).send('Authentication required.');
  }
  const parts = Array.from({length: count}, (_, i) => process.env['LILT_GUIDE_PART_' + i]);
  if (parts.some(p => !p)) return res.status(503).send('Guide unavailable.');
  const html = parts.join('');
  if (!html.startsWith('<!doctype html>') || !html.endsWith('</html>')) return res.status(503).send('Guide unavailable.');
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  return req.method === 'HEAD' ? res.status(200).end() : res.status(200).send(html);
};