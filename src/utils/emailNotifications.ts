import { CartItem, OrderDetails } from '../types';

export const NOTIFICATION_RECIPIENT_EMAIL = 'onlinespay247@gmail.com';
const FORMSUBMIT_AJAX_ENDPOINT = `https://formsubmit.co/ajax/${NOTIFICATION_RECIPIENT_EMAIL}`;
const WEBSITE_BRAND_NAME = 'BuyPvaGmail';
const WEBSITE_PRIMARY_DOMAIN = 'buypvagmail.com';

const ALLOWED_IMAGE_MIME_TYPES = new Set([
  'image/png',
  'image/jpeg',
  'image/jpg',
  'image/webp',
  'image/gif',
]);
const MAX_ATTACHMENT_BYTES = 4 * 1024 * 1024; // 4 MB

/**
 * Strips CR/LF and control characters for single-line header/subject safety.
 */
function sanitizeSingleLine(value: string | undefined | null, maxLength = 200): string {
  if (!value) return '';
  return String(value)
    .replace(/[\r\n\t\u0000-\u001F\u007F]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, maxLength);
}

/**
 * Normalizes multi-line user text and caps maximum length.
 */
function sanitizeMultiLine(value: string | undefined | null, maxLength = 3000): string {
  if (!value) return '';
  return String(value)
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .trim()
    .slice(0, maxLength);
}

function getWebsiteContext(): { websiteName: string; pageUrl: string; submittedAt: string } {
  const origin =
    typeof window !== 'undefined' && window.location?.origin
      ? window.location.origin
      : `https://${WEBSITE_PRIMARY_DOMAIN}`;
  const pageUrl =
    typeof window !== 'undefined' && window.location?.href
      ? window.location.href
      : `https://${WEBSITE_PRIMARY_DOMAIN}/`;
  const hostname =
    typeof window !== 'undefined' && window.location?.hostname
      ? window.location.hostname
      : WEBSITE_PRIMARY_DOMAIN;

  const websiteName =
    hostname.includes(WEBSITE_PRIMARY_DOMAIN)
      ? `${WEBSITE_BRAND_NAME} (${WEBSITE_PRIMARY_DOMAIN})`
      : `${WEBSITE_BRAND_NAME} (${WEBSITE_PRIMARY_DOMAIN} — via ${origin})`;

  return {
    websiteName: sanitizeSingleLine(websiteName, 200),
    pageUrl: sanitizeSingleLine(pageUrl, 500),
    submittedAt: new Date().toLocaleString('en-US', {
      dateStyle: 'full',
      timeStyle: 'long',
    }),
  };
}

export interface EmailNotificationResult {
  ok: boolean;
  error?: string;
}

async function dispatchJsonPayload(payload: Record<string, string>): Promise<EmailNotificationResult> {
  try {
    const response = await fetch(FORMSUBMIT_AJAX_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      return { ok: false, error: `HTTP ${response.status}` };
    }

    const data = await response.json().catch(() => null);
    if (data && (data.success === 'true' || data.success === true)) {
      return { ok: true };
    }

    return { ok: response.ok };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : 'Network error while dispatching email',
    };
  }
}

async function dispatchWithOptionalAttachment(
  payload: Record<string, string>,
  attachment?: File | null
): Promise<EmailNotificationResult> {
  const canAttach =
    attachment instanceof File &&
    attachment.size > 0 &&
    attachment.size <= MAX_ATTACHMENT_BYTES &&
    ALLOWED_IMAGE_MIME_TYPES.has(attachment.type.toLowerCase());

  if (canAttach && attachment) {
    try {
      const formData = new FormData();
      Object.entries(payload).forEach(([key, value]) => {
        formData.append(key, value);
      });
      formData.append('attachment', attachment, sanitizeSingleLine(attachment.name, 120) || 'payment-proof.png');

      const response = await fetch(FORMSUBMIT_AJAX_ENDPOINT, {
        method: 'POST',
        headers: {
          Accept: 'application/json',
        },
        body: formData,
      });

      if (response.ok) {
        return { ok: true };
      }
    } catch {
      // Fall through to pure JSON retry so order summary is always delivered
    }
  }

  return dispatchJsonPayload(payload);
}

export interface OrderNotificationPayload {
  order: OrderDetails;
  items: CartItem[];
  customerName: string;
  deliveryEmail: string;
  telegramUsername?: string;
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
 * Sends a complete structured order summary to onlinespay247@gmail.com
 * whenever a customer places an order / completes checkout.
 */
export async function sendOrderSummaryEmail(
  data: OrderNotificationPayload
): Promise<EmailNotificationResult> {
  const { websiteName, pageUrl, submittedAt } = getWebsiteContext();
  const { order, items } = data;

  const totalQuantity = items.reduce((sum, item) => sum + (Number(item.quantity) || 0), 0);

  const itemsBreakdown = items
    .map((item, idx) => {
      const productName = sanitizeSingleLine(item.product?.name || 'Service Product', 140);
      const pkg = item.packageName ? ` (${sanitizeSingleLine(item.packageName, 120)})` : '';
      const qty = Number(item.quantity) || 1;
      const linePrice = Number(item.totalPrice || 0).toFixed(2);
      return `${idx + 1}. ${productName}${pkg} — Qty: ${qty} — Price: $${linePrice} USD`;
    })
    .join('\n');

  const productNamesList = items
    .map((item) => sanitizeSingleLine(item.packageName || item.product?.name || 'Service', 100))
    .join(', ');

  const safeOrderId = sanitizeSingleLine(order.orderId, 60);
  const safeReplyTo = sanitizeSingleLine(data.deliveryEmail, 160);
  const safeTotal = Number(order.totalAmount || 0).toFixed(2);
  const safePaymentMethod = sanitizeSingleLine(data.paymentMethodSummary, 160);

  const discountLine =
    data.couponCode && data.discountPercent
      ? `${sanitizeSingleLine(data.couponCode, 40)} (${Math.round(data.discountPercent * 100)}% OFF)`
      : 'None';

  const payload: Record<string, string> = {
    _subject: sanitizeSingleLine(
      `[${WEBSITE_BRAND_NAME}] New Order ${safeOrderId} — $${safeTotal} USD (${safePaymentMethod})`,
      180
    ),
    _template: 'table',
    _captcha: 'false',
    ...(safeReplyTo ? { _replyto: safeReplyTo } : {}),
    'Website Name': websiteName,
    'Notification Type': 'New Order / Purchase',
    'Order ID': safeOrderId,
    'Order Date & Time': submittedAt,
    'Ordered Product(s)': sanitizeSingleLine(productNamesList, 300),
    'Total Quantity Ordered': `${totalQuantity} unit(s) across ${items.length} item(s)`,
    'Complete Itemized Breakdown': sanitizeMultiLine(itemsBreakdown, 2500),
    'Subtotal (USD)': `$${Number(data.subtotalAmount ?? order.totalAmount ?? 0).toFixed(2)} USD`,
    'Coupon / Discount Applied': discountLine,
    'Total Paid Amount (USD)': `$${safeTotal} USD`,
    'Payment Method': safePaymentMethod,
    'Payment Account / Network Details': sanitizeSingleLine(data.paymentDestinationDetails || safePaymentMethod, 240),
    'Transaction Hash / Ref / UTR ID': sanitizeSingleLine(order.txHash, 200),
    'Payment Screenshot File': data.screenshotFile
      ? `${sanitizeSingleLine(data.screenshotFile.name, 120)} (${Math.round(data.screenshotFile.size / 1024)} KB)`
      : 'Not uploaded',
    'Customer Full Name': sanitizeSingleLine(data.customerName, 120),
    'Customer Delivery Email': safeReplyTo,
    'Customer Telegram / Contact': sanitizeSingleLine(data.telegramUsername || 'Not provided', 120),
    'Customer Country': sanitizeSingleLine(data.country || 'Not specified', 80),
    'Customer Order Notes': sanitizeMultiLine(data.orderNotes || 'None', 1000),
    'Order Page URL': pageUrl,
  };

  return dispatchWithOptionalAttachment(payload, data.screenshotFile);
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
 * Sends a complete structured summary to onlinespay247@gmail.com
 * whenever a visitor submits any contact or inquiry form on the website.
 */
export async function sendFormSubmissionEmail(
  data: FormNotificationPayload
): Promise<EmailNotificationResult> {
  const { websiteName, pageUrl, submittedAt } = getWebsiteContext();

  const safeName = sanitizeSingleLine(data.name, 120);
  const safeEmail = sanitizeSingleLine(data.email, 160);
  const safeTopic = sanitizeSingleLine(data.topic || 'General Inquiry', 140);
  const safeSource = sanitizeSingleLine(data.formSource || 'Website Form', 100);

  const payload: Record<string, string> = {
    _subject: sanitizeSingleLine(
      `[${WEBSITE_BRAND_NAME}] New Form Submission: ${safeTopic} — ${safeName}`,
      180
    ),
    _template: 'table',
    _captcha: 'false',
    ...(safeEmail ? { _replyto: safeEmail } : {}),
    'Website Name': websiteName,
    'Notification Type': 'Website Form Submission',
    'Form Source': safeSource,
    'Submitted At': submittedAt,
    'Sender Name / Agency': safeName,
    'Sender Email': safeEmail,
    'Inquiry Topic / Category': safeTopic,
    'Telegram Username': sanitizeSingleLine(data.telegram || 'Not provided', 120),
    'Related Order ID': sanitizeSingleLine(data.orderId || 'N/A', 80),
    'Message / Full Details': sanitizeMultiLine(data.message, 3000),
    'Submitted From URL': pageUrl,
  };

  return dispatchJsonPayload(payload);
}
