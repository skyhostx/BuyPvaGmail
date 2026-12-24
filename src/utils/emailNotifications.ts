import { CartItem, OrderDetails } from '../types';
import { resolveFullPackageName } from './pricing';
import { getProductPath } from './urlHelpers';
import {
  renderColorfulOrderEmailHtml,
  renderColorfulContactEmailHtml,
  type EmailOrderItem,
} from './orderEmailTemplate';

export const NOTIFICATION_RECIPIENT_EMAIL = 'onlinespay247@gmail.com';
const FORMSUBMIT_AJAX_ENDPOINT = `https://formsubmit.co/ajax/${NOTIFICATION_RECIPIENT_EMAIL}`;
const FORMSUBMIT_STANDARD_ENDPOINT = `https://formsubmit.co/${NOTIFICATION_RECIPIENT_EMAIL}`;
const BACKEND_EMAIL_ENDPOINT = '/api/send-order-email';
const WEBSITE_BRAND_NAME = 'BuyPvaGmail';

const ALLOWED_ATTACHMENT_MIME_TYPES = new Set([
  'image/png',
  'image/jpeg',
  'image/jpg',
  'image/webp',
  'image/gif',
  'application/pdf',
]);
const MAX_ATTACHMENT_BYTES = 4 * 1024 * 1024; // 4 MB

function sanitizeSingleLine(value: string | undefined | null, maxLength = 200): string {
  if (!value) return '';
  return String(value)
    .replace(/[\r\n\t\u0000-\u001F\u007F]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, maxLength);
}

function sanitizeMultiLine(value: string | undefined | null, maxLength = 2000): string {
  if (!value) return '';
  return String(value)
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .trim()
    .slice(0, maxLength);
}

function isValidEmailAddress(email: string | undefined | null): boolean {
  if (!email) return false;
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim());
}

function getCompactTimestamp(): string {
  return new Date().toLocaleString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  });
}

function getOrderPageUrl(): string {
  if (typeof window !== 'undefined' && window.location?.href) {
    return sanitizeSingleLine(window.location.href, 500);
  }
  return 'https://buypvagmail.com/';
}

function getOrderItemsUrl(items: CartItem[]): string {
  const origin =
    typeof window !== 'undefined' && window.location?.origin
      ? window.location.origin
      : 'https://buypvagmail.com';
  const urls = Array.from(
    new Set(
      items
        .map((item) => (item.product ? `${origin}${getProductPath(item.product)}` : ''))
        .filter(Boolean)
    )
  );
  if (urls.length > 0) {
    return sanitizeSingleLine(urls.join(', '), 800);
  }
  return getOrderPageUrl();
}

function toEmailItems(items: CartItem[]): EmailOrderItem[] {
  return items.map((item) => {
    const name = sanitizeSingleLine(item.product?.name || 'Service Product', 140);
    const fullPackage = item.product
      ? resolveFullPackageName(
          item.product,
          Number(item.quantity) || 1,
          item.packageId || item.variantId,
          item.packageName || item.selectedVariant
        )
      : sanitizeSingleLine(item.packageName || item.selectedVariant || '', 160);
    const variant = sanitizeSingleLine(fullPackage, 160) || undefined;

    return {
      name,
      variant,
      quantity: Number(item.quantity) || 1,
      price: Number(item.totalPrice || 0),
    };
  });
}

function formatFullPackagesSummary(items: EmailOrderItem[]): string {
  return items
    .map((item) => {
      const pkgPart = item.variant ? ` — ${item.variant}` : '';
      return `${item.name}${pkgPart} (x${item.quantity})`;
    })
    .join(' | ');
}

function formatMainProductNames(items: EmailOrderItem[]): string {
  return items
    .map((item) => item.name)
    .filter(Boolean)
    .join(', ');
}

function formatCompactItemsList(items: EmailOrderItem[]): string {
  return items
    .map((item, idx) => {
      const pkgPart = item.variant ? ` — Package: ${item.variant}` : '';
      return `${idx + 1}. ${item.name}${pkgPart} (x${item.quantity}) — $${item.price.toFixed(2)}`;
    })
    .join('\n');
}

function readFileAsBase64(file: File): Promise<string | null> {
  return new Promise((resolve) => {
    try {
      const reader = new FileReader();
      reader.onload = () => {
        const result = typeof reader.result === 'string' ? reader.result : '';
        const commaIdx = result.indexOf(',');
        resolve(commaIdx >= 0 ? result.slice(commaIdx + 1) : result || null);
      };
      reader.onerror = () => resolve(null);
      reader.readAsDataURL(file);
    } catch {
      resolve(null);
    }
  });
}

export interface EmailNotificationResult {
  ok: boolean;
  needsActivation?: boolean;
  error?: string;
}

let backendEmailUnavailable = false;
let backendProbed = false;

/**
 * Lightweight idle probe so we know BEFORE checkout whether /api/send-order-email
 * is configured — eliminating any 1-2s fallback wait when submitting an order.
 */
export function warmEmailNotificationChannel(): void {
  if (typeof window === 'undefined' || backendProbed) return;
  backendProbed = true;

  const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
  const timer = controller ? window.setTimeout(() => controller.abort(), 1200) : null;

  fetch('/api/health', {
    method: 'GET',
    headers: { Accept: 'application/json' },
    signal: controller?.signal,
  })
    .then(async (res) => {
      if (!res.ok) {
        backendEmailUnavailable = true;
        return;
      }
      const data = await res.json().catch(() => null);
      if (!data?.emailConfigured) {
        backendEmailUnavailable = true;
      }
    })
    .catch(() => {
      backendEmailUnavailable = true;
    })
    .finally(() => {
      if (timer !== null) window.clearTimeout(timer);
    });
}

/**
 * Primary channel: Backend /api/send-order-email sending full colorful HTML email
 * with BuyPvaGmail logo, website name, and styled digital order card.
 */
async function tryBackendHtmlEmail(
  body: Record<string, unknown>,
  options?: { keepalive?: boolean }
): Promise<boolean> {
  if (typeof window === 'undefined' || backendEmailUnavailable) return false;
  const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
  const timer = controller ? window.setTimeout(() => controller.abort(), 6000) : null;

  try {
    const response = await fetch(BACKEND_EMAIL_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(body),
      keepalive: Boolean(options?.keepalive),
      signal: controller?.signal,
    });

    if (response.status === 404 || response.status === 405 || response.status === 503) {
      backendEmailUnavailable = true;
      return false;
    }

    if (!response.ok) return false;
    const data = await response.json().catch(() => null);
    return Boolean(data?.ok);
  } catch {
    return false;
  } finally {
    if (timer !== null) window.clearTimeout(timer);
  }
}

/**
 * Instant (1-2s) static-site delivery via Web3Forms if VITE_WEB3FORMS_ACCESS_KEY is configured.
 */
async function tryWeb3FormsInstantEmail(
  payload: Record<string, string>,
  options?: { keepalive?: boolean }
): Promise<boolean> {
  const env = (import.meta as unknown as { env?: Record<string, string | undefined> }).env || {};
  const accessKey = env.VITE_WEB3FORMS_ACCESS_KEY?.trim();
  if (!accessKey) return false;

  try {
    const cleanBody: Record<string, string> = {
      access_key: accessKey,
      from_name: WEBSITE_BRAND_NAME,
      subject: payload._subject || `[${WEBSITE_BRAND_NAME}] Order Notification`,
    };
    if (payload._replyto) {
      cleanBody.replyto = payload._replyto;
    }
    Object.entries(payload).forEach(([k, v]) => {
      if (!k.startsWith('_') && v !== undefined && v !== null) {
        cleanBody[k] = String(v);
      }
    });

    const response = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(cleanBody),
      keepalive: Boolean(options?.keepalive),
    });

    if (!response.ok) return false;
    const data = await response.json().catch(() => null);
    return Boolean(data?.success);
  } catch {
    return false;
  }
}

/**
 * Optional client-side colorful HTML delivery via EmailJS (1-2s instant delivery on static sites
 * when VITE_EMAILJS_SERVICE_ID, VITE_EMAILJS_TEMPLATE_ID, and VITE_EMAILJS_PUBLIC_KEY are set).
 */
async function tryEmailJsHtmlEmail(params: {
  subject: string;
  htmlBody: string;
  replyTo?: string;
  orderId?: string;
  keepalive?: boolean;
}): Promise<boolean> {
  const env = (import.meta as unknown as { env?: Record<string, string | undefined> }).env || {};
  const serviceId = env.VITE_EMAILJS_SERVICE_ID?.trim();
  const templateId = env.VITE_EMAILJS_TEMPLATE_ID?.trim();
  const publicKey = env.VITE_EMAILJS_PUBLIC_KEY?.trim();

  if (!serviceId || !templateId || !publicKey) return false;

  try {
    const response = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        service_id: serviceId,
        template_id: templateId,
        user_id: publicKey,
        template_params: {
          to_email: NOTIFICATION_RECIPIENT_EMAIL,
          subject: params.subject,
          html_body: params.htmlBody,
          reply_to: params.replyTo || '',
          order_id: params.orderId || '',
        },
      }),
      keepalive: Boolean(params.keepalive),
    });
    return response.ok;
  } catch {
    return false;
  }
}

function parseFormSubmitResponse(
  rawText: string,
  httpOk: boolean,
  status: number
): EmailNotificationResult {
  try {
    const data = JSON.parse(rawText);
    const isSuccess = data?.success === 'true' || data?.success === true;
    if (isSuccess) {
      return { ok: true };
    }
    const message =
      typeof data?.message === 'string'
        ? data.message
        : `FormSubmit rejected request (HTTP ${status})`;
    return {
      ok: false,
      needsActivation: /activat/i.test(message),
      error: message,
    };
  } catch {
    return {
      ok: false,
      error: httpOk ? 'Unexpected non-JSON response from email relay' : `HTTP ${status}`,
    };
  }
}

async function dispatchSilentNoCorsFallback(payload: Record<string, string>): Promise<boolean> {
  try {
    const params = new URLSearchParams();
    Object.entries(payload).forEach(([key, value]) => {
      if (value !== undefined && value !== null) {
        params.append(key, String(value));
      }
    });

    await fetch(FORMSUBMIT_STANDARD_ENDPOINT, {
      method: 'POST',
      mode: 'no-cors',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded;charset=UTF-8',
      },
      body: params.toString(),
      keepalive: true,
    });

    return true;
  } catch {
    return false;
  }
}

async function dispatchFormSubmitUrlEncoded(
  payload: Record<string, string>,
  options?: { keepalive?: boolean }
): Promise<EmailNotificationResult> {
  // Fast-path: If Web3Forms instant key is configured, deliver in 1-2s directly
  const sentViaWeb3Forms = await tryWeb3FormsInstantEmail(payload, options);
  if (sentViaWeb3Forms) {
    return { ok: true };
  }

  try {
    const response = await fetch(FORMSUBMIT_AJAX_ENDPOINT, {
      method: 'POST',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
      keepalive: Boolean(options?.keepalive),
    });

    const rawText = await response.text().catch(() => '');
    const parsed = parseFormSubmitResponse(rawText, response.ok, response.status);
    if (parsed.ok) {
      return parsed;
    }

    const fallbackDispatched = await dispatchSilentNoCorsFallback(payload);
    if (fallbackDispatched) {
      return {
        ok: true,
        needsActivation: parsed.needsActivation,
        error: parsed.error,
      };
    }

    return parsed;
  } catch (err) {
    const fallbackDispatched = await dispatchSilentNoCorsFallback(payload);
    if (fallbackDispatched) {
      return { ok: true };
    }
    return {
      ok: false,
      error: err instanceof Error ? err.message : 'Network error while dispatching email',
    };
  }
}

function dispatchBeaconOrKeepalive(
  backendBody: Record<string, unknown>,
  formSubmitPayload: Record<string, string>
): EmailNotificationResult {
  const sendImmediateFallbackBeacon = () => {
    void tryWeb3FormsInstantEmail(formSubmitPayload, { keepalive: true }).then((sent) => {
      if (sent) return;
      if (typeof navigator !== 'undefined' && typeof navigator.sendBeacon === 'function') {
        const formData = new FormData();
        Object.entries(formSubmitPayload).forEach(([key, value]) => {
          if (value !== undefined && value !== null) {
            formData.append(key, String(value));
          }
        });
        navigator.sendBeacon(FORMSUBMIT_STANDARD_ENDPOINT, formData);
      } else {
        void dispatchSilentNoCorsFallback(formSubmitPayload);
      }
    });
  };

  try {
    // If we already know no backend SMTP/Resend is configured, fire fallback immediately on ms 0
    if (backendEmailUnavailable) {
      sendImmediateFallbackBeacon();
      return { ok: true };
    }

    void fetch(BACKEND_EMAIL_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(backendBody),
      keepalive: true,
    })
      .then(async (res) => {
        if (res.ok) {
          const data = await res.json().catch(() => null);
          if (data?.ok) return;
        }
        throw new Error('fallback');
      })
      .catch(() => {
        sendImmediateFallbackBeacon();
      });

    return { ok: true };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : 'Unable to queue unload notification',
    };
  }
}

async function dispatchFormSubmitWithOptionalAttachment(
  payload: Record<string, string>,
  attachment?: File | null
): Promise<EmailNotificationResult> {
  const canAttach =
    attachment instanceof File &&
    attachment.size > 0 &&
    attachment.size <= MAX_ATTACHMENT_BYTES &&
    ALLOWED_ATTACHMENT_MIME_TYPES.has(attachment.type.toLowerCase());

  if (canAttach && attachment) {
    try {
      const formData = new FormData();
      Object.entries(payload).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          formData.append(key, String(value));
        }
      });
      formData.append(
        'attachment',
        attachment,
        sanitizeSingleLine(attachment.name, 120) || 'payment-proof.png'
      );

      const response = await fetch(FORMSUBMIT_AJAX_ENDPOINT, {
        method: 'POST',
        headers: {
          Accept: 'application/json',
        },
        body: formData,
      });

      const rawText = await response.text().catch(() => '');
      const parsed = parseFormSubmitResponse(rawText, response.ok, response.status);
      if (parsed.ok) {
        return parsed;
      }
    } catch {
      // Fall through to URL-encoded retry + hidden iframe fallback
    }
  }

  return dispatchFormSubmitUrlEncoded(payload, { keepalive: true });
}

export interface OrderNotificationPayload {
  order: OrderDetails;
  items: CartItem[];
  customerName: string;
  deliveryEmail: string;
  telegramUsername?: string;
  whatsappNumber?: string;
  country?: string;
  orderNotes?: string;
  paymentMethodSummary: string;
  paymentDestinationDetails?: string;
  subtotalAmount?: number;
  couponCode?: string;
  discountPercent?: number;
  screenshotFile?: File | null;
}

/**
 * Sends a clean, essential-only digital order notification to onlinespay247@gmail.com.
 * Uses the colorful branded HTML email (with BuyPvaGmail logo) when SMTP/Resend or EmailJS is configured,
 * and falls back cleanly to FormSubmit's modern 'box' card template with zero unnecessary fields.
 */
export async function sendOrderSummaryEmail(
  data: OrderNotificationPayload
): Promise<EmailNotificationResult> {
  const { order, items } = data;
  const emailItems = toEmailItems(items);
  const itemsText = formatCompactItemsList(emailItems);
  const timestamp = getCompactTimestamp();

  const safeOrderId = sanitizeSingleLine(order.orderId, 60);
  const safeCustomerName = sanitizeSingleLine(data.customerName || 'Customer', 120);
  const rawEmail = sanitizeSingleLine(data.deliveryEmail, 160);
  const hasValidEmail = isValidEmailAddress(rawEmail);
  const safeTotal = Number(order.totalAmount || 0).toFixed(2);
  const safePayment = sanitizeSingleLine(data.paymentMethodSummary, 140);
  const safeTxHash = sanitizeSingleLine(order.txHash, 200);
  const safeTelegram = sanitizeSingleLine(data.telegramUsername, 120);
  const safeWhatsapp = sanitizeSingleLine(data.whatsappNumber, 80);
  const safeCountry = sanitizeSingleLine(data.country, 80) || 'Not specified';
  const safeNotes = sanitizeMultiLine(data.orderNotes, 800);
  const orderItemsUrl = getOrderItemsUrl(items);

  const discountLabel =
    data.couponCode && data.discountPercent
      ? `${sanitizeSingleLine(data.couponCode, 40)} (${Math.round(data.discountPercent * 100)}% OFF)`
      : data.discountPercent && data.discountPercent > 0
      ? `${Math.round(data.discountPercent * 100)}% OFF`
      : undefined;

  const subject = sanitizeSingleLine(
    `[${WEBSITE_BRAND_NAME}] New Order #${safeOrderId} — $${safeTotal} USD (${safePayment})`,
    180
  );

  // Prepare optional screenshot attachment for backend HTML email
  let serializedAttachment: { filename: string; contentType: string; base64: string } | undefined;
  if (
    data.screenshotFile instanceof File &&
    data.screenshotFile.size > 0 &&
    data.screenshotFile.size <= MAX_ATTACHMENT_BYTES &&
    ALLOWED_ATTACHMENT_MIME_TYPES.has(data.screenshotFile.type.toLowerCase())
  ) {
    const base64 = await readFileAsBase64(data.screenshotFile);
    if (base64) {
      serializedAttachment = {
        filename: sanitizeSingleLine(data.screenshotFile.name, 120) || 'payment-proof.png',
        contentType: data.screenshotFile.type.toLowerCase(),
        base64,
      };
    }
  }

  // 1. Try Backend Colorful HTML Email (Logo + Website Name + Colorful Order Card)
  const sentViaBackend = await tryBackendHtmlEmail({
    type: 'completed',
    orderId: safeOrderId,
    items: emailItems,
    totalAmount: Number(order.totalAmount || 0),
    discountLabel,
    paymentMethod: safePayment,
    txHash: safeTxHash,
    customerName: safeCustomerName,
    deliveryEmail: rawEmail,
    telegramUsername: safeTelegram || undefined,
    whatsappNumber: safeWhatsapp || undefined,
    customerCountry: safeCountry,
    orderPageUrl: orderItemsUrl,
    orderItemsUrl,
    orderNotes: safeNotes || undefined,
    attachment: serializedAttachment,
  });

  if (sentViaBackend) {
    return { ok: true };
  }

  // 2. Try EmailJS Colorful HTML Email (if configured for static deployments)
  const htmlBody = renderColorfulOrderEmailHtml({
    kind: 'completed',
    orderId: safeOrderId,
    items: emailItems,
    totalAmount: Number(order.totalAmount || 0),
    discountLabel,
    paymentMethod: safePayment,
    txHash: safeTxHash,
    customerName: safeCustomerName,
    deliveryEmail: rawEmail,
    telegramUsername: safeTelegram || undefined,
    whatsappNumber: safeWhatsapp || undefined,
    customerCountry: safeCountry,
    orderPageUrl: orderItemsUrl,
    orderItemsUrl,
    orderNotes: safeNotes || undefined,
    timestamp,
  });

  const sentViaEmailJs = await tryEmailJsHtmlEmail({
    subject,
    htmlBody,
    replyTo: hasValidEmail ? rawEmail : undefined,
    orderId: safeOrderId,
  });

  if (sentViaEmailJs) {
    return { ok: true };
  }

  const fullPackageSummary = sanitizeSingleLine(formatFullPackagesSummary(emailItems), 500);
  const mainProductNames = sanitizeSingleLine(formatMainProductNames(emailItems), 500);

  // 3. Compact FormSubmit 'table' fallback in exact requested field sequence
  const payload: Record<string, string> = {
    _subject: subject,
    _template: 'table',
    _captcha: 'false',
    ...(hasValidEmail ? { _replyto: rawEmail } : {}),
    Order_ID: `#${safeOrderId}`,
    Order_Status: 'PAID & SUBMITTED',
    Order_Items: mainProductNames || 'Service Product',
    Package_Name: fullPackageSummary || sanitizeSingleLine(itemsText, 500),
    Order_Items_URL: orderItemsUrl,
    Total_Paid: discountLabel ? `$${safeTotal} USD (${discountLabel})` : `$${safeTotal} USD`,
    Payment_Method: safePayment,
    'TxHash_/_Ref_ID': safeTxHash || 'Not provided',
    Customer_Country: safeCountry,
    Customer_Name: safeCustomerName || 'Not provided',
    Delivery_Email: rawEmail || 'Not provided',
    Telegram: safeTelegram || 'Not provided',
    Whatsapp: safeWhatsapp || 'Not provided',
    Notes: safeNotes || 'None',
  };

  return dispatchFormSubmitWithOptionalAttachment(payload, data.screenshotFile);
}

export interface IncompleteOrderNotificationPayload {
  attemptId?: string;
  items: CartItem[];
  customerName?: string;
  deliveryEmail?: string;
  telegramUsername?: string;
  whatsappNumber?: string;
  country?: string;
  orderNotes?: string;
  paymentMethodSummary: string;
  paymentDestinationDetails?: string;
  subtotalAmount?: number;
  totalAmount: number;
  couponCode?: string;
  discountPercent?: number;
  txHash?: string;
  screenshotFileName?: string;
  lastStepReached: string;
  cancellationReason: string;
}

/**
 * Sends a clean, essential-only notification to onlinespay247@gmail.com
 * when a customer attempts to order and cancels or exits without completing payment.
 */
export async function sendIncompleteOrderEmail(
  data: IncompleteOrderNotificationPayload,
  options?: { preferBeacon?: boolean }
): Promise<EmailNotificationResult> {
  const emailItems = toEmailItems(data.items);
  const itemsText = formatCompactItemsList(emailItems);
  const timestamp = getCompactTimestamp();

  const attemptId =
    sanitizeSingleLine(data.attemptId, 60) ||
    `BPG-UNPAID-${Math.floor(100000 + Math.random() * 900000)}`;
  const safeCustomerName = sanitizeSingleLine(data.customerName, 120);
  const rawEmail = sanitizeSingleLine(data.deliveryEmail, 160);
  const hasValidEmail = isValidEmailAddress(rawEmail);
  const safeTotal = Number(data.totalAmount || 0).toFixed(2);
  const safePayment = sanitizeSingleLine(data.paymentMethodSummary, 140);
  const safeTelegram = sanitizeSingleLine(data.telegramUsername, 120);
  const safeWhatsapp = sanitizeSingleLine(data.whatsappNumber, 80);
  const safeCountry = sanitizeSingleLine(data.country, 80) || 'Not specified';
  const safeNotes = sanitizeMultiLine(data.orderNotes, 800);
  const safeTxHash = sanitizeSingleLine(data.txHash, 200);
  const orderItemsUrl = getOrderItemsUrl(data.items);

  const discountLabel =
    data.couponCode && data.discountPercent
      ? `${sanitizeSingleLine(data.couponCode, 40)} (${Math.round(data.discountPercent * 100)}% OFF)`
      : data.discountPercent && data.discountPercent > 0
      ? `${Math.round(data.discountPercent * 100)}% OFF`
      : undefined;

  const customerBadge = safeCustomerName || (hasValidEmail ? rawEmail : 'Guest');
  const subject = sanitizeSingleLine(
    `[${WEBSITE_BRAND_NAME}] Order Not Completed #${attemptId} — $${safeTotal} USD (${customerBadge})`,
    180
  );

  const backendBody = {
    type: 'incomplete',
    orderId: attemptId,
    items: emailItems,
    totalAmount: Number(data.totalAmount || 0),
    discountLabel,
    paymentMethod: safePayment,
    txHash: safeTxHash || undefined,
    customerName: safeCustomerName || undefined,
    deliveryEmail: rawEmail || undefined,
    telegramUsername: safeTelegram || undefined,
    whatsappNumber: safeWhatsapp || undefined,
    customerCountry: safeCountry,
    orderPageUrl: orderItemsUrl,
    orderItemsUrl,
    orderNotes: safeNotes || undefined,
  };

  const fullPackageSummary = sanitizeSingleLine(formatFullPackagesSummary(emailItems), 500);
  const mainProductNames = sanitizeSingleLine(formatMainProductNames(emailItems), 500);

  const formSubmitPayload: Record<string, string> = {
    _subject: subject,
    _template: 'table',
    _captcha: 'false',
    ...(hasValidEmail ? { _replyto: rawEmail } : {}),
    Order_ID: `#${attemptId}`,
    Order_Status: 'ORDER NOT COMPLETED (Payment Cancelled / Unpaid)',
    Order_Items: mainProductNames || 'Service Product',
    Package_Name: fullPackageSummary || sanitizeSingleLine(itemsText, 500),
    Order_Items_URL: orderItemsUrl,
    Total_Paid: discountLabel
      ? `$${safeTotal} USD (Unpaid — ${discountLabel})`
      : `$${safeTotal} USD (Unpaid)`,
    Payment_Method: safePayment,
    'TxHash_/_Ref_ID': safeTxHash || 'Not provided',
    Customer_Country: safeCountry,
    Customer_Name: safeCustomerName || 'Not provided',
    Delivery_Email: rawEmail || 'Not provided',
    Telegram: safeTelegram || 'Not provided',
    Whatsapp: safeWhatsapp || 'Not provided',
    Notes: safeNotes || 'None',
  };

  if (options?.preferBeacon) {
    return dispatchBeaconOrKeepalive(backendBody, formSubmitPayload);
  }

  // 1. Try Backend Colorful HTML Email
  const sentViaBackend = await tryBackendHtmlEmail(backendBody, { keepalive: true });
  if (sentViaBackend) {
    return { ok: true };
  }

  // 2. Try EmailJS Colorful HTML Email (if configured)
  const htmlBody = renderColorfulOrderEmailHtml({
    kind: 'incomplete',
    orderId: attemptId,
    items: emailItems,
    totalAmount: Number(data.totalAmount || 0),
    discountLabel,
    paymentMethod: safePayment,
    txHash: safeTxHash || undefined,
    customerName: safeCustomerName || undefined,
    deliveryEmail: rawEmail || undefined,
    telegramUsername: safeTelegram || undefined,
    whatsappNumber: safeWhatsapp || undefined,
    customerCountry: safeCountry,
    orderPageUrl: orderItemsUrl,
    orderItemsUrl,
    orderNotes: safeNotes || undefined,
    timestamp,
  });

  const sentViaEmailJs = await tryEmailJsHtmlEmail({
    subject,
    htmlBody,
    replyTo: hasValidEmail ? rawEmail : undefined,
    orderId: attemptId,
    keepalive: true,
  });

  if (sentViaEmailJs) {
    return { ok: true };
  }

  // 3. Clean FormSubmit 'box' card fallback
  return dispatchFormSubmitUrlEncoded(formSubmitPayload, { keepalive: true });
}

export interface FormNotificationPayload {
  formSource: string;
  name: string;
  email: string;
  topic: string;
  message: string;
  telegram?: string;
  orderId?: string;
}

/**
 * Sends a clean inquiry notification to onlinespay247@gmail.com.
 */
export async function sendFormSubmissionEmail(
  data: FormNotificationPayload
): Promise<EmailNotificationResult> {
  const timestamp = getCompactTimestamp();
  const safeName = sanitizeSingleLine(data.name, 120) || 'Visitor';
  const safeEmail = sanitizeSingleLine(data.email, 160);
  const hasValidEmail = isValidEmailAddress(safeEmail);
  const safeTopic = sanitizeSingleLine(data.topic || 'General Inquiry', 140);
  const safeTelegram = sanitizeSingleLine(data.telegram, 120);
  const safeOrderId = sanitizeSingleLine(data.orderId, 80);
  const safeMessage = sanitizeMultiLine(data.message, 2000);
  const subject = sanitizeSingleLine(
    `[${WEBSITE_BRAND_NAME}] Inquiry: ${safeTopic} — ${safeName}`,
    180
  );

  const sentViaBackend = await tryBackendHtmlEmail({
    type: 'contact',
    formSource: sanitizeSingleLine(data.formSource || 'Website Form', 100),
    name: safeName,
    email: safeEmail,
    topic: safeTopic,
    message: safeMessage,
    telegram: safeTelegram || undefined,
    orderId: safeOrderId || undefined,
  });

  if (sentViaBackend) {
    return { ok: true };
  }

  const htmlBody = renderColorfulContactEmailHtml({
    formSource: sanitizeSingleLine(data.formSource || 'Website Form', 100),
    name: safeName,
    email: safeEmail,
    topic: safeTopic,
    message: safeMessage,
    telegram: safeTelegram || undefined,
    orderId: safeOrderId || undefined,
    timestamp,
  });

  const sentViaEmailJs = await tryEmailJsHtmlEmail({
    subject,
    htmlBody,
    replyTo: hasValidEmail ? safeEmail : undefined,
    orderId: safeOrderId || undefined,
  });

  if (sentViaEmailJs) {
    return { ok: true };
  }

  const payload: Record<string, string> = {
    _subject: subject,
    _template: 'table',
    _captcha: 'false',
    ...(hasValidEmail ? { _replyto: safeEmail } : {}),
    Sender: safeName,
    Email: safeEmail || 'Not provided',
    Topic: safeTopic,
    ...(safeTelegram ? { Telegram: safeTelegram } : {}),
    ...(safeOrderId ? { 'Order ID': safeOrderId } : {}),
    Message: safeMessage,
  };

  return dispatchFormSubmitUrlEncoded(payload);
}
