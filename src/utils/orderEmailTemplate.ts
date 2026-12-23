export interface EmailOrderItem {
  name: string;
  variant?: string;
  quantity: number;
  price: number;
}

export interface StyledOrderEmailData {
  kind: 'completed' | 'incomplete';
  orderId: string;
  items: EmailOrderItem[];
  totalAmount: number;
  discountLabel?: string;
  paymentMethod: string;
  txHash?: string;
  customerName?: string;
  deliveryEmail?: string;
  telegramUsername?: string;
  customerCountry?: string;
  paymentScreenshotFile?: string;
  orderPageUrl?: string;
  orderNotes?: string;
  timestamp: string;
}

export interface StyledContactEmailData {
  formSource: string;
  name: string;
  email: string;
  topic: string;
  message: string;
  telegram?: string;
  orderId?: string;
  timestamp: string;
}

const BRAND_LOGO_URL = 'https://buypvagmail.com/logo.png';
const BRAND_SITE_URL = 'https://buypvagmail.com';

export function escapeHtml(input: string | number | undefined | null): string {
  if (input === undefined || input === null) return '';
  return String(input)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function buildTelegramHref(raw: string): string | null {
  const cleaned = raw.trim().replace(/^@+/, '').replace(/^https?:\/\/(t\.me|telegram\.me)\//i, '');
  if (!cleaned || !/^[a-zA-Z0-9_]{3,64}$/.test(cleaned)) {
    return null;
  }
  return `https://t.me/${cleaned}`;
}

function sanitizeHttpUrl(raw: string | undefined | null): string | null {
  if (!raw) return null;
  try {
    const parsed = new URL(raw.trim());
    if (parsed.protocol === 'http:' || parsed.protocol === 'https:') {
      return parsed.toString();
    }
    return null;
  } catch {
    return null;
  }
}

/**
 * Generates a vibrant, modern, email-client-compatible (Gmail / Outlook / Apple Mail)
 * digital HTML order notification email with the BuyPvaGmail logo, website name,
 * colorful status badges, clean product table, and vividly styled order values.
 */
export function renderColorfulOrderEmailHtml(data: StyledOrderEmailData): string {
  const isCompleted = data.kind === 'completed';

  const headerBg = isCompleted
    ? 'linear-gradient(135deg, #0f172a 0%, #1e3a8a 52%, #0f766e 100%)'
    : 'linear-gradient(135deg, #0f172a 0%, #7f1d1d 52%, #c2410c 100%)';
  const headerFallbackBg = '#0f172a';

  const statusBg = isCompleted ? '#10b981' : '#ef4444';
  const statusText = isCompleted ? 'PAID &amp; SUBMITTED' : 'ORDER NOT COMPLETED';

  const accentColor = isCompleted ? '#059669' : '#dc2626';
  const accentSoftBg = isCompleted ? '#ecfdf5' : '#fef2f2';
  const accentBorder = isCompleted ? '#6ee7b7' : '#fca5a5';
  const infoCardBorder = isCompleted ? '#4f46e5' : '#ef4444';

  const safeOrderId = escapeHtml(data.orderId);
  const safePayment = escapeHtml(data.paymentMethod);
  const isSkrill = /skrill/i.test(data.paymentMethod || '');
  const safeTotal = Number(data.totalAmount || 0).toFixed(2);
  const safeName = escapeHtml(data.customerName?.trim() || 'Not provided');
  const rawEmail = (data.deliveryEmail || '').trim();
  const safeEmail = escapeHtml(rawEmail || 'Not provided');
  const safeTelegram = (data.telegramUsername || '').trim();
  const telegramHref = safeTelegram ? buildTelegramHref(safeTelegram) : null;
  const safeCountry = escapeHtml(data.customerCountry?.trim() || 'Not specified');
  const rawScreenshot = (data.paymentScreenshotFile || '').trim();
  const hasScreenshot = Boolean(rawScreenshot && !/^not uploaded$/i.test(rawScreenshot));
  const safeScreenshot = escapeHtml(rawScreenshot || 'Not uploaded');
  const validPageUrl = sanitizeHttpUrl(data.orderPageUrl);
  const safePageUrlDisplay = escapeHtml(validPageUrl || data.orderPageUrl?.trim() || BRAND_SITE_URL);
  const safeTxHash = (data.txHash || '').trim();
  const safeNotes = (data.orderNotes || '').trim();
  const safeTimestamp = escapeHtml(data.timestamp);
  const safeDiscount = data.discountLabel ? escapeHtml(data.discountLabel) : '';

  const itemRowsHtml = data.items
    .map((item, index) => {
      const rowBg = index % 2 === 0 ? '#ffffff' : '#f8fafc';
      const safeNameCell = escapeHtml(item.name || 'Service');
      const safeVariant = item.variant ? escapeHtml(item.variant) : '';
      const qty = Number(item.quantity) || 1;
      const price = Number(item.price || 0).toFixed(2);

      return `
        <tr style="background-color:${rowBg};">
          <td style="padding:12px 14px;border-bottom:1px solid #e2e8f0;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;font-size:13px;vertical-align:middle;">
            <div style="font-weight:800;color:#1e1b4b;line-height:1.35;">${safeNameCell}</div>
            ${
              safeVariant
                ? `<div style="display:inline-block;margin-top:5px;padding:3px 9px;border-radius:999px;background-color:#f3e8ff;border:1px solid #d8b4fe;color:#7e22ce;font-size:11px;font-weight:800;">${safeVariant}</div>`
                : ''
            }
          </td>
          <td align="center" style="padding:12px 10px;border-bottom:1px solid #e2e8f0;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;font-size:13px;vertical-align:middle;">
            <span style="display:inline-block;padding:4px 11px;border-radius:999px;background-color:#dbeafe;border:1px solid #93c5fd;color:#1d4ed8;font-weight:900;">&times;${qty}</span>
          </td>
          <td align="right" style="padding:12px 14px;border-bottom:1px solid #e2e8f0;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;font-size:14px;font-weight:900;color:${accentColor};white-space:nowrap;vertical-align:middle;">
            $${price}
          </td>
        </tr>`;
    })
    .join('');

  const detailRows: string[] = [];

  detailRows.push(`
    <tr>
      <td style="padding:8px 0;width:165px;font-size:11px;font-weight:800;color:#475569;text-transform:uppercase;letter-spacing:0.4px;vertical-align:middle;">Customer</td>
      <td style="padding:8px 0;font-size:13px;">
        <span style="display:inline-block;padding:4px 10px;border-radius:8px;background-color:#eff6ff;border:1px solid #bfdbfe;color:#1d4ed8;font-weight:800;">${safeName}</span>
      </td>
    </tr>
  `);

  detailRows.push(`
    <tr>
      <td style="padding:8px 0;width:165px;font-size:11px;font-weight:800;color:#475569;text-transform:uppercase;letter-spacing:0.4px;vertical-align:middle;">Delivery Email</td>
      <td style="padding:8px 0;font-size:13px;">
        <span style="display:inline-block;padding:4px 10px;border-radius:8px;background-color:#e0f2fe;border:1px solid #7dd3fc;color:#0369a1;font-weight:800;">
          ${
            rawEmail && rawEmail.includes('@')
              ? `<a href="mailto:${safeEmail}" style="color:#0369a1;text-decoration:none;font-weight:800;">${safeEmail}</a>`
              : safeEmail
          }
        </span>
      </td>
    </tr>
  `);

  if (safeTelegram) {
    detailRows.push(`
      <tr>
        <td style="padding:8px 0;width:165px;font-size:11px;font-weight:800;color:#475569;text-transform:uppercase;letter-spacing:0.4px;vertical-align:middle;">Telegram</td>
        <td style="padding:8px 0;font-size:13px;">
          <span style="display:inline-block;padding:4px 10px;border-radius:8px;background-color:#ecfeff;border:1px solid #67e8f9;color:#0e7490;font-weight:800;">
            ${
              telegramHref
                ? `<a href="${escapeHtml(telegramHref)}" style="color:#0e7490;text-decoration:none;font-weight:800;">${escapeHtml(safeTelegram)}</a>`
                : escapeHtml(safeTelegram)
            }
          </span>
        </td>
      </tr>
    `);
  }

  detailRows.push(`
    <tr>
      <td style="padding:8px 0;width:165px;font-size:11px;font-weight:800;color:#475569;text-transform:uppercase;letter-spacing:0.4px;vertical-align:middle;">Customer Country</td>
      <td style="padding:8px 0;font-size:13px;">
        <span style="display:inline-block;padding:4px 10px;border-radius:8px;background-color:#ccfbf1;border:1px solid #5eead4;color:#0f766e;font-weight:800;">${safeCountry}</span>
      </td>
    </tr>
  `);

  detailRows.push(`
    <tr>
      <td style="padding:8px 0;width:165px;font-size:11px;font-weight:800;color:#475569;text-transform:uppercase;letter-spacing:0.4px;vertical-align:middle;">Payment Method</td>
      <td style="padding:8px 0;font-size:13px;">
        <span style="display:inline-block;padding:4px 10px;border-radius:8px;background-color:${isSkrill ? '#fce7f3' : '#fef3c7'};border:1px solid ${isSkrill ? '#f9a8d4' : '#fcd34d'};color:${isSkrill ? '#9d174d' : '#b45309'};font-weight:800;">${safePayment}</span>
      </td>
    </tr>
  `);

  if (safeTxHash) {
    detailRows.push(`
      <tr>
        <td style="padding:8px 0;width:165px;font-size:11px;font-weight:800;color:#475569;text-transform:uppercase;letter-spacing:0.4px;vertical-align:top;">TxHash / Ref</td>
        <td style="padding:8px 0;font-size:12px;font-family:'SFMono-Regular',Consolas,'Liberation Mono',Menlo,monospace;word-break:break-all;">
          <span style="display:inline-block;padding:5px 10px;border-radius:8px;background-color:#e0e7ff;border:1px solid #a5b4fc;color:#3730a3;font-weight:800;">${escapeHtml(safeTxHash)}</span>
        </td>
      </tr>
    `);
  }

  detailRows.push(`
    <tr>
      <td style="padding:8px 0;width:165px;font-size:11px;font-weight:800;color:#475569;text-transform:uppercase;letter-spacing:0.4px;vertical-align:middle;">Payment Screenshot</td>
      <td style="padding:8px 0;font-size:12px;">
        <span style="display:inline-block;padding:4px 10px;border-radius:8px;background-color:${hasScreenshot ? '#d1fae5' : '#fef3c7'};border:1px solid ${hasScreenshot ? '#6ee7b7' : '#fde68a'};color:${hasScreenshot ? '#047857' : '#92400e'};font-weight:800;">${safeScreenshot}</span>
      </td>
    </tr>
  `);

  detailRows.push(`
    <tr>
      <td style="padding:8px 0;width:165px;font-size:11px;font-weight:800;color:#475569;text-transform:uppercase;letter-spacing:0.4px;vertical-align:top;">Order Page URL</td>
      <td style="padding:8px 0;font-size:12px;word-break:break-all;">
        <span style="display:inline-block;padding:4px 10px;border-radius:8px;background-color:#eef2ff;border:1px solid #c7d2fe;color:#4338ca;font-weight:700;">
          ${
            validPageUrl
              ? `<a href="${escapeHtml(validPageUrl)}" style="color:#4338ca;text-decoration:none;font-weight:700;">${safePageUrlDisplay}</a>`
              : safePageUrlDisplay
          }
        </span>
      </td>
    </tr>
  `);

  if (safeNotes) {
    detailRows.push(`
      <tr>
        <td style="padding:8px 0;width:165px;font-size:11px;font-weight:800;color:#475569;text-transform:uppercase;letter-spacing:0.4px;vertical-align:top;">Order Notes</td>
        <td style="padding:8px 0;font-size:13px;line-height:1.45;">
          <div style="padding:8px 12px;border-radius:8px;background-color:#fffbeb;border:1px solid #fcd34d;color:#92400e;font-weight:700;">${escapeHtml(safeNotes)}</div>
        </td>
      </tr>
    `);
  }

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1.0" />
  <title>BuyPvaGmail Order Notification</title>
</head>
<body style="margin:0;padding:0;background-color:#f1f5f9;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color:#f1f5f9;padding:24px 12px;">
    <tr>
      <td align="center">
        <table role="presentation" width="600" cellspacing="0" cellpadding="0" border="0" style="max-width:600px;width:100%;background-color:#ffffff;border-radius:18px;overflow:hidden;border:1px solid #e2e8f0;box-shadow:0 12px 30px rgba(15,23,42,0.08);">

          <!-- Top 4-Color Accent Strip -->
          <tr>
            <td style="padding:0;line-height:0;font-size:0;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0">
                <tr>
                  <td width="25%" height="5" style="background-color:#4285F4;"></td>
                  <td width="25%" height="5" style="background-color:#EA4335;"></td>
                  <td width="25%" height="5" style="background-color:#FBBC05;"></td>
                  <td width="25%" height="5" style="background-color:#34A853;"></td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Branded Colorful Header with Logo + Website Name -->
          <tr>
            <td style="background-color:${headerFallbackBg};background:${headerBg};padding:22px 24px;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0">
                <tr>
                  <td valign="middle">
                    <table role="presentation" cellspacing="0" cellpadding="0" border="0">
                      <tr>
                        <td valign="middle" style="padding-right:12px;">
                          <div style="width:44px;height:44px;border-radius:12px;background-color:#ffffff;text-align:center;line-height:44px;box-shadow:0 4px 12px rgba(0,0,0,0.22);">
                            <img src="${BRAND_LOGO_URL}" alt="BuyPvaGmail" width="30" height="30" style="display:inline-block;vertical-align:middle;border:0;outline:none;border-radius:6px;" />
                          </div>
                        </td>
                        <td valign="middle">
                          <div style="font-size:21px;font-weight:900;letter-spacing:-0.3px;line-height:1.1;color:#ffffff;">
                            BuyPva<span style="color:#f87171;">Gmail</span>
                          </div>
                          <div style="font-size:11px;font-weight:600;color:#cbd5e1;margin-top:3px;letter-spacing:0.3px;">
                            buypvagmail.com &bull; Digital Order Desk
                          </div>
                        </td>
                      </tr>
                    </table>
                  </td>
                  <td align="right" valign="middle">
                    <span style="display:inline-block;padding:6px 12px;border-radius:999px;background-color:${statusBg};color:#ffffff;font-size:11px;font-weight:800;letter-spacing:0.5px;">
                      ${statusText}
                    </span>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Status Banner & Key Metrics Strip -->
          <tr>
            <td style="padding:20px 24px 10px 24px;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color:${accentSoftBg};border:1px solid ${accentBorder};border-radius:14px;">
                <tr>
                  <td style="padding:14px 16px;" valign="middle">
                    <div style="font-size:10px;font-weight:800;color:#64748b;text-transform:uppercase;letter-spacing:0.6px;">
                      ${isCompleted ? 'Order ID' : 'Attempt Ref'}
                    </div>
                    <div style="font-size:17px;font-weight:900;color:#1d4ed8;margin-top:2px;font-family:'SFMono-Regular',Consolas,monospace;">
                      #${safeOrderId}
                    </div>
                    <div style="font-size:11px;color:#475569;font-weight:600;margin-top:3px;">${safeTimestamp}</div>
                  </td>
                  <td align="right" style="padding:14px 16px;" valign="middle">
                    <div style="font-size:10px;font-weight:800;color:#64748b;text-transform:uppercase;letter-spacing:0.6px;">
                      ${isCompleted ? 'Total Paid' : 'Amount Unpaid'}
                    </div>
                    <div style="font-size:25px;font-weight:900;color:${accentColor};margin-top:2px;line-height:1.1;">
                      $${safeTotal} <span style="font-size:12px;font-weight:800;">USD</span>
                    </div>
                    ${
                      safeDiscount
                        ? `<div style="display:inline-block;margin-top:4px;padding:3px 9px;border-radius:999px;background-color:#d1fae5;border:1px solid #6ee7b7;color:#065f46;font-size:10px;font-weight:800;">${safeDiscount}</div>`
                        : ''
                    }
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          ${
            !isCompleted
              ? `<tr>
                  <td style="padding:4px 24px 8px 24px;">
                    <div style="padding:10px 14px;border-radius:10px;background-color:#fffbeb;border:1px solid #fcd34d;color:#92400e;font-size:12px;font-weight:700;">
                      Notice: The customer cancelled or exited checkout before completing payment. All entered details are listed below.
                    </div>
                  </td>
                </tr>`
              : ''
          }

          <!-- Ordered Items Table -->
          <tr>
            <td style="padding:10px 24px 14px 24px;">
              <div style="font-size:11px;font-weight:800;color:#4338ca;text-transform:uppercase;letter-spacing:0.6px;margin-bottom:8px;">
                Order Details
              </div>
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="border:1px solid #cbd5e1;border-radius:12px;overflow:hidden;border-collapse:separate;">
                <thead>
                  <tr style="background-color:#1e3a8a;background:linear-gradient(90deg,#1e3a8a 0%,#4f46e5 100%);">
                    <th align="left" style="padding:10px 14px;font-size:11px;font-weight:800;color:#ffffff;text-transform:uppercase;letter-spacing:0.5px;">Product &amp; Variant</th>
                    <th align="center" style="padding:10px 10px;font-size:11px;font-weight:800;color:#ffffff;text-transform:uppercase;letter-spacing:0.5px;">Qty</th>
                    <th align="right" style="padding:10px 14px;font-size:11px;font-weight:800;color:#ffffff;text-transform:uppercase;letter-spacing:0.5px;">Price</th>
                  </tr>
                </thead>
                <tbody>
                  ${itemRowsHtml}
                </tbody>
              </table>
            </td>
          </tr>

          <!-- Essential Order & Customer Information -->
          <tr>
            <td style="padding:4px 24px 22px 24px;">
              <div style="font-size:11px;font-weight:800;color:#4338ca;text-transform:uppercase;letter-spacing:0.6px;margin-bottom:8px;">
                Order Information
              </div>
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color:#f8fafc;border:1px solid #cbd5e1;border-left:4px solid ${infoCardBorder};border-radius:12px;padding:12px 16px;">
                ${detailRows.join('')}
              </table>
            </td>
          </tr>

          <!-- Clean Branded Footer -->
          <tr>
            <td align="center" style="background-color:#0f172a;padding:14px 24px;color:#94a3b8;font-size:11px;">
              <a href="${BRAND_SITE_URL}" style="color:#ffffff;font-weight:800;text-decoration:none;">BuyPvaGmail</a>
              &nbsp;&bull;&nbsp; Automated Digital Order Notification
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

/**
 * Generates a clean, colorful digital HTML notification email for contact/inquiry form submissions.
 */
export function renderColorfulContactEmailHtml(data: StyledContactEmailData): string {
  const safeName = escapeHtml(data.name || 'Visitor');
  const rawEmail = (data.email || '').trim();
  const safeEmail = escapeHtml(rawEmail || 'Not provided');
  const safeTopic = escapeHtml(data.topic || 'General Inquiry');
  const safeMessage = escapeHtml(data.message || '').replace(/\n/g, '<br />');
  const safeTelegram = (data.telegram || '').trim();
  const safeOrderId = (data.orderId || '').trim();
  const safeTimestamp = escapeHtml(data.timestamp);

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1.0" />
  <title>BuyPvaGmail Inquiry</title>
</head>
<body style="margin:0;padding:0;background-color:#f1f5f9;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color:#f1f5f9;padding:24px 12px;">
    <tr>
      <td align="center">
        <table role="presentation" width="600" cellspacing="0" cellpadding="0" border="0" style="max-width:600px;width:100%;background-color:#ffffff;border-radius:18px;overflow:hidden;border:1px solid #e2e8f0;">
          <tr>
            <td style="background-color:#0f172a;background:linear-gradient(135deg,#0f172a 0%,#1d4ed8 100%);padding:20px 24px;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0">
                <tr>
                  <td valign="middle">
                    <table role="presentation" cellspacing="0" cellpadding="0" border="0">
                      <tr>
                        <td valign="middle" style="padding-right:12px;">
                          <div style="width:40px;height:40px;border-radius:10px;background-color:#ffffff;text-align:center;line-height:40px;">
                            <img src="${BRAND_LOGO_URL}" alt="BuyPvaGmail" width="28" height="28" style="display:inline-block;vertical-align:middle;border:0;border-radius:6px;" />
                          </div>
                        </td>
                        <td valign="middle">
                          <div style="font-size:20px;font-weight:900;color:#ffffff;">BuyPva<span style="color:#f87171;">Gmail</span></div>
                          <div style="font-size:11px;color:#cbd5e1;">New Inquiry &bull; ${safeTimestamp}</div>
                        </td>
                      </tr>
                    </table>
                  </td>
                  <td align="right" valign="middle">
                    <span style="display:inline-block;padding:5px 12px;border-radius:999px;background-color:#3b82f6;color:#ffffff;font-size:11px;font-weight:800;">INQUIRY</span>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
          <tr>
            <td style="padding:20px 24px;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color:#f8fafc;border:1px solid #e2e8f0;border-left:4px solid #2563eb;border-radius:12px;padding:12px 16px;">
                <tr><td style="padding:6px 0;width:120px;font-size:12px;font-weight:700;color:#64748b;">SENDER</td><td style="padding:6px 0;font-size:13px;font-weight:700;color:#0f172a;">${safeName}</td></tr>
                <tr><td style="padding:6px 0;width:120px;font-size:12px;font-weight:700;color:#64748b;">EMAIL</td><td style="padding:6px 0;font-size:13px;font-weight:700;color:#2563eb;">${safeEmail}</td></tr>
                <tr><td style="padding:6px 0;width:120px;font-size:12px;font-weight:700;color:#64748b;">TOPIC</td><td style="padding:6px 0;font-size:13px;font-weight:700;color:#0f172a;">${safeTopic}</td></tr>
                ${safeTelegram ? `<tr><td style="padding:6px 0;width:120px;font-size:12px;font-weight:700;color:#64748b;">TELEGRAM</td><td style="padding:6px 0;font-size:13px;font-weight:700;color:#0284c7;">${escapeHtml(safeTelegram)}</td></tr>` : ''}
                ${safeOrderId ? `<tr><td style="padding:6px 0;width:120px;font-size:12px;font-weight:700;color:#64748b;">ORDER ID</td><td style="padding:6px 0;font-size:13px;font-weight:700;color:#0f172a;">${escapeHtml(safeOrderId)}</td></tr>` : ''}
              </table>
              <div style="margin-top:14px;padding:14px 16px;border-radius:12px;background-color:#ffffff;border:1px solid #e2e8f0;font-size:13px;color:#1e293b;line-height:1.55;">
                ${safeMessage}
              </div>
            </td>
          </tr>
          <tr>
            <td align="center" style="background-color:#0f172a;padding:12px 24px;color:#94a3b8;font-size:11px;">
              <a href="${BRAND_SITE_URL}" style="color:#ffffff;font-weight:800;text-decoration:none;">BuyPvaGmail</a> &bull; buypvagmail.com
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}
