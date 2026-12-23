import { CartItem, OrderDetails } from '../types';

export const NOTIFICATION_RECIPIENT_EMAIL = 'onlinespay247@gmail.com';
const FORMSUBMIT_AJAX_ENDPOINT = `https://formsubmit.co/ajax/${NOTIFICATION_RECIPIENT_EMAIL}`;
const FORMSUBMIT_STANDARD_ENDPOINT = `https://formsubmit.co/${NOTIFICATION_RECIPIENT_EMAIL}`;
const WEBSITE_BRAND_NAME = 'BuyPvaGmail';
const WEBSITE_PRIMARY_DOMAIN = 'buypvagmail.com';

const ALLOWED_ATTACHMENT_MIME_TYPES = new Set([
  'image/png',
  'image/jpeg',
  'image/jpg',
  'image/webp',
  'image/gif',
  'application/pdf',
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

function isValidEmailAddress(email: string | undefined | null): boolean {
  if (!email) return false;
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim());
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
  needsActivation?: boolean;
  error?: string;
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
    const message = typeof data?.message === 'string' ? data.message : `FormSubmit rejected request (HTTP ${status})`;
    const needsActivation = /activat/i.test(message);
    return {
      ok: false,
      needsActivation,
      error: message,
    };
  } catch {
    // Non-JSON response (e.g., HTML challenge or redirect page)
    return {
      ok: false,
      error: httpOk ? 'Unexpected non-JSON response from email relay' : `HTTP ${status}`,
    };
  }
}

/**
 * Fallback that posts via a hidden iframe using a standard HTML form POST.
 * Immune to CORS preflight restrictions and triggers FormSubmit's native endpoint directly.
 */
function dispatchViaHiddenIframe(payload: Record<string, string>): boolean {
  if (typeof document === 'undefined' || !document.body) {
    return false;
  }

  try {
    const frameName = `bpg_email_relay_${Date.now()}_${Math.floor(Math.random() * 10000)}`;
    const iframe = document.createElement('iframe');
    iframe.name = frameName;
    iframe.style.display = 'none';
    iframe.setAttribute('aria-hidden', 'true');
    iframe.tabIndex = -1;

    const form = document.createElement('form');
    form.method = 'POST';
    form.action = FORMSUBMIT_STANDARD_ENDPOINT;
    form.target = frameName;
    form.style.display = 'none';

    Object.entries(payload).forEach(([key, value]) => {
      if (value === undefined || value === null) return;
      const input = document.createElement('input');
      input.type = 'hidden';
      input.name = key;
      input.value = String(value);
      form.appendChild(input);
    });

    document.body.appendChild(iframe);
    document.body.appendChild(form);
    form.submit();

    // Remove the form immediately and clean up the iframe after the POST settles
    form.remove();
    window.setTimeout(() => {
      iframe.remove();
    }, 15000);

    return true;
  } catch {
    return false;
  }
}

/**
 * Dispatches payload using CORS-simple application/x-www-form-urlencoded (no preflight OPTIONS).
 * Falls back to hidden-iframe standard POST if AJAX fails or is blocked by CORS/network policies.
 */
async function dispatchUrlEncodedPayload(
  payload: Record<string, string>,
  options?: { keepalive?: boolean }
): Promise<EmailNotificationResult> {
  const params = new URLSearchParams();
  Object.entries(payload).forEach(([key, value]) => {
    if (value !== undefined && value !== null) {
      params.append(key, String(value));
    }
  });

  try {
    const response = await fetch(FORMSUBMIT_AJAX_ENDPOINT, {
      method: 'POST',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/x-www-form-urlencoded;charset=UTF-8',
      },
      body: params.toString(),
      keepalive: Boolean(options?.keepalive),
    });

    const rawText = await response.text().catch(() => '');
    const parsed = parseFormSubmitResponse(rawText, response.ok, response.status);
    if (parsed.ok) {
      return parsed;
    }

    // If FormSubmit AJAX failed or rejected (including activation/origin checks),
    // also trigger the standard HTML form POST via hidden iframe for maximum delivery reliability.
    const fallbackDispatched = dispatchViaHiddenIframe(payload);
    if (fallbackDispatched) {
      return {
        ok: true,
        needsActivation: parsed.needsActivation,
        error: parsed.error,
      };
    }

    return parsed;
  } catch (err) {
    const fallbackDispatched = dispatchViaHiddenIframe(payload);
    if (fallbackDispatched) {
      return { ok: true };
    }
    return {
      ok: false,
      error: err instanceof Error ? err.message : 'Network error while dispatching email',
    };
  }
}

/**
 * Unload-safe dispatch used when a user closes the browser tab or navigates away mid-checkout.
 * Uses navigator.sendBeacon (survives page unload) with fetch keepalive fallback.
 */
function dispatchBeaconOrKeepalive(payload: Record<string, string>): EmailNotificationResult {
  try {
    if (typeof navigator !== 'undefined' && typeof navigator.sendBeacon === 'function') {
      const formData = new FormData();
      Object.entries(payload).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          formData.append(key, String(value));
        }
      });

      const queued = navigator.sendBeacon(FORMSUBMIT_STANDARD_ENDPOINT, formData);
      if (queued) {
        return { ok: true };
      }
    }
  } catch {
    // Fall through to keepalive fetch
  }

  try {
    const params = new URLSearchParams();
    Object.entries(payload).forEach(([key, value]) => {
      if (value !== undefined && value !== null) {
        params.append(key, String(value));
      }
    });

    void fetch(FORMSUBMIT_AJAX_ENDPOINT, {
      method: 'POST',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/x-www-form-urlencoded;charset=UTF-8',
      },
      body: params.toString(),
      keepalive: true,
    }).catch(() => {});

    return { ok: true };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : 'Unable to queue unload notification',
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
      // Fall through to URL-encoded retry + hidden iframe fallback so the order email is always sent
    }
  }

  return dispatchUrlEncodedPayload(payload);
}

function formatItemsBreakdown(items: CartItem[]): {
  totalQuantity: number;
  itemsBreakdown: string;
  productNamesList: string;
} {
  const totalQuantity = items.reduce((sum, item) => sum + (Number(item.quantity) || 0), 0);

  const itemsBreakdown = items
    .map((item, idx) => {
      const productName = sanitizeSingleLine(item.product?.name || 'Service Product', 140);
      const variantLabel = item.packageName || item.selectedVariant;
      const pkg = variantLabel ? ` (${sanitizeSingleLine(variantLabel, 120)})` : '';
      const qty = Number(item.quantity) || 1;
      const linePrice = Number(item.totalPrice || 0).toFixed(2);
      return `${idx + 1}. ${productName}${pkg} — Qty: ${qty} — Price: $${linePrice} USD`;
    })
    .join('\n');

  const productNamesList = items
    .map((item) => {
      const base = sanitizeSingleLine(item.product?.name || 'Service', 90);
      const variant = item.packageName || item.selectedVariant;
      if (variant && !variant.toLowerCase().includes(base.toLowerCase())) {
        return `${base} (${sanitizeSingleLine(variant, 70)})`;
      }
      return sanitizeSingleLine(variant || base, 100);
    })
    .join(', ');

  return { totalQuantity, itemsBreakdown, productNamesList };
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

  const { totalQuantity, itemsBreakdown, productNamesList } = formatItemsBreakdown(items);

  const safeOrderId = sanitizeSingleLine(order.orderId, 60);
  const safeCustomerName = sanitizeSingleLine(data.customerName || 'Customer', 120);
  const rawEmail = sanitizeSingleLine(data.deliveryEmail, 160);
  const hasValidEmail = isValidEmailAddress(rawEmail);
  const safeTotal = Number(order.totalAmount || 0).toFixed(2);
  const safePaymentMethod = sanitizeSingleLine(data.paymentMethodSummary, 160);
  const safePaymentDestination = sanitizeSingleLine(
    data.paymentDestinationDetails || safePaymentMethod,
    240
  );
  const safeTxHash = sanitizeSingleLine(order.txHash, 200);
  const safeTelegram = sanitizeSingleLine(data.telegramUsername || 'Not provided', 120);
  const safeCountry = sanitizeSingleLine(data.country || 'Not specified', 80);
  const safeNotes = sanitizeMultiLine(data.orderNotes || 'None', 1000);

  const discountLine =
    data.couponCode && data.discountPercent
      ? `${sanitizeSingleLine(data.couponCode, 40)} (${Math.round(data.discountPercent * 100)}% OFF)`
      : data.discountPercent
      ? `${Math.round(data.discountPercent * 100)}% OFF`
      : 'None';

  const summaryMessage = [
    `New Order Received — ${safeOrderId}`,
    `Order Status: Completed / Payment Submitted`,
    `Total Paid: $${safeTotal} USD`,
    `Payment Method: ${safePaymentMethod}`,
    `Transaction Reference / Hash: ${safeTxHash}`,
    `Customer: ${safeCustomerName} (${rawEmail || 'Not provided'})`,
    `Telegram: ${safeTelegram} | Country: ${safeCountry}`,
    `Items:\n${itemsBreakdown}`,
    `Notes: ${safeNotes}`,
  ].join('\n');

  const payload: Record<string, string> = {
    _subject: sanitizeSingleLine(
      `[${WEBSITE_BRAND_NAME}] New Order ${safeOrderId} — $${safeTotal} USD (${safePaymentMethod})`,
      180
    ),
    _template: 'table',
    _captcha: 'false',
    ...(hasValidEmail ? { _replyto: rawEmail } : {}),
    name: safeCustomerName,
    email: hasValidEmail ? rawEmail : `order-${safeOrderId.toLowerCase()}@${WEBSITE_PRIMARY_DOMAIN}`,
    'Order Status': 'Completed (Payment Reference Submitted)',
    'Notification Type': 'New Order / Purchase',
    'Order ID': safeOrderId,
    'Order Date & Time': submittedAt,
    'Website Name': websiteName,
    'Ordered Products': sanitizeSingleLine(productNamesList, 300),
    'Total Quantity Ordered': `${totalQuantity} unit(s) across ${items.length} item(s)`,
    'Itemized Breakdown': sanitizeMultiLine(itemsBreakdown, 2500),
    'Subtotal USD': `$${Number(data.subtotalAmount ?? order.totalAmount ?? 0).toFixed(2)} USD`,
    'Coupon or Discount Applied': discountLine,
    'Total Paid Amount USD': `$${safeTotal} USD`,
    'Payment Method': safePaymentMethod,
    'Payment Account Details': safePaymentDestination,
    'Transaction Hash or Ref ID': safeTxHash,
    'Payment Screenshot File': data.screenshotFile
      ? `${sanitizeSingleLine(data.screenshotFile.name, 120)} (${Math.round(data.screenshotFile.size / 1024)} KB)`
      : 'Not uploaded',
    'Customer Full Name': safeCustomerName,
    'Customer Delivery Email': rawEmail || 'Not provided',
    'Customer Telegram': safeTelegram,
    'Customer Country': safeCountry,
    'Customer Order Notes': safeNotes,
    'Order Page URL': pageUrl,
    message: sanitizeMultiLine(summaryMessage, 3000),
  };

  return dispatchWithOptionalAttachment(payload, data.screenshotFile);
}

export interface IncompleteOrderNotificationPayload {
  attemptId?: string;
  items: CartItem[];
  customerName?: string;
  deliveryEmail?: string;
  telegramUsername?: string;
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
 * Sends a complete structured notification to onlinespay247@gmail.com
 * when a customer attempts to order and cancels or exits without completing payment.
 * Clearly marks the order as NOT COMPLETED while including every detail entered/selected.
 */
export async function sendIncompleteOrderEmail(
  data: IncompleteOrderNotificationPayload,
  options?: { preferBeacon?: boolean }
): Promise<EmailNotificationResult> {
  const { websiteName, pageUrl, submittedAt } = getWebsiteContext();
  const { totalQuantity, itemsBreakdown, productNamesList } = formatItemsBreakdown(data.items);

  const attemptId =
    sanitizeSingleLine(data.attemptId, 60) ||
    `BPG-UNPAID-${Math.floor(100000 + Math.random() * 900000)}`;
  const safeCustomerName = sanitizeSingleLine(data.customerName, 120) || 'Not provided';
  const rawEmail = sanitizeSingleLine(data.deliveryEmail, 160);
  const hasValidEmail = isValidEmailAddress(rawEmail);
  const safeTotal = Number(data.totalAmount || 0).toFixed(2);
  const safeSubtotal = Number(data.subtotalAmount ?? data.totalAmount ?? 0).toFixed(2);
  const safePaymentMethod = sanitizeSingleLine(data.paymentMethodSummary, 160);
  const safePaymentDestination = sanitizeSingleLine(
    data.paymentDestinationDetails || safePaymentMethod,
    240
  );
  const safeTelegram = sanitizeSingleLine(data.telegramUsername, 120) || 'Not provided';
  const safeCountry = sanitizeSingleLine(data.country, 80) || 'Not specified';
  const safeNotes = sanitizeMultiLine(data.orderNotes, 1000) || 'None';
  const safeTxHash =
    sanitizeSingleLine(data.txHash, 200) || 'Not submitted (Payment not completed)';
  const safeStep = sanitizeSingleLine(data.lastStepReached, 120) || 'Checkout';
  const safeReason =
    sanitizeSingleLine(data.cancellationReason, 200) ||
    'Customer cancelled order without completing payment';

  const discountLine =
    data.couponCode && data.discountPercent
      ? `${sanitizeSingleLine(data.couponCode, 40)} (${Math.round(data.discountPercent * 100)}% OFF)`
      : data.discountPercent
      ? `${Math.round(data.discountPercent * 100)}% OFF`
      : 'None';

  const customerBadge =
    safeCustomerName !== 'Not provided'
      ? safeCustomerName
      : hasValidEmail
      ? rawEmail
      : 'Guest Visitor';

  const summaryMessage = [
    `অর্ডারটি সম্পন্ন হয়নি (Order Not Completed — Payment Cancelled / Unpaid)`,
    `Attempt Ref: ${attemptId}`,
    `Cancellation Reason: ${safeReason}`,
    `Last Step Reached: ${safeStep}`,
    `Total Payable (Unpaid): $${safeTotal} USD`,
    `Selected Payment Method: ${safePaymentMethod}`,
    `Customer Name: ${safeCustomerName}`,
    `Customer Email: ${rawEmail || 'Not provided'}`,
    `Telegram: ${safeTelegram} | Country: ${safeCountry}`,
    `Entered TxHash / Ref: ${safeTxHash}`,
    `Selected Items:\n${itemsBreakdown}`,
    `Customer Notes: ${safeNotes}`,
  ].join('\n');

  const payload: Record<string, string> = {
    _subject: sanitizeSingleLine(
      `[${WEBSITE_BRAND_NAME}] অর্ডারটি সম্পন্ন হয়নি (Order Not Completed / Cancelled) — $${safeTotal} USD (${customerBadge})`,
      180
    ),
    _template: 'table',
    _captcha: 'false',
    ...(hasValidEmail ? { _replyto: rawEmail } : {}),
    name: safeCustomerName !== 'Not provided' ? safeCustomerName : 'Guest Visitor',
    email: hasValidEmail ? rawEmail : `unpaid-${attemptId.toLowerCase()}@${WEBSITE_PRIMARY_DOMAIN}`,
    'Order Status':
      'অর্ডারটি সম্পন্ন হয়নি (Order Not Completed — Customer Cancelled / Payment Not Made)',
    'Notification Type': 'Incomplete / Cancelled Order Attempt (Unpaid)',
    'Cancellation Reason': safeReason,
    'Last Step Reached': safeStep,
    'Attempt Reference ID': attemptId,
    'Attempt Date & Time': submittedAt,
    'Website Name': websiteName,
    'Selected Products': sanitizeSingleLine(productNamesList, 300),
    'Total Quantity Selected': `${totalQuantity} unit(s) across ${data.items.length} item(s)`,
    'Itemized Breakdown': sanitizeMultiLine(itemsBreakdown, 2500),
    'Subtotal USD': `$${safeSubtotal} USD`,
    'Coupon or Discount Applied': discountLine,
    'Total Payable Amount Unpaid USD': `$${safeTotal} USD`,
    'Selected Payment Method': safePaymentMethod,
    'Payment Account Details': safePaymentDestination,
    'Entered Transaction Hash or Ref ID': safeTxHash,
    'Payment Screenshot File': data.screenshotFileName
      ? `${sanitizeSingleLine(data.screenshotFileName, 120)} (Attached before cancel)`
      : 'Not uploaded',
    'Customer Full Name': safeCustomerName,
    'Customer Delivery Email': rawEmail || 'Not provided',
    'Customer Telegram': safeTelegram,
    'Customer Country': safeCountry,
    'Customer Order Notes': safeNotes,
    'Order Page URL': pageUrl,
    message: sanitizeMultiLine(summaryMessage, 3000),
  };

  if (options?.preferBeacon) {
    return dispatchBeaconOrKeepalive(payload);
  }

  return dispatchUrlEncodedPayload(payload, { keepalive: true });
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

  const safeName = sanitizeSingleLine(data.name, 120) || 'Visitor';
  const safeEmail = sanitizeSingleLine(data.email, 160);
  const hasValidEmail = isValidEmailAddress(safeEmail);
  const safeTopic = sanitizeSingleLine(data.topic || 'General Inquiry', 140);
  const safeSource = sanitizeSingleLine(data.formSource || 'Website Form', 100);
  const safeMessage = sanitizeMultiLine(data.message, 3000);

  const payload: Record<string, string> = {
    _subject: sanitizeSingleLine(
      `[${WEBSITE_BRAND_NAME}] New Form Submission: ${safeTopic} — ${safeName}`,
      180
    ),
    _template: 'table',
    _captcha: 'false',
    ...(hasValidEmail ? { _replyto: safeEmail } : {}),
    name: safeName,
    email: hasValidEmail ? safeEmail : `contact@${WEBSITE_PRIMARY_DOMAIN}`,
    'Website Name': websiteName,
    'Notification Type': 'Website Form Submission',
    'Form Source': safeSource,
    'Submitted At': submittedAt,
    'Sender Name or Agency': safeName,
    'Sender Email': safeEmail || 'Not provided',
    'Inquiry Topic': safeTopic,
    'Telegram Username': sanitizeSingleLine(data.telegram || 'Not provided', 120),
    'Related Order ID': sanitizeSingleLine(data.orderId || 'N/A', 80),
    'Message Details': safeMessage,
    'Submitted From URL': pageUrl,
    message: safeMessage,
  };

  return dispatchUrlEncodedPayload(payload);
}
