import express from 'express';
import fs from 'fs';
import nodemailer from 'nodemailer';
import path from 'path';
import zlib from 'zlib';
import { fileURLToPath } from 'url';
import {
  renderColorfulOrderEmailHtml,
  renderColorfulContactEmailHtml,
  type EmailOrderItem,
} from './src/utils/orderEmailTemplate.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const RECIPIENT_EMAIL = (process.env.ORDER_NOTIFICATION_EMAIL || 'onlinespay247@gmail.com').trim();

// Persistent sequential Order ID counter (initialized at 10 so completed orders start at #BPG-11, #BPG-12, #BPG-13...)
const ORDER_COUNTER_BASELINE = 10;
const ORDER_COUNTER_DIR = path.resolve(__dirname, 'data');
const ORDER_COUNTER_FILE = path.join(ORDER_COUNTER_DIR, 'order-counter.json');

function loadInitialOrderCounter(): number {
  try {
    if (!fs.existsSync(ORDER_COUNTER_FILE)) {
      return ORDER_COUNTER_BASELINE;
    }
    const raw = fs.readFileSync(ORDER_COUNTER_FILE, 'utf8');
    const parsed = JSON.parse(raw) as { lastOrderNumber?: unknown };
    const value = Number(parsed?.lastOrderNumber);
    if (Number.isInteger(value) && value >= ORDER_COUNTER_BASELINE) {
      return value;
    }
  } catch {
    // Fallback to baseline if counter file is unreadable or corrupt
  }
  return ORDER_COUNTER_BASELINE;
}

let currentOrderNumber = loadInitialOrderCounter();

function persistOrderCounter(nextNumber: number): void {
  try {
    fs.mkdirSync(ORDER_COUNTER_DIR, { recursive: true });
    const payload = JSON.stringify(
      { lastOrderNumber: nextNumber, updatedAt: new Date().toISOString() },
      null,
      2
    );
    const tmpFile = `${ORDER_COUNTER_FILE}.tmp`;
    fs.writeFileSync(tmpFile, payload, 'utf8');
    try {
      fs.renameSync(tmpFile, ORDER_COUNTER_FILE);
    } catch {
      fs.writeFileSync(ORDER_COUNTER_FILE, payload, 'utf8');
    }
  } catch {
    // Non-fatal: in-memory counter remains monotonic for this process
  }
}

function allocateNextOrderId(): { number: number; orderId: string } {
  currentOrderNumber = Math.max(ORDER_COUNTER_BASELINE, currentOrderNumber) + 1;
  persistOrderCounter(currentOrderNumber);
  return {
    number: currentOrderNumber,
    orderId: `BPG-${currentOrderNumber}`,
  };
}

const ALLOWED_ATTACHMENT_MIMES = new Set([
  'image/png',
  'image/jpeg',
  'image/jpg',
  'image/webp',
  'image/gif',
  'application/pdf',
]);
const MAX_ATTACHMENT_BYTES = 4 * 1024 * 1024;

// Simple in-memory per-IP rate limiter for email notification route
const rateBucket = new Map<string, { count: number; resetAt: number }>();
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const RATE_LIMIT_MAX = 25;

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const entry = rateBucket.get(ip);
  if (!entry || now > entry.resetAt) {
    rateBucket.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return true;
  }
  if (entry.count >= RATE_LIMIT_MAX) {
    return false;
  }
  entry.count += 1;
  return true;
}

function cleanLine(value: unknown, maxLength = 200): string {
  if (typeof value !== 'string' && typeof value !== 'number') return '';
  return String(value)
    .replace(/[\r\n\t\u0000-\u001F\u007F]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, maxLength);
}

function cleanText(value: unknown, maxLength = 2000): string {
  if (typeof value !== 'string' && typeof value !== 'number') return '';
  return String(value)
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .trim()
    .slice(0, maxLength);
}

function isValidEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value);
}

function parseOrderItems(raw: unknown): EmailOrderItem[] {
  if (!Array.isArray(raw)) return [];
  return raw.slice(0, 50).map((entry) => {
    const obj = (entry && typeof entry === 'object' ? entry : {}) as Record<string, unknown>;
    return {
      name: cleanLine(obj.name, 140) || 'Service Product',
      variant: cleanLine(obj.variant, 120) || undefined,
      quantity: Math.max(1, Math.min(100000, Math.round(Number(obj.quantity) || 1))),
      price: Math.max(0, Number(obj.price) || 0),
    };
  });
}

interface ParsedAttachment {
  filename: string;
  contentType: string;
  content: Buffer;
}

function parseAttachment(raw: unknown): ParsedAttachment | null {
  if (!raw || typeof raw !== 'object') return null;
  const obj = raw as Record<string, unknown>;
  const contentType = cleanLine(obj.contentType, 80).toLowerCase();
  const base64 = typeof obj.base64 === 'string' ? obj.base64.trim() : '';
  const filename = cleanLine(obj.filename, 120).replace(/[^a-zA-Z0-9._-]/g, '_') || 'payment-proof.png';

  if (!ALLOWED_ATTACHMENT_MIMES.has(contentType) || !base64) {
    return null;
  }

  const buffer = Buffer.from(base64, 'base64');
  if (buffer.length === 0 || buffer.length > MAX_ATTACHMENT_BYTES) {
    return null;
  }

  return { filename, contentType, content: buffer };
}

async function sendViaResend(params: {
  subject: string;
  html: string;
  text: string;
  replyTo?: string;
  attachment?: ParsedAttachment | null;
}): Promise<{ ok: boolean; error?: string }> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  if (!apiKey) return { ok: false, error: 'Resend not configured' };

  const fromEmail =
    process.env.RESEND_FROM_EMAIL?.trim() || 'BuyPvaGmail Orders <onboarding@resend.dev>';

  const body: Record<string, unknown> = {
    from: fromEmail,
    to: [RECIPIENT_EMAIL],
    subject: params.subject,
    html: params.html,
    text: params.text,
    headers: {
      'X-Priority': '1',
      Importance: 'high',
    },
  };

  if (params.replyTo && isValidEmail(params.replyTo)) {
    body.reply_to = params.replyTo;
  }

  if (params.attachment) {
    body.attachments = [
      {
        filename: params.attachment.filename,
        content: params.attachment.content.toString('base64'),
      },
    ];
  }

  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(body),
  });

  if (!response.ok) {
    const errText = await response.text().catch(() => '');
    return { ok: false, error: `Resend HTTP ${response.status}: ${errText.slice(0, 160)}` };
  }

  return { ok: true };
}

type PooledTransporter = ReturnType<typeof nodemailer.createTransport>;
let cachedSmtpKey = '';
let cachedSmtpTransporter: PooledTransporter | null = null;

function getNormalizedSmtpConfig(): { host: string; port: number; user: string; pass: string } | null {
  const user = process.env.SMTP_USER?.trim() || '';
  const rawPass = process.env.SMTP_PASS?.trim() || '';
  if (!user || !rawPass) return null;

  const host = process.env.SMTP_HOST?.trim() || 'smtp.gmail.com';
  const port = Number(process.env.SMTP_PORT) || 465;
  // Google displays 16-char App Passwords with spaces ("xxxx xxxx xxxx xxxx"); strip spaces for Gmail SMTP
  const pass = host.toLowerCase().includes('gmail') ? rawPass.replace(/\s+/g, '') : rawPass;

  return { host, port, user, pass };
}

function getPooledSmtpTransporter(host: string, port: number, user: string, pass: string): PooledTransporter {
  const key = `${host}:${port}:${user}:${pass.length}`;
  if (cachedSmtpTransporter && cachedSmtpKey === key) {
    return cachedSmtpTransporter;
  }

  if (cachedSmtpTransporter) {
    try {
      cachedSmtpTransporter.close();
    } catch {
      // ignore close errors
    }
  }

  cachedSmtpKey = key;
  cachedSmtpTransporter = nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    pool: true,
    maxConnections: 3,
    maxMessages: 100,
    connectionTimeout: 8000,
    greetingTimeout: 6000,
    socketTimeout: 12000,
    auth: {
      user,
      pass,
    },
  });

  return cachedSmtpTransporter;
}

async function sendViaSmtp(params: {
  subject: string;
  html: string;
  text: string;
  replyTo?: string;
  attachment?: ParsedAttachment | null;
}): Promise<{ ok: boolean; error?: string }> {
  const cfg = getNormalizedSmtpConfig();
  if (!cfg) {
    return { ok: false, error: 'SMTP not configured' };
  }

  const transporter = getPooledSmtpTransporter(cfg.host, cfg.port, cfg.user, cfg.pass);

  try {
    await transporter.sendMail({
      from: `"BuyPvaGmail Orders" <${cfg.user}>`,
      to: RECIPIENT_EMAIL,
      replyTo: params.replyTo && isValidEmail(params.replyTo) ? params.replyTo : undefined,
      subject: params.subject,
      text: params.text,
      html: params.html,
      priority: 'high',
      headers: {
        'X-Priority': '1 (Highest)',
        Importance: 'high',
      },
      attachments: params.attachment
        ? [
            {
              filename: params.attachment.filename,
              content: params.attachment.content,
              contentType: params.attachment.contentType,
            },
          ]
        : undefined,
    });

    return { ok: true };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : 'SMTP send failed',
    };
  }
}

async function sendViaWeb3FormsServer(params: {
  subject: string;
  text: string;
  replyTo?: string;
}): Promise<{ ok: boolean; error?: string }> {
  const accessKey = (process.env.WEB3FORMS_ACCESS_KEY || process.env.VITE_WEB3FORMS_ACCESS_KEY)?.trim();
  if (!accessKey) return { ok: false, error: 'Web3Forms not configured' };

  const body: Record<string, string> = {
    access_key: accessKey,
    from_name: 'BuyPvaGmail Orders',
    subject: params.subject,
    message: params.text,
  };
  if (params.replyTo && isValidEmail(params.replyTo)) {
    body.replyto = params.replyTo;
  }

  const response = await fetch('https://api.web3forms.com/submit', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify(body),
  });

  if (!response.ok) {
    const errText = await response.text().catch(() => '');
    return { ok: false, error: `Web3Forms HTTP ${response.status}: ${errText.slice(0, 140)}` };
  }

  const data = (await response.json().catch(() => null)) as { success?: boolean; message?: string } | null;
  if (!data?.success) {
    return { ok: false, error: data?.message || 'Web3Forms rejected submission' };
  }

  return { ok: true };
}

async function createServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '6mb' }));

  // Pre-warm pooled SMTP connection at startup so the very first order sends in <1s
  const startupSmtp = getNormalizedSmtpConfig();
  if (startupSmtp) {
    const transporter = getPooledSmtpTransporter(
      startupSmtp.host,
      startupSmtp.port,
      startupSmtp.user,
      startupSmtp.pass
    );
    transporter.verify().catch(() => {
      // Non-fatal: will retry on send
    });
  }

  app.get('/api/health', async (req, res) => {
    const smtpCfg = getNormalizedSmtpConfig();
    const hasSmtp = Boolean(smtpCfg);
    const hasResend = Boolean(process.env.RESEND_API_KEY?.trim());
    const hasWeb3Forms = Boolean(
      (process.env.WEB3FORMS_ACCESS_KEY || process.env.VITE_WEB3FORMS_ACCESS_KEY)?.trim()
    );
    res.setHeader('Cache-Control', 'no-store');

    const payload: Record<string, unknown> = {
      ok: true,
      emailConfigured: hasSmtp || hasResend || hasWeb3Forms,
      providers: {
        smtp: hasSmtp,
        resend: hasResend,
        web3forms: hasWeb3Forms,
      },
    };

    // Allow localhost-only SMTP handshake verification (?verify=1) without exposing secrets
    const remoteIp = req.socket.remoteAddress || '';
    const isLocal = remoteIp === '127.0.0.1' || remoteIp === '::1' || remoteIp === '::ffff:127.0.0.1';
    if (isLocal && req.query.verify === '1' && smtpCfg) {
      try {
        const transporter = getPooledSmtpTransporter(smtpCfg.host, smtpCfg.port, smtpCfg.user, smtpCfg.pass);
        await transporter.verify();
        payload.smtpVerified = true;
      } catch (err) {
        payload.smtpVerified = false;
        payload.smtpError = err instanceof Error ? err.message : 'SMTP verify failed';
      }
    }

    res.json(payload);
  });

  app.post('/api/orders/next-id', (req, res) => {
    const ip = req.ip || req.socket.remoteAddress || 'unknown';
    if (!checkRateLimit(ip)) {
      res.status(429).json({ ok: false, error: 'Too many requests' });
      return;
    }
    res.setHeader('Cache-Control', 'no-store');
    const allocated = allocateNextOrderId();
    res.json({
      ok: true,
      number: allocated.number,
      orderId: allocated.orderId,
    });
  });

  app.post('/api/indexnow', async (req, res) => {
    const ip = req.ip || req.socket.remoteAddress || 'unknown';
    if (!checkRateLimit(ip)) {
      res.status(429).json({ ok: false, error: 'Too many requests' });
      return;
    }

    try {
      const rawList = Array.isArray(req.body?.urlList) ? req.body.urlList : [];
      const validUrls = rawList
        .filter((u: unknown): u is string => typeof u === 'string' && u.startsWith('https://buypvagmail.com/'))
        .slice(0, 100);

      if (validUrls.length === 0) {
        res.status(400).json({ ok: false, error: 'At least one valid https://buypvagmail.com/ URL is required' });
        return;
      }

      const key = 'c4b8e21a97df43fba8e1467026723709';
      const upstream = await fetch('https://api.indexnow.org/indexnow', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json; charset=utf-8' },
        body: JSON.stringify({
          host: 'buypvagmail.com',
          key,
          keyLocation: `https://buypvagmail.com/${key}.txt`,
          urlList: validUrls,
        }),
      });

      res.json({
        ok: upstream.status >= 200 && upstream.status < 300,
        status: upstream.status,
        submitted: validUrls.length,
      });
    } catch (err) {
      res.status(502).json({
        ok: false,
        error: err instanceof Error ? err.message : 'IndexNow request failed',
      });
    }
  });

  app.post('/api/send-order-email', async (req, res) => {
    const ip = req.ip || req.socket.remoteAddress || 'unknown';
    if (!checkRateLimit(ip)) {
      res.status(429).json({ ok: false, error: 'Too many requests' });
      return;
    }

    const hasSmtp = Boolean(getNormalizedSmtpConfig());
    const hasResend = Boolean(process.env.RESEND_API_KEY?.trim());
    const hasWeb3Forms = Boolean(
      (process.env.WEB3FORMS_ACCESS_KEY || process.env.VITE_WEB3FORMS_ACCESS_KEY)?.trim()
    );

    if (!hasSmtp && !hasResend && !hasWeb3Forms) {
      res.status(503).json({
        ok: false,
        notConfigured: true,
        error: 'HTML email provider (SMTP_USER/SMTP_PASS, RESEND_API_KEY, or WEB3FORMS_ACCESS_KEY) is not configured',
      });
      return;
    }

    try {
      const payload = (req.body && typeof req.body === 'object' ? req.body : {}) as Record<
        string,
        unknown
      >;
      const type = cleanLine(payload.type, 20);
      const timestamp = new Date().toLocaleString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
        hour: 'numeric',
        minute: '2-digit',
        hour12: true,
      });

      let subject = '';
      let html = '';
      let text = '';
      let replyTo = '';
      let attachment: ParsedAttachment | null = null;

      if (type === 'completed' || type === 'incomplete') {
        const items = parseOrderItems(payload.items);
        if (items.length === 0) {
          res.status(400).json({ ok: false, error: 'Order items are required' });
          return;
        }

        const orderId =
          cleanLine(payload.orderId, 50) ||
          (type === 'completed'
            ? allocateNextOrderId().orderId
            : `BPG-UNPAID-${Math.floor(100000 + Math.random() * 900000)}`);
        const totalAmount = Math.max(0, Number(payload.totalAmount) || 0);
        const paymentMethod = cleanLine(payload.paymentMethod, 120) || 'Crypto';
        const customerName = cleanLine(payload.customerName, 120);
        const deliveryEmail = cleanLine(payload.deliveryEmail, 160);
        const telegramUsername = cleanLine(payload.telegramUsername, 120);
        const whatsappNumber = cleanLine(payload.whatsappNumber, 80);
        const customerCountry = cleanLine(payload.customerCountry, 80);
        const orderItemsUrl = cleanLine(payload.orderItemsUrl || payload.orderPageUrl, 800);
        const orderNotes = cleanText(payload.orderNotes, 1000);
        const txHash = cleanLine(payload.txHash, 200);
        const discountLabel = cleanLine(payload.discountLabel, 80) || undefined;
        attachment = type === 'completed' ? parseAttachment(payload.attachment) : null;

        replyTo = deliveryEmail;
        subject =
          type === 'completed'
            ? `[BuyPvaGmail] New Order #${orderId} — $${totalAmount.toFixed(2)} USD (${paymentMethod})`
            : `[BuyPvaGmail] Order Not Completed #${orderId} — $${totalAmount.toFixed(2)} USD (${customerName || deliveryEmail || 'Guest'})`;

        html = renderColorfulOrderEmailHtml({
          kind: type,
          orderId,
          items,
          totalAmount,
          discountLabel,
          paymentMethod,
          txHash: txHash || undefined,
          customerName: customerName || undefined,
          deliveryEmail: deliveryEmail || undefined,
          telegramUsername: telegramUsername || undefined,
          whatsappNumber: whatsappNumber || undefined,
          customerCountry: customerCountry || undefined,
          orderPageUrl: orderItemsUrl || undefined,
          orderItemsUrl: orderItemsUrl || undefined,
          orderNotes: orderNotes || undefined,
          timestamp,
        });

        const mainProductNamesLine = items
          .map((i) => i.name)
          .filter(Boolean)
          .join(', ');
        const packageSummaryLine = items
          .map((i) => `${i.name}${i.variant ? ` — ${i.variant}` : ''} (x${i.quantity})`)
          .join(' | ');
        const statusLabel =
          type === 'completed'
            ? 'PAID & SUBMITTED'
            : 'ORDER NOT COMPLETED (Payment Cancelled / Unpaid)';

        text = [
          `Order_ID: #${orderId}`,
          `Order_Status: ${statusLabel}`,
          `Order_Items: ${mainProductNamesLine || 'Service Product'}`,
          `Package_Name: ${packageSummaryLine}`,
          `Order_Items_URL: ${orderItemsUrl || 'https://buypvagmail.com/'}`,
          `Total_Paid: $${totalAmount.toFixed(2)} USD${type === 'completed' ? '' : ' (Unpaid)'}${discountLabel ? ` (${discountLabel})` : ''}`,
          `Payment_Method: ${paymentMethod}`,
          `TxHash_/_Ref_ID: ${txHash || 'Not provided'}`,
          `Customer_Country: ${customerCountry || 'Not specified'}`,
          `Customer_Name: ${customerName || 'Not provided'}`,
          `Delivery_Email: ${deliveryEmail || 'Not provided'}`,
          `Telegram: ${telegramUsername || 'Not provided'}`,
          `Whatsapp: ${whatsappNumber || 'Not provided'}`,
          `Notes: ${orderNotes || 'None'}`,
        ].join('\n');
      } else if (type === 'contact') {
        const name = cleanLine(payload.name, 120) || 'Visitor';
        const email = cleanLine(payload.email, 160);
        const topic = cleanLine(payload.topic, 140) || 'General Inquiry';
        const message = cleanText(payload.message, 2500);
        const telegram = cleanLine(payload.telegram, 120);
        const orderId = cleanLine(payload.orderId, 60);

        if (!message) {
          res.status(400).json({ ok: false, error: 'Message is required' });
          return;
        }

        replyTo = email;
        subject = `[BuyPvaGmail] Inquiry: ${topic} — ${name}`;
        html = renderColorfulContactEmailHtml({
          formSource: cleanLine(payload.formSource, 100) || 'Website Form',
          name,
          email,
          topic,
          message,
          telegram: telegram || undefined,
          orderId: orderId || undefined,
          timestamp,
        });
        text = `BuyPvaGmail Inquiry\nFrom: ${name} (${email})\nTopic: ${topic}\n${message}`;
      } else {
        res.status(400).json({ ok: false, error: 'Invalid notification type' });
        return;
      }

      const errors: string[] = [];
      let deliveredProvider: string | null = null;

      // Prefer pooled SMTP first when configured (direct Gmail delivery with full HTML & no domain sandbox limits)
      if (hasSmtp) {
        const smtpRes = await sendViaSmtp({ subject, html, text, replyTo, attachment });
        if (smtpRes.ok) {
          deliveredProvider = 'smtp';
        } else if (smtpRes.error) {
          errors.push(smtpRes.error);
        }
      }

      if (!deliveredProvider && hasResend) {
        const resendRes = await sendViaResend({ subject, html, text, replyTo, attachment });
        if (resendRes.ok) {
          deliveredProvider = 'resend';
        } else if (resendRes.error) {
          errors.push(resendRes.error);
        }
      }

      if (!deliveredProvider && hasWeb3Forms) {
        const w3fRes = await sendViaWeb3FormsServer({ subject, text, replyTo });
        if (w3fRes.ok) {
          deliveredProvider = 'web3forms';
        } else if (w3fRes.error) {
          errors.push(w3fRes.error);
        }
      }

      if (!deliveredProvider) {
        res.status(502).json({ ok: false, error: errors.join(' | ') || 'All email providers failed' });
        return;
      }

      res.json({ ok: true, provider: deliveredProvider });
    } catch (err) {
      res.status(500).json({
        ok: false,
        error: err instanceof Error ? err.message : 'Failed to send HTML email',
      });
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    const assetsDir = path.resolve(distDir, 'assets');

    // In-memory compressed cache for immutable hashed /assets/* JS/CSS/SVG files
    interface CachedAsset {
      contentType: string;
      br?: Buffer;
      gzip?: Buffer;
    }
    const assetCache = new Map<string, CachedAsset>();
    const MAX_CACHED_ASSETS = 80;
    const ASSET_MIME_TYPES: Record<string, string> = {
      '.js': 'application/javascript; charset=utf-8',
      '.mjs': 'application/javascript; charset=utf-8',
      '.css': 'text/css; charset=utf-8',
      '.svg': 'image/svg+xml; charset=utf-8',
      '.json': 'application/json; charset=utf-8',
    };

    app.get('/assets/:filename', async (req, res, next) => {
      const filename = req.params.filename;
      if (!filename || filename.includes('/') || filename.includes('\\') || filename.includes('..')) {
        next();
        return;
      }
      const ext = path.extname(filename).toLowerCase();
      const contentType = ASSET_MIME_TYPES[ext];
      if (!contentType) {
        next();
        return;
      }

      const acceptEncoding = String(req.headers['accept-encoding'] || '');
      const encoding: 'br' | 'gzip' | null = acceptEncoding.includes('br')
        ? 'br'
        : acceptEncoding.includes('gzip')
          ? 'gzip'
          : null;
      if (!encoding) {
        next();
        return;
      }

      const resolvedPath = path.resolve(assetsDir, filename);
      if (!resolvedPath.startsWith(`${assetsDir}${path.sep}`)) {
        next();
        return;
      }

      try {
        let entry = assetCache.get(filename);
        if (!entry) {
          const raw = await fs.promises.readFile(resolvedPath);
          entry = { contentType };
          if (assetCache.size >= MAX_CACHED_ASSETS) {
            const firstKey = assetCache.keys().next().value;
            if (firstKey) assetCache.delete(firstKey);
          }
          assetCache.set(filename, entry);

          if (encoding === 'br') {
            entry.br = zlib.brotliCompressSync(raw, {
              params: { [zlib.constants.BROTLI_PARAM_QUALITY]: 5 },
            });
          } else {
            entry.gzip = zlib.gzipSync(raw, { level: 6 });
          }
        } else if (encoding === 'br' && !entry.br) {
          const raw = await fs.promises.readFile(resolvedPath);
          entry.br = zlib.brotliCompressSync(raw, {
            params: { [zlib.constants.BROTLI_PARAM_QUALITY]: 5 },
          });
        } else if (encoding === 'gzip' && !entry.gzip) {
          const raw = await fs.promises.readFile(resolvedPath);
          entry.gzip = zlib.gzipSync(raw, { level: 6 });
        }

        const payload = encoding === 'br' ? entry.br : entry.gzip;
        if (!payload) {
          next();
          return;
        }

        res.setHeader('Content-Type', entry.contentType);
        res.setHeader('Content-Encoding', encoding);
        res.setHeader('Vary', 'Accept-Encoding');
        res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
        res.setHeader('Content-Length', String(payload.length));
        res.status(200).end(payload);
      } catch {
        next();
      }
    });

    // Built-in Brotli + gzip compression for remaining HTML/JS/CSS/JSON/SVG responses
    app.use((req, res, next) => {
      const acceptEncoding = String(req.headers['accept-encoding'] || '');
      const encoding: 'br' | 'gzip' | null = acceptEncoding.includes('br')
        ? 'br'
        : acceptEncoding.includes('gzip')
          ? 'gzip'
          : null;
      if (!encoding || req.method === 'HEAD') {
        next();
        return;
      }
      const origWrite = res.write.bind(res);
      const origEnd = res.end.bind(res);
      let compressStream: zlib.BrotliCompress | zlib.Gzip | null = null;
      let shouldCompress: boolean | null = null;

      const checkCompressible = () => {
        if (shouldCompress !== null) return shouldCompress;
        const ct = String(res.getHeader('content-type') || '');
        const alreadyEncoded = Boolean(res.getHeader('content-encoding'));
        shouldCompress =
          !alreadyEncoded &&
          /^(text\/|application\/(javascript|json|xml|xhtml\+xml)|image\/svg\+xml)/i.test(ct);
        if (shouldCompress) {
          res.removeHeader('content-length');
          res.setHeader('Content-Encoding', encoding);
          res.setHeader('Vary', 'Accept-Encoding');
          compressStream =
            encoding === 'br'
              ? zlib.createBrotliCompress({
                  params: { [zlib.constants.BROTLI_PARAM_QUALITY]: 4 },
                })
              : zlib.createGzip({ level: 6 });
          compressStream.on('data', (chunk) => origWrite(chunk));
          compressStream.on('end', () => origEnd());
        }
        return shouldCompress;
      };

      res.write = ((chunk: unknown, enc?: BufferEncoding, cb?: (error: Error | null | undefined) => void) => {
        if (checkCompressible() && compressStream) {
          return compressStream.write(chunk as Buffer, enc as BufferEncoding, cb);
        }
        return origWrite(chunk as Buffer, enc as BufferEncoding, cb);
      }) as typeof res.write;

      res.end = ((chunk?: unknown, enc?: BufferEncoding, cb?: () => void) => {
        if (checkCompressible() && compressStream) {
          if (chunk) compressStream.write(chunk as Buffer, enc as BufferEncoding);
          compressStream.end(cb);
          return res;
        }
        return origEnd(chunk as Buffer, enc as BufferEncoding, cb);
      }) as typeof res.end;

      next();
    });

    // Long-term immutable caching for Vite hashed /assets and /images; revalidate HTML
    app.use(
      express.static(distDir, {
        etag: true,
        lastModified: true,
        setHeaders: (res, filePath) => {
          if (filePath.includes(`${path.sep}assets${path.sep}`) || filePath.includes(`${path.sep}images${path.sep}`)) {
            res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
          } else if (filePath.endsWith('.html')) {
            res.setHeader('Cache-Control', 'no-cache');
          } else {
            res.setHeader('Cache-Control', 'public, max-age=86400');
          }
        },
      })
    );

    app.use((req, res, next) => {
      if (req.method !== 'GET' || req.path.startsWith('/api/')) {
        next();
        return;
      }
      // Unknown routes return real HTTP 404 (not soft-404 HTTP 200 index.html) so Google Search Console never flags soft-404s
      const notFoundPath = path.join(distDir, '404.html');
      res.status(404);
      res.setHeader('Cache-Control', 'no-cache');
      res.setHeader('X-Robots-Tag', 'noindex, follow');
      if (fs.existsSync(notFoundPath)) {
        res.sendFile(notFoundPath);
      } else {
        res.sendFile(path.join(distDir, 'index.html'));
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

createServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
