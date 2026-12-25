import http from 'node:http';
import { appendFile, mkdir, readFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import nodemailer from 'nodemailer';

const __dirname = dirname(fileURLToPath(import.meta.url));

// Load local .env file without extra dependencies
async function loadEnv() {
  const envPath = join(__dirname, '.env');
  if (!existsSync(envPath)) return;
  const raw = await readFile(envPath, 'utf8');
  for (const line of raw.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const eq = trimmed.indexOf('=');
    if (eq === -1) continue;
    const key = trimmed.slice(0, eq).trim();
    let val = trimmed.slice(eq + 1).trim();
    if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
      val = val.slice(1, -1);
    }
    if (!(key in process.env)) process.env[key] = val;
  }
}

await loadEnv();

const PORT = Number(process.env.PORT || 8787);
const HOST = process.env.HOST || '127.0.0.1';
const ALLOWED_ORIGINS = (process.env.ALLOWED_ORIGINS || 'https://zytic.devsohail.tech,http://localhost:5198,http://localhost:4173')
  .split(',')
  .map(s => s.trim())
  .filter(Boolean);

const DATA_DIR = join(__dirname, 'data');
const INQUIRIES_LOG = join(DATA_DIR, 'inquiries.jsonl');
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// Simple in-memory sliding-window rate limiter (8 submissions / 15 min per IP)
const rateMap = new Map();
const WINDOW_MS = 15 * 60 * 1000;
const MAX_REQ = 8;

function checkRateLimit(ip) {
  const now = Date.now();
  const hits = (rateMap.get(ip) || []).filter(t => now - t < WINDOW_MS);
  if (hits.length >= MAX_REQ) return false;
  hits.push(now);
  rateMap.set(ip, hits);
  return true;
}

function getProvider() {
  if (process.env.RESEND_API_KEY) return 'resend';
  if (process.env.SMTP_USER && process.env.SMTP_PASS) return 'smtp';
  return 'unconfigured';
}

function escapeHtml(str = '') {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function buildEmailContent(data) {
  const servicesList = data.services.join(', ');
  const subject = `New Zytic Inquiry — ${data.name} (${servicesList})`;
  const text = [
    'New project inquiry from zytic.devsohail.tech',
    '===========================================',
    `Name: ${data.name}`,
    `Work email: ${data.email}`,
    `Agency: ${data.agency || 'Not provided'}`,
    `Services: ${servicesList}`,
    `Budget range: ${data.budget || 'Still deciding'}`,
    `Project stage: ${data.stage || 'Not provided'}`,
    '',
    'Project goals:',
    data.notes,
    '',
    `Received at: ${data.receivedAt}`,
  ].join('\n');

  const html = `
  <div style="font-family:Inter,Arial,sans-serif;background:#faf4e8;padding:28px;color:#241915;">
    <div style="max-width:600px;margin:0 auto;background:#fffefa;border-radius:18px;border:1px solid #e6ddd0;overflow:hidden;">
      <div style="background:#241915;padding:22px 28px;color:#fffefa;">
        <div style="font-size:12px;letter-spacing:0.08em;text-transform:uppercase;color:#f09f74;font-weight:700;">New Project Inquiry</div>
        <h1 style="margin:6px 0 0;font-size:22px;line-height:1.2;">${escapeHtml(data.name)}</h1>
      </div>
      <div style="padding:24px 28px;font-size:15px;line-height:1.6;">
        <table style="width:100%;border-collapse:collapse;margin-bottom:18px;">
          <tr><td style="padding:6px 0;color:#736962;width:130px;">Work email</td><td style="padding:6px 0;font-weight:600;"><a href="mailto:${escapeHtml(data.email)}" style="color:#c45828;">${escapeHtml(data.email)}</a></td></tr>
          <tr><td style="padding:6px 0;color:#736962;">Agency</td><td style="padding:6px 0;font-weight:600;">${escapeHtml(data.agency || 'Not provided')}</td></tr>
          <tr><td style="padding:6px 0;color:#736962;">Services</td><td style="padding:6px 0;font-weight:600;">${escapeHtml(servicesList)}</td></tr>
          <tr><td style="padding:6px 0;color:#736962;">Budget</td><td style="padding:6px 0;font-weight:600;">${escapeHtml(data.budget || 'Still deciding')}</td></tr>
          <tr><td style="padding:6px 0;color:#736962;">Stage</td><td style="padding:6px 0;font-weight:600;">${escapeHtml(data.stage || 'Not provided')}</td></tr>
        </table>
        <div style="padding:16px 18px;border-radius:12px;background:#f8ecd3;border:1px solid #ead8b8;">
          <div style="font-size:12px;text-transform:uppercase;letter-spacing:0.05em;color:#8f3b16;font-weight:700;margin-bottom:6px;">Project goals</div>
          <div style="white-space:pre-wrap;color:#241915;">${escapeHtml(data.notes)}</div>
        </div>
        <p style="margin:20px 0 0;font-size:12px;color:#877c75;">Hit reply to respond directly to ${escapeHtml(data.email)} · ${escapeHtml(data.receivedAt)}</p>
      </div>
    </div>
  </div>`;

  return { subject, text, html };
}

async function sendEmail(data) {
  const provider = getProvider();
  const to = process.env.CONTACT_TO_EMAIL;
  if (!to || provider === 'unconfigured') {
    const err = new Error('Email delivery is not configured yet on the server.');
    err.code = 'EMAIL_NOT_CONFIGURED';
    throw err;
  }

  const from = process.env.CONTACT_FROM_EMAIL || (provider === 'smtp' ? process.env.SMTP_USER : 'Zytic Studio <noreply@devsohail.tech>');
  const { subject, text, html } = buildEmailContent(data);

  if (provider === 'resend') {
    const resp = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: data.email,
        subject,
        text,
        html,
      }),
    });
    if (!resp.ok) {
      const detail = await resp.text();
      throw new Error(`Resend API error (${resp.status}): ${detail}`);
    }
    return { provider: 'resend' };
  }

  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST || 'smtp.gmail.com',
    port: Number(process.env.SMTP_PORT || 465),
    secure: process.env.SMTP_SECURE !== 'false',
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });

  await transporter.sendMail({
    from,
    to,
    replyTo: data.email,
    subject,
    text,
    html,
  });
  return { provider: 'smtp' };
}

function sendJson(res, status, payload, origin) {
  const headers = {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
  };
  if (origin && ALLOWED_ORIGINS.includes(origin)) {
    headers['Access-Control-Allow-Origin'] = origin;
    headers['Vary'] = 'Origin';
  }
  res.writeHead(status, headers);
  res.end(JSON.stringify(payload));
}

function readBody(req, maxBytes = 16384) {
  return new Promise((resolve, reject) => {
    let size = 0;
    const chunks = [];
    req.on('data', chunk => {
      size += chunk.length;
      if (size > maxBytes) {
        req.destroy();
        reject(Object.assign(new Error('Payload too large'), { status: 413 }));
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => resolve(Buffer.concat(chunks).toString('utf8')));
    req.on('error', reject);
  });
}

const server = http.createServer(async (req, res) => {
  const origin = req.headers.origin;
  const url = new URL(req.url || '/', `http://${HOST}:${PORT}`);

  if (req.method === 'OPTIONS') {
    const headers = {
      'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
      'Access-Control-Max-Age': '86400',
    };
    if (origin && ALLOWED_ORIGINS.includes(origin)) {
      headers['Access-Control-Allow-Origin'] = origin;
      headers['Vary'] = 'Origin';
    }
    res.writeHead(204, headers);
    res.end();
    return;
  }

  if (req.method === 'GET' && url.pathname === '/api/health') {
    return sendJson(res, 200, {
      ok: true,
      service: 'zytic-api',
      provider: getProvider(),
      toConfigured: Boolean(process.env.CONTACT_TO_EMAIL),
    }, origin);
  }

  if (req.method === 'POST' && url.pathname === '/api/contact') {
    const ip = String(req.headers['cf-connecting-ip'] || req.headers['x-forwarded-for'] || req.socket.remoteAddress || 'unknown').split(',')[0].trim();
    if (!checkRateLimit(ip)) {
      return sendJson(res, 429, { ok: false, error: 'Too many submissions. Please wait a few minutes and try again.' }, origin);
    }

    let body;
    try {
      const raw = await readBody(req);
      body = JSON.parse(raw || '{}');
    } catch (err) {
      return sendJson(res, err.status || 400, { ok: false, error: 'Invalid request body.' }, origin);
    }

    // Silent honeypot for bots
    if (body.website) {
      return sendJson(res, 200, { ok: true }, origin);
    }

    const name = String(body.name || '').trim().slice(0, 100);
    const email = String(body.email || '').trim().slice(0, 150);
    const agency = String(body.agency || '').trim().slice(0, 100);
    const budget = String(body.budget || '').trim().slice(0, 60);
    const stage = String(body.stage || '').trim().slice(0, 40);
    const notes = String(body.notes || '').trim().slice(0, 1500);
    const services = Array.isArray(body.services)
      ? body.services.map(s => String(s).trim().slice(0, 80)).filter(Boolean).slice(0, 8)
      : [];

    if (!services.length) return sendJson(res, 400, { ok: false, field: 'services', error: 'Please select at least one service.' }, origin);
    if (name.length < 2) return sendJson(res, 400, { ok: false, field: 'name', error: 'Please enter your name.' }, origin);
    if (!EMAIL_RE.test(email)) return sendJson(res, 400, { ok: false, field: 'email', error: 'Please enter a valid work email address.' }, origin);
    if (notes.length < 10) return sendJson(res, 400, { ok: false, field: 'notes', error: 'Please share a brief note about your project goals (at least 10 characters).' }, origin);

    const record = {
      receivedAt: new Date().toISOString(),
      name,
      email,
      agency,
      services,
      budget,
      stage,
      notes,
      ip,
    };

    try {
      await mkdir(DATA_DIR, { recursive: true });
      await appendFile(INQUIRIES_LOG, JSON.stringify(record) + '\n', 'utf8');
    } catch (logErr) {
      console.error('Failed to persist inquiry backup:', logErr);
    }

    try {
      const result = await sendEmail(record);
      return sendJson(res, 200, { ok: true, provider: result.provider }, origin);
    } catch (err) {
      console.error('Email delivery failed:', err.message);
      if (err.code === 'EMAIL_NOT_CONFIGURED') {
        return sendJson(res, 503, {
          ok: false,
          saved: true,
          code: 'EMAIL_NOT_CONFIGURED',
          error: 'Inquiry saved on server, but email delivery credentials are not configured yet.',
        }, origin);
      }
      return sendJson(res, 502, {
        ok: false,
        saved: true,
        code: 'EMAIL_SEND_FAILED',
        error: 'We saved your inquiry, but email delivery hit a temporary error. You can also send via your email app below.',
      }, origin);
    }
  }

  return sendJson(res, 404, { ok: false, error: 'Not found' }, origin);
});

server.listen(PORT, HOST, () => {
  console.log(`zytic-api listening on http://${HOST}:${PORT} (provider=${getProvider()}, to=${process.env.CONTACT_TO_EMAIL ? 'set' : 'unset'})`);
});
