/**
 * Lightweight deployment health check.
 * GET /api/health
 *
 * Point an external uptime monitor at this endpoint after deployment.
 */

function sendJson(res, status, payload) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.end(JSON.stringify(payload));
}

export default function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');

  if (req.method !== 'GET') {
    return sendJson(res, 405, { ok: false, error: 'Method not allowed' });
  }

  return sendJson(res, 200, {
    ok: true,
    service: 'kshamtalaya-website',
    timestamp: new Date().toISOString(),
  });
}
