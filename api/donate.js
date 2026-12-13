/**
 * Vercel Serverless Function — Hardened Two-Step Donation & Payment Verification API
 * POST /api/donate
 *
 * Official Recipient: mail_us@kshamtalaya.org
 *
 * Flow:
 *   1. action: 'prepare' — Strictly validates mandatory donor fields (Name, PAN, Mobile, City,
 *      Email, Address, State, PIN, Amount), issues an AES-256-GCM sealed session token +
 *      donationRef, and unlocks the SHA-256-pinned Kshamtalaya Foundation UPI QR.
 *      Does NOT send email before payment.
 *   2. action: 'confirm' — Verifies the sealed AES-256-GCM token + UTR/Transaction Ref +
 *      donor payment confirmation, enforces single-use replay guard, and ONLY THEN emails
 *      the complete donor & payment verification record to mail_us@kshamtalaya.org.
 *
 * Environment variables (set in Vercel Dashboard or .env — NEVER in frontend):
 *   DONATION_ADMIN_EMAIL   — official Kshamtalaya email (defaults to mail_us@kshamtalaya.org)
 *   DONATION_TOKEN_SECRET  — random 64-char hex secret for AES-256-GCM session sealing
 *   RESEND_API_KEY         — optional Resend HTTPS API key (preferred fallback/primary)
 *   SMTP_HOST              — e.g. smtp.gmail.com
 *   SMTP_PORT              — e.g. 587
 *   SMTP_USER              — e.g. mail_us@kshamtalaya.org
 *   SMTP_PASS              — SMTP password / Google App Password
 *   SMTP_FROM              — From address for emails (defaults to mail_us@kshamtalaya.org)
 */

import nodemailer from 'nodemailer';
import {
  createCipheriv,
  createDecipheriv,
  createHash,
  randomBytes,
  randomUUID,
} from 'crypto';
import fs from 'fs';
import path from 'path';
import os from 'os';

/* -- Constants & Security Config -- */

const OFFICIAL_ADMIN_EMAIL = 'mail_us@kshamtalaya.org';
const QR_IMAGE_PATH = '/assets/payment/kshamtalaya-qr.jpg';
const QR_PINNED_SHA256 = '0a214632c594b880166ab704fc77dfe322ec2df6da8f3ff3fb08f86492487385';
const MERCHANT_NAME = 'KSHAMTALAYA FOUNDATION';
const MERCHANT_MOBILE = '9672988844';

const SEALED_AAD = Buffer.from('kshamtalaya-donate-session-v2', 'utf8');
const TOKEN_TTL_MS = 45 * 60 * 1000; // 45 minutes to complete UPI scan + UTR submit

const MOBILE_RE = /^[6-9]\d{9}$/;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PAN_RE = /^[A-Z]{5}[0-9]{4}[A-Z]$/;
const PIN_RE = /^\d{6}$/;
const MIN_AMOUNT = 1;
const MAX_AMOUNT = 10000000;

const MAX_FIELD_LENGTHS = {
  fullName: 120,
  email: 254,
  address: 200,
  city: 100,
  state: 100,
};

const ALLOWED_STATES = new Set([
  'Andhra Pradesh',
  'Arunachal Pradesh',
  'Assam',
  'Bihar',
  'Chhattisgarh',
  'Delhi',
  'Goa',
  'Gujarat',
  'Haryana',
  'Himachal Pradesh',
  'Jharkhand',
  'Karnataka',
  'Kerala',
  'Madhya Pradesh',
  'Maharashtra',
  'Manipur',
  'Meghalaya',
  'Mizoram',
  'Nagaland',
  'Odisha',
  'Punjab',
  'Rajasthan',
  'Sikkim',
  'Tamil Nadu',
  'Telangana',
  'Tripura',
  'Uttar Pradesh',
  'Uttarakhand',
  'West Bengal',
  'Andaman and Nicobar Islands',
  'Chandigarh',
  'Dadra and Nagar Haveli and Daman and Diu',
  'Jammu and Kashmir',
  'Ladakh',
  'Lakshadweep',
  'Puducherry',
]);

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_PREPARE_MAX = 12;
const RATE_LIMIT_CONFIRM_MAX = 6;
const prepareLog = new Map();
const confirmLog = new Map();
const consumedJtis = new Map();

/* -- Response & Security Helpers -- */

function setSecurityHeaders(res) {
  res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, private');
  res.setHeader('Pragma', 'no-cache');
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('Cross-Origin-Resource-Policy', 'same-origin');
}

function sendJson(res, status, payload) {
  setSecurityHeaders(res);
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.end(JSON.stringify(payload));
}

function escapeHtml(value) {
  return String(value ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;');
}

function stripHeaderBreaks(value) {
  return String(value ?? '').replace(/[\r\n\0]/g, ' ').trim();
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
  const fetchSite = req.headers['sec-fetch-site'];

  if (!isAllowedOrigin(origin)) return false;
  if (fetchSite && fetchSite === 'cross-site') return false;

  if (origin) {
    res.setHeader('Access-Control-Allow-Origin', origin);
    res.setHeader('Vary', 'Origin');
  }
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  return true;
}

function isRateLimited(store, key, maxRequests) {
  const now = Date.now();
  const recent = (store.get(key) || [])
    .filter(time => now - time < RATE_LIMIT_WINDOW_MS);

  if (recent.length >= maxRequests) {
    store.set(key, recent);
    return true;
  }

  recent.push(now);
  store.set(key, recent);
  return false;
}

function trimClean(value) {
  if (typeof value !== 'string') return '';
  return value.replace(/[\r\n\0\u0001-\u001F\u007F]/g, ' ').trim();
}

/* -- AES-256-GCM Stateless Session Sealing -- */

function getSealingKey() {
  const keyMaterial =
    process.env.DONATION_TOKEN_SECRET
    || process.env.SMTP_PASS
    || process.env.RESEND_API_KEY
    || `${process.env.VERCEL_PROJECT_ID || 'kf'}:${process.env.VERCEL_URL || 'local'}:kshamtalaya-donate-seal`;

  return createHash('sha256').update(keyMaterial, 'utf8').digest();
}

function sealPayload(payload) {
  const key = getSealingKey();
  const iv = randomBytes(12);
  const cipher = createCipheriv('aes-256-gcm', key, iv);
  cipher.setAAD(SEALED_AAD);

  const plaintext = Buffer.from(JSON.stringify(payload), 'utf8');
  const encrypted = Buffer.concat([cipher.update(plaintext), cipher.final()]);
  const tag = cipher.getAuthTag();

  return [
    'v2',
    iv.toString('base64url'),
    tag.toString('base64url'),
    encrypted.toString('base64url'),
  ].join('.');
}

function unsealPayload(token) {
  if (typeof token !== 'string' || token.length > 4096) {
    throw new Error('Invalid security session token.');
  }

  const parts = token.split('.');
  if (parts.length !== 4 || parts[0] !== 'v2') {
    throw new Error('Invalid security session format.');
  }

  const iv = Buffer.from(parts[1], 'base64url');
  const tag = Buffer.from(parts[2], 'base64url');
  const ciphertext = Buffer.from(parts[3], 'base64url');

  if (iv.length !== 12 || tag.length !== 16 || ciphertext.length === 0) {
    throw new Error('Corrupted security token.');
  }

  const decipher = createDecipheriv('aes-256-gcm', getSealingKey(), iv);
  decipher.setAAD(SEALED_AAD);
  decipher.setAuthTag(tag);

  const decrypted = Buffer.concat([decipher.update(ciphertext), decipher.final()]);
  const parsed = JSON.parse(decrypted.toString('utf8'));

  if (!parsed || typeof parsed !== 'object' || !parsed.exp || Date.now() > parsed.exp) {
    throw new Error('Your donation verification session expired. Please re-submit your details.');
  }

  return parsed;
}

/* -- Validation Helpers -- */

function validateDonor(body) {
  const errors = [];

  const amount = Number(body.amount);
  if (!Number.isFinite(amount) || amount < MIN_AMOUNT || amount > MAX_AMOUNT) {
    errors.push({
      field: 'amount',
      message: `Please enter a valid donation amount between ₹${MIN_AMOUNT} and ₹${MAX_AMOUNT.toLocaleString('en-IN')}.`,
    });
  }

  const fullName = trimClean(body.fullName);
  if (!fullName || fullName.length < 2) {
    errors.push({ field: 'fullName', message: 'Full legal name is required.' });
  } else if (fullName.length > MAX_FIELD_LENGTHS.fullName) {
    errors.push({ field: 'fullName', message: 'Full name is too long.' });
  }

  const mobile = trimClean(body.mobile).replace(/\D/g, '');
  if (!MOBILE_RE.test(mobile)) {
    errors.push({ field: 'mobile', message: 'A valid 10-digit Indian mobile number is required.' });
  }

  const email = trimClean(body.email).toLowerCase();
  if (!EMAIL_RE.test(email) || email.length > MAX_FIELD_LENGTHS.email) {
    errors.push({ field: 'email', message: 'A valid email address is required.' });
  }

  const address1 = trimClean(body.address1);
  if (!address1 || address1.length < 3) {
    errors.push({ field: 'address1', message: 'Address Line 1 is required.' });
  } else if (address1.length > MAX_FIELD_LENGTHS.address) {
    errors.push({ field: 'address1', message: 'Address Line 1 is too long.' });
  }

  const city = trimClean(body.city);
  if (!city || city.length < 2) {
    errors.push({ field: 'city', message: 'City or Town is required.' });
  } else if (city.length > MAX_FIELD_LENGTHS.city) {
    errors.push({ field: 'city', message: 'City or Town is too long.' });
  }

  const state = trimClean(body.state);
  if (!state || !ALLOWED_STATES.has(state)) {
    errors.push({ field: 'state', message: 'Please select a valid Indian State or Union Territory.' });
  }

  const pinCode = trimClean(body.pinCode);
  if (!PIN_RE.test(pinCode)) {
    errors.push({ field: 'pinCode', message: 'A valid 6-digit PIN code is required.' });
  }

  const pan = trimClean(body.pan).toUpperCase();
  if (!PAN_RE.test(pan)) {
    errors.push({ field: 'pan', message: 'A valid 10-character PAN number is required (e.g. ABCDE1234F).' });
  }

  return {
    errors,
    data: {
      amount: Math.round(amount * 100) / 100,
      fullName,
      mobile,
      email,
      address1,
      address2: trimClean(body.address2).slice(0, MAX_FIELD_LENGTHS.address),
      city,
      state,
      pinCode,
      pan,
      whatsappOptIn: Boolean(body.whatsappOptIn),
    },
  };
}

function maskPAN(pan) {
  if (!pan || pan.length !== 10) return '**********';
  return `${pan.slice(0, 2)}****${pan.slice(6)}`;
}

/* -- Local/Tmp Persistent Backup & Replay Store -- */

const RECORDS_DIR = process.env.DONATION_RECORDS_DIR || path.join(os.tmpdir(), 'kshamtalaya-donations');

function ensureDir() {
  if (!fs.existsSync(RECORDS_DIR)) {
    fs.mkdirSync(RECORDS_DIR, { recursive: true });
  }
}

function saveConfirmedRecord(record) {
  try {
    ensureDir();
    // Strict basename safeguard against path traversal
    const safeRef = record.donationRef.replace(/[^A-Z0-9-]/g, '');
    if (!safeRef) return;
    fs.writeFileSync(
      path.join(RECORDS_DIR, `${safeRef}.json`),
      JSON.stringify(record, null, 2),
      'utf-8'
    );
  } catch (err) {
    console.warn('Non-fatal: could not write backup record to tmp:', err.message);
  }
}

function isJtiConsumed(jti, donationRef) {
  const now = Date.now();
  for (const [k, exp] of consumedJtis.entries()) {
    if (exp < now) consumedJtis.delete(k);
  }
  if (consumedJtis.has(jti)) return true;

  try {
    const safeRef = String(donationRef || '').replace(/[^A-Z0-9-]/g, '');
    if (safeRef && fs.existsSync(path.join(RECORDS_DIR, `${safeRef}.json`))) {
      const existing = JSON.parse(fs.readFileSync(path.join(RECORDS_DIR, `${safeRef}.json`), 'utf8'));
      return existing?.emailSent === true;
    }
  } catch {
    // Ignore fs read fallback errors
  }

  return false;
}

function markJtiConsumed(jti, exp) {
  consumedJtis.set(jti, exp || Date.now() + TOKEN_TTL_MS);
}

/* -- Email Builders & Senders -- */

function buildNotificationHtml(record) {
  const confirmedAt = new Date(record.confirmedAt).toLocaleString('en-IN', {
    dateStyle: 'full',
    timeStyle: 'medium',
    timeZone: 'Asia/Kolkata',
  });
  const submittedAt = new Date(record.submittedAt).toLocaleString('en-IN', {
    dateStyle: 'full',
    timeStyle: 'medium',
    timeZone: 'Asia/Kolkata',
  });

  const safe = {
    donationRef: escapeHtml(record.donationRef),
    utrNumber: record.utrNumber ? escapeHtml(record.utrNumber) : '',
    fullName: escapeHtml(record.fullName),
    pan: escapeHtml(record.pan),
    mobile: escapeHtml(record.mobile),
    email: escapeHtml(record.email),
    address1: escapeHtml(record.address1),
    address2: escapeHtml(record.address2),
    city: escapeHtml(record.city),
    state: escapeHtml(record.state),
    pinCode: escapeHtml(record.pinCode),
    confirmedAt: escapeHtml(confirmedAt),
    submittedAt: escapeHtml(submittedAt),
    adminEmail: escapeHtml(record.recipientEmail),
  };

  const optionalUtrRow = safe.utrNumber
    ? `
          <tr style="border-bottom:1px solid #edf2f7;background:#f8fafc;">
            <td style="padding:10px 8px;font-weight:bold;color:#475569;">UPI Ref / UTR (Optional)</td>
            <td style="padding:10px 8px;color:#059669;font-weight:bold;font-family:monospace;">${safe.utrNumber}</td>
          </tr>`
    : '';

  return `
    <div style="font-family:Arial,Helvetica,sans-serif;max-width:650px;margin:0 auto;border:1px solid #d9e2ec;border-radius:14px;overflow:hidden;background:#ffffff;">
      <div style="background:#0C4957;padding:24px 32px;text-align:center;">
        <h1 style="color:#FFC72C;margin:0;font-size:21px;">Donation Payment Completed &amp; Donor Record</h1>
        <p style="color:#E2E8F0;margin:6px 0 0;font-size:13px;">Kshamtalaya Foundation &mdash; Official 80G &amp; UPI QR Donation Record</p>
      </div>
      <div style="padding:26px 32px;">
        <div style="margin-bottom:20px;padding:12px 16px;background:#ECFDF5;border:1px solid #A7F3D0;border-radius:8px;color:#065F46;font-size:14px;">
          <strong>Payment Status:</strong> Donor completed payment via the official ICICI Bank UPI QR (${MERCHANT_MOBILE}) and submitted their verified donor details.
        </div>
        <table style="width:100%;border-collapse:collapse;font-size:14px;">
          <tr style="border-bottom:1px solid #edf2f7;">
            <td style="padding:10px 8px;font-weight:bold;color:#475569;width:38%;">Donation Reference</td>
            <td style="padding:10px 8px;color:#0C4957;font-weight:bold;font-family:monospace;">${safe.donationRef}</td>
          </tr>${optionalUtrRow}
          <tr style="border-bottom:1px solid #edf2f7;background:#f8fafc;">
            <td style="padding:10px 8px;font-weight:bold;color:#475569;">Donation Amount</td>
            <td style="padding:10px 8px;font-size:18px;font-weight:bold;color:#0F172A;">₹${record.amount.toLocaleString('en-IN')}</td>
          </tr>
          <tr style="border-bottom:1px solid #edf2f7;">
            <td style="padding:10px 8px;font-weight:bold;color:#475569;">Donor Full Name</td>
            <td style="padding:10px 8px;font-weight:bold;color:#0F172A;">${safe.fullName}</td>
          </tr>
          <tr style="border-bottom:1px solid #edf2f7;background:#f8fafc;">
            <td style="padding:10px 8px;font-weight:bold;color:#475569;">PAN Number (80G)</td>
            <td style="padding:10px 8px;font-family:monospace;letter-spacing:1px;font-weight:bold;color:#0F172A;">${safe.pan}</td>
          </tr>
          <tr style="border-bottom:1px solid #edf2f7;">
            <td style="padding:10px 8px;font-weight:bold;color:#475569;">Mobile Number</td>
            <td style="padding:10px 8px;">+91 ${safe.mobile}</td>
          </tr>
          <tr style="border-bottom:1px solid #edf2f7;background:#f8fafc;">
            <td style="padding:10px 8px;font-weight:bold;color:#475569;">Email Address</td>
            <td style="padding:10px 8px;"><a href="mailto:${safe.email}" style="color:#08B9DB;">${safe.email}</a></td>
          </tr>
          <tr style="border-bottom:1px solid #edf2f7;">
            <td style="padding:10px 8px;font-weight:bold;color:#475569;">City &amp; Address</td>
            <td style="padding:10px 8px;"><strong>${safe.city}</strong>, ${safe.state} &mdash; ${safe.pinCode}<br>${safe.address1}${safe.address2 ? '<br>' + safe.address2 : ''}</td>
          </tr>
          <tr style="border-bottom:1px solid #edf2f7;background:#f8fafc;">
            <td style="padding:10px 8px;font-weight:bold;color:#475569;">WhatsApp/SMS Opt-In</td>
            <td style="padding:10px 8px;">${record.whatsappOptIn ? 'Yes, opted in' : 'No'}</td>
          </tr>
          <tr style="border-bottom:1px solid #edf2f7;">
            <td style="padding:10px 8px;font-weight:bold;color:#475569;">Form Registered At</td>
            <td style="padding:10px 8px;">${safe.submittedAt}</td>
          </tr>
          <tr>
            <td style="padding:10px 8px;font-weight:bold;color:#475569;">Payment Confirmed At</td>
            <td style="padding:10px 8px;font-weight:bold;">${safe.confirmedAt}</td>
          </tr>
        </table>
        <div style="margin-top:20px;padding:14px 16px;background:#FFFBEB;border-left:4px solid #F59E0B;border-radius:6px;font-size:13px;color:#78350F;">
          <strong>Reconciliation Note:</strong> Please verify credit of <strong>₹${record.amount.toLocaleString('en-IN')}</strong> received around <strong>${safe.confirmedAt}</strong> in the ICICI Bank eazypay / UPI statement before issuing the 80G Tax Exemption Certificate to <a href="mailto:${safe.email}">${safe.email}</a>.
        </div>
      </div>
      <div style="background:#f8fafc;padding:16px 32px;text-align:center;font-size:12px;color:#64748B;border-top:1px solid #edf2f7;">
        Kshamtalaya Foundation &mdash; Abode of Potential (${safe.adminEmail})<br>
        AES-256-GCM Session Verified Notification
      </div>
    </div>
  `;
}

async function sendNotification(record) {
  const adminEmail = stripHeaderBreaks(process.env.DONATION_ADMIN_EMAIL || OFFICIAL_ADMIN_EMAIL);
  const replyTo = stripHeaderBreaks(record.email);
  const subject = stripHeaderBreaks(`Donation Payment Received — ₹${record.amount.toLocaleString('en-IN')} [${record.donationRef}]`);
  const html = buildNotificationHtml({ ...record, recipientEmail: adminEmail });

  // Provider 1: Resend HTTPS API (recommended if configured)
  const resendKey = process.env.RESEND_API_KEY;
  if (resendKey) {
    const fromAddr = stripHeaderBreaks(process.env.SMTP_FROM || process.env.RESEND_FROM || `Kshamtalaya Foundation <${adminEmail}>`);
    const resp = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${resendKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: fromAddr,
        to: [adminEmail],
        reply_to: replyTo,
        subject,
        html,
      }),
    });

    if (!resp.ok) {
      const errBody = await resp.text().catch(() => '');
      throw new Error(`Email service returned ${resp.status}: ${errBody.slice(0, 120)}`);
    }

    return { sent: true, provider: 'resend', recipient: adminEmail };
  }

  // Provider 2: SMTP via Nodemailer
  const user = trimClean(process.env.SMTP_USER);
  const pass = process.env.SMTP_PASS;
  const host = trimClean(process.env.SMTP_HOST) || (user && pass ? 'smtp.gmail.com' : '');
  const port = Number(process.env.SMTP_PORT) || 587;
  const from = stripHeaderBreaks(trimClean(process.env.SMTP_FROM) || user || OFFICIAL_ADMIN_EMAIL);

  if (!host || !user || !pass) {
    if (process.env.NODE_ENV === 'production' && process.env.VERCEL) {
      throw new Error('Mail credentials (SMTP_PASS or RESEND_API_KEY) are not configured on the server.');
    }
    console.log(`[Dev Simulation] Confirmed payment notification queued for ${adminEmail} (${record.donationRef})`);
    return { simulated: true, recipient: adminEmail };
  }

  const transporter = nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    requireTLS: port === 587,
    connectionTimeout: 10000,
    greetingTimeout: 10000,
    socketTimeout: 15000,
    auth: { user, pass },
  });

  await transporter.sendMail({
    from: `"Kshamtalaya Foundation" <${from}>`,
    to: adminEmail,
    replyTo,
    subject,
    html,
  });

  return { sent: true, provider: 'smtp', recipient: adminEmail };
}

/* -- Main Request Handler -- */

export default async function handler(req, res) {
  setSecurityHeaders(res);

  if (!applyCors(req, res)) {
    return sendJson(res, 403, { success: false, error: 'Request origin is not authorized.' });
  }

  if (req.method === 'OPTIONS') {
    res.statusCode = 204;
    return res.end();
  }

  if (req.method !== 'POST') {
    return sendJson(res, 405, { success: false, error: 'Method not allowed.' });
  }

  const contentType = String(req.headers['content-type'] || '');
  if (!contentType.includes('application/json')) {
    return sendJson(res, 415, { success: false, error: 'Content-Type must be application/json.' });
  }

  const body = req.body;
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return sendJson(res, 400, { success: false, error: 'Invalid request body.' });
  }

  // Payload size safeguard
  const serializedSize = Buffer.byteLength(JSON.stringify(body), 'utf8');
  if (serializedSize > 16384) {
    return sendJson(res, 413, { success: false, error: 'Request payload is too large.' });
  }

  const clientIp = getClientIp(req);
  const action = body.action === 'confirm' ? 'confirm' : 'prepare';

  try {
    if (action === 'prepare') {
      if (isRateLimited(prepareLog, clientIp, RATE_LIMIT_PREPARE_MAX)) {
        res.setHeader('Retry-After', String(RATE_LIMIT_WINDOW_MS / 1000));
        return sendJson(res, 429, { success: false, error: 'Too many verification attempts. Please wait a few minutes.' });
      }

      const { errors, data } = validateDonor(body);
      if (errors.length > 0) {
        return sendJson(res, 400, { success: false, errors });
      }

      const now = new Date();
      const dateStr = now.toISOString().slice(0, 10).replace(/-/g, '');
      const shortId = randomUUID().slice(0, 8).toUpperCase();
      const donationRef = `KF-${dateStr}-${shortId}`;
      const jti = randomUUID();

      const sessionData = {
        jti,
        donationRef,
        ...data,
        submittedAt: now.toISOString(),
        iat: now.getTime(),
        exp: now.getTime() + TOKEN_TTL_MS,
      };

      const sealedToken = sealPayload(sessionData);

      // Email is intentionally NOT sent yet — per requirement, details are emailed AFTER payment completion.
      return sendJson(res, 200, {
        success: true,
        stage: 'qr_unlocked',
        donationRef,
        sealedToken,
        maskedPan: maskPAN(data.pan),
        qr: {
          imagePath: QR_IMAGE_PATH,
          sha256: QR_PINNED_SHA256,
          merchantName: MERCHANT_NAME,
          mobile: MERCHANT_MOBILE,
        },
        message: 'Donor details verified. Please scan the official QR to complete your contribution.',
      });
    }

    // ── ACTION: CONFIRM PAYMENT (Send Email to mail_us@kshamtalaya.org) ──
    if (isRateLimited(confirmLog, clientIp, RATE_LIMIT_CONFIRM_MAX)) {
      res.setHeader('Retry-After', String(RATE_LIMIT_WINDOW_MS / 1000));
      return sendJson(res, 429, { success: false, error: 'Too many confirmation requests. Please try again shortly.' });
    }

    let donorSession;
    try {
      donorSession = unsealPayload(body.sealedToken);
    } catch (tokenErr) {
      return sendJson(res, 403, {
        success: false,
        error: tokenErr.message || 'Session verification failed. Please re-enter your donor details.',
      });
    }

    if (isJtiConsumed(donorSession.jti, donorSession.donationRef)) {
      return sendJson(res, 409, {
        success: false,
        error: `Confirmation for reference ${donorSession.donationRef} has already been submitted.`,
      });
    }

    const adminEmail = stripHeaderBreaks(process.env.DONATION_ADMIN_EMAIL || OFFICIAL_ADMIN_EMAIL);
    const optionalUtr = trimClean(body.utrNumber || '').toUpperCase().replace(/[^A-Z0-9_-]/g, '').slice(0, 35);

    const record = {
      donationRef: donorSession.donationRef,
      recipientEmail: adminEmail,
      amount: donorSession.amount,
      fullName: donorSession.fullName,
      pan: donorSession.pan,
      mobile: donorSession.mobile,
      email: donorSession.email,
      address1: donorSession.address1,
      address2: donorSession.address2,
      city: donorSession.city,
      state: donorSession.state,
      pinCode: donorSession.pinCode,
      whatsappOptIn: donorSession.whatsappOptIn,
      utrNumber: optionalUtr || null,
      paymentStatus: 'Payment Completed by Donor (Match in Bank Statement)',
      submittedAt: donorSession.submittedAt,
      confirmedAt: new Date().toISOString(),
      emailSent: false,
    };

    try {
      await sendNotification(record);
      record.emailSent = true;
      markJtiConsumed(donorSession.jti, donorSession.exp);
      saveConfirmedRecord(record);
    } catch (emailErr) {
      console.error('Donation confirmation email failed:', emailErr.message);
      return sendJson(res, 503, {
        success: false,
        error: `We could not deliver the payment notification to ${adminEmail} right now. Please retry below or email your Reference (${record.donationRef}) to ${adminEmail}.`,
        donationRef: record.donationRef,
        retryable: true,
      });
    }

    return sendJson(res, 200, {
      success: true,
      stage: 'payment_confirmed',
      donationRef: record.donationRef,
      maskedPan: maskPAN(record.pan),
      recipientEmail: adminEmail,
      message: `Thank you! Your payment confirmation and donor details have been securely sent to ${adminEmail}.`,
    });
  } catch (err) {
    console.error('Donation handler unexpected error:', err.message);
    return sendJson(res, 500, {
      success: false,
      error: 'An unexpected security or server error occurred. Please try again.',
    });
  }
}
