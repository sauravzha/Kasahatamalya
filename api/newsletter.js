/**
 * Newsletter interest notification
 * POST /api/newsletter
 *
 * This endpoint deliberately does not persist subscriber data. It only sends a
 * notification to the Foundation's configured inbox, where the team can add a
 * subscriber to its approved communications platform.
 */

import nodemailer from 'nodemailer';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const MAX_EMAIL_LENGTH = 254;
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 3;
const requestLog = new Map();

function sendJson(res, status, payload) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.end(JSON.stringify(payload));
}

function getClientIp(req) {
  const forwarded = req.headers['x-forwarded-for'];
  return typeof forwarded === 'string'
    ? forwarded.split(',')[0].trim()
    : req.socket?.remoteAddress || 'unknown';
}

function isAllowedOrigin(origin) {
  if (!origin) return true;

  const localOrigin = /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/;
  const productionOrigins = new Set([
    'https://kshamtalaya.org',
    'https://www.kshamtalaya.org',
  ]);
  const deploymentOrigin = process.env.VERCEL_URL
    ? `https://${process.env.VERCEL_URL}`
    : null;

  return localOrigin.test(origin)
    || productionOrigins.has(origin)
    || origin === deploymentOrigin;
}

function applyCors(req, res) {
  const origin = req.headers.origin;
  if (!isAllowedOrigin(origin)) return false;

  if (origin) {
    res.setHeader('Access-Control-Allow-Origin', origin);
    res.setHeader('Vary', 'Origin');
  }
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  return true;
}

function isRateLimited(ip) {
  const now = Date.now();
  const current = requestLog.get(ip) || [];
  const recent = current.filter(time => now - time < RATE_LIMIT_WINDOW_MS);

  if (recent.length >= RATE_LIMIT_MAX_REQUESTS) {
    requestLog.set(ip, recent);
    return true;
  }

  recent.push(now);
  requestLog.set(ip, recent);
  return false;
}

function escapeHtml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;');
}

async function notifyTeam(email) {
  const recipient = (process.env.NEWSLETTER_ADMIN_EMAIL
    || process.env.DONATION_ADMIN_EMAIL
    || 'mail_us@kshamtalaya.org').replace(/[\r\n\0]/g, '').trim();

  const resendKey = process.env.RESEND_API_KEY;
  if (resendKey) {
    const safeEmail = escapeHtml(email);
    const fromAddr = (process.env.SMTP_FROM || process.env.RESEND_FROM || `Kshamtalaya Foundation <${recipient}>`).replace(/[\r\n\0]/g, '').trim();
    const resp = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${resendKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: fromAddr,
        to: [recipient],
        subject: 'New newsletter signup — Kshamtalaya Foundation',
        html: `
          <div style="font-family:Arial,sans-serif;max-width:560px;margin:0 auto;border:1px solid #e0e0e0;border-radius:12px;overflow:hidden;">
            <div style="background:#313234;padding:22px 28px;text-align:center;">
              <h1 style="color:#FFC72C;margin:0;font-size:20px;">New newsletter signup</h1>
            </div>
            <div style="padding:24px 28px;color:#313234;line-height:1.6;">
              <p style="margin-top:0;">A visitor asked to receive Kshamtalaya updates.</p>
              <p><strong>Email:</strong> <a href="mailto:${safeEmail}">${safeEmail}</a></p>
              <p style="font-size:13px;color:#666;margin-bottom:0;">Add this address only through the Foundation's approved communications platform and consent process.</p>
            </div>
          </div>`,
      }),
    });
    if (!resp.ok) {
      throw new Error(`Resend returned ${resp.status}`);
    }
    return;
  }

  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  const host = process.env.SMTP_HOST || (user && pass ? 'smtp.gmail.com' : '');
  const port = Number(process.env.SMTP_PORT) || 587;
  const from = (process.env.SMTP_FROM || '').trim() || user || 'mail_us@kshamtalaya.org';

  if (!host || !user || !pass) {
    if (process.env.NODE_ENV === 'production' && process.env.VERCEL) {
      throw new Error('SMTP credentials are not configured.');
    }

    console.log(`[Dev Simulation] Newsletter interest received for ${email}`);
    return;
  }

  const safeEmail = escapeHtml(email);
  const transporter = nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    requireTLS: port === 587,
    auth: { user, pass },
  });

  await transporter.sendMail({
    from: `"Kshamtalaya Foundation" <${from}>`,
    to: recipient,
    subject: 'New newsletter signup — Kshamtalaya Foundation',
    html: `
      <div style="font-family:Arial,sans-serif;max-width:560px;margin:0 auto;border:1px solid #e0e0e0;border-radius:12px;overflow:hidden;">
        <div style="background:#313234;padding:22px 28px;text-align:center;">
          <h1 style="color:#FFC72C;margin:0;font-size:20px;">New newsletter signup</h1>
        </div>
        <div style="padding:24px 28px;color:#313234;line-height:1.6;">
          <p style="margin-top:0;">A visitor asked to receive Kshamtalaya updates.</p>
          <p><strong>Email:</strong> <a href="mailto:${safeEmail}">${safeEmail}</a></p>
          <p style="font-size:13px;color:#666;margin-bottom:0;">Add this address only through the Foundation's approved communications platform and consent process.</p>
        </div>
      </div>`,
  });
}

export default async function handler(req, res) {
  if (!applyCors(req, res)) {
    return sendJson(res, 403, { success: false, error: 'Origin not allowed.' });
  }

  if (req.method === 'OPTIONS') {
    res.statusCode = 204;
    return res.end();
  }

  if (req.method !== 'POST') {
    return sendJson(res, 405, { success: false, error: 'Method not allowed.' });
  }

  if (isRateLimited(getClientIp(req))) {
    res.setHeader('Retry-After', String(RATE_LIMIT_WINDOW_MS / 1000));
    return sendJson(res, 429, { success: false, error: 'Too many requests. Please try again later.' });
  }

  const email = typeof req.body?.email === 'string'
    ? req.body.email.trim().toLowerCase()
    : '';

  if (!EMAIL_RE.test(email) || email.length > MAX_EMAIL_LENGTH) {
    return sendJson(res, 400, { success: false, error: 'Please enter a valid email address.' });
  }

  try {
    await notifyTeam(email);
    return sendJson(res, 200, {
      success: true,
      message: 'Thank you for subscribing.',
    });
  } catch (error) {
    console.error('Newsletter notification failed:', error.message);
    return sendJson(res, 503, {
      success: false,
      error: 'We could not subscribe you right now. Please try again later.',
    });
  }
}
