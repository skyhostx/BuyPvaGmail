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
  whatsappNumber?: string;
  customerCountry?: string;
  orderPageUrl?: string;
  orderItemsUrl?: string;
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

function buildWhatsappHref(raw: string): string | null {
  const digits = raw.replace(/\D+/g, '');
  if (digits.length < 7 || digits.length > 16) {
    return null;
  }
  return `https://wa.me/${digits}`;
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
  const safeWhatsapp = (data.whatsappNumber || '').trim();
  const whatsappHref = safeWhatsapp ? buildWhatsappHref(safeWhatsapp) : null;
  const safeCountry = escapeHtml(data.customerCountry?.trim() || 'Not specified');
  const rawItemsUrl = (data.orderItemsUrl || data.orderPageUrl || '').trim();
  const validItemsUrl = sanitizeHttpUrl(rawItemsUrl.split(',')[0]?.trim());
  const safeItemsUrlDisplay = escapeHtml(rawItemsUrl || BRAND_SITE_URL);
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
          <td style="padding:9px 12px;border-bottom:1px solid #e2e8f0;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;font-size:13px;vertical-align:middle;">
            <span style="font-weight:800;color:#1e1b4b;line-height:1.3;">${safeNameCell}</span>
            ${
              safeVariant
                ? `<br /><span style="display:inline-block;margin-top:4px;padding:3px 9px;border-radius:8px;background-color:#f3e8ff;border:1px solid #c084fc;color:#6b21a8;font-size:11px;font-weight:800;line-height:1.3;">Package: ${safeVariant}</span>`
                : ''
            }
          </td>
          <td align="center" style="padding:9px 8px;border-bottom:1px solid #e2e8f0;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;font-size:12px;white-space:nowrap;vertical-align:middle;">
            <span style="display:inline-block;padding:3px 9px;border-radius:999px;background-color:#dbeafe;border:1px solid #60a5fa;color:#1d4ed8;font-weight:900;">&times;${qty}</span>
          </td>
          <td align="right" style="padding:9px 12px;border-bottom:1px solid #e2e8f0;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;font-size:13px;font-weight:900;color:${accentColor};white-space:nowrap;vertical-align:middle;">
            $${price}
          </td>
        </tr>`;
    })
    .join('');

  const buildInfoRow = (
    label: string,
    labelColor: string,
    valueHtml: string,
    pillBg: string,
    pillBorder: string,
    pillText: string,
    isLast = false
  ) => `
    <tr>
      <td style="padding:7px 10px;width:130px;white-space:nowrap;font-size:11px;font-weight:800;color:${labelColor};text-transform:uppercase;letter-spacing:0.4px;vertical-align:middle;${isLast ? '' : 'border-bottom:1px solid #e2e8f0;'}">
        ${label}
      </td>
      <td style="padding:7px 10px;font-size:12px;vertical-align:middle;${isLast ? '' : 'border-bottom:1px solid #e2e8f0;'}">
        <span style="display:inline-block;padding:4px 10px;border-radius:8px;background-color:${pillBg};border:1px solid ${pillBorder};color:${pillText};font-weight:800;line-height:1.35;word-break:break-word;">
          ${valueHtml}
        </span>
      </td>
    </tr>`;

  const mainProductNamesHtml = escapeHtml(
    data.items
      .map((item) => item.name || 'Service')
      .filter(Boolean)
      .join(', ') || 'Service Product'
  );

  const fullPackageListHtml = data.items
    .map((item) => {
      const safeSvc = escapeHtml(item.name || 'Service');
      const safePkg = item.variant ? escapeHtml(item.variant) : '';
      const qty = Number(item.quantity) || 1;
      return safePkg ? `${safeSvc} &mdash; ${safePkg} (&times;${qty})` : `${safeSvc} (&times;${qty})`;
    })
    .join('<br />');

  const totalPaidDisplay = safeDiscount
    ? `$${safeTotal} USD${isCompleted ? '' : ' (Unpaid)'} (${safeDiscount})`
    : `$${safeTotal} USD${isCompleted ? '' : ' (Unpaid)'}`;

  const rowSpecs: Array<{
    label: string;
    labelColor: string;
    valueHtml: string;
    pillBg: string;
    pillBorder: string;
    pillText: string;
  }> = [
    {
      label: 'Order_ID',
      labelColor: '#1d4ed8',
      valueHtml: `<span style="font-family:'SFMono-Regular',Consolas,monospace;">#${safeOrderId}</span>`,
      pillBg: '#dbeafe',
      pillBorder: '#60a5fa',
      pillText: '#1e3a8a',
    },
    {
      label: 'Order_Status',
      labelColor: isCompleted ? '#047857' : '#b91c1c',
      valueHtml: isCompleted ? 'PAID &amp; SUBMITTED' : 'ORDER NOT COMPLETED (Unpaid)',
      pillBg: isCompleted ? '#d1fae5' : '#fee2e2',
      pillBorder: isCompleted ? '#34d399' : '#f87171',
      pillText: isCompleted ? '#065f46' : '#991b1b',
    },
    {
      label: 'Order_Items',
      labelColor: '#3730a3',
      valueHtml: mainProductNamesHtml,
      pillBg: '#e0e7ff',
      pillBorder: '#818cf8',
      pillText: '#312e81',
    },
    {
      label: 'Package_Name',
      labelColor: '#7e22ce',
      valueHtml: fullPackageListHtml || mainProductNamesHtml,
      pillBg: '#f3e8ff',
      pillBorder: '#c084fc',
      pillText: '#581c87',
    },
    {
      label: 'Order_Items_URL',
      labelColor: '#6d28d9',
      valueHtml: validItemsUrl
        ? `<a href="${escapeHtml(validItemsUrl)}" style="color:#5b21b6;text-decoration:none;font-weight:800;">${safeItemsUrlDisplay}</a>`
        : safeItemsUrlDisplay,
      pillBg: '#ede9fe',
      pillBorder: '#a78bfa',
      pillText: '#5b21b6',
    },
    {
      label: 'Total_Paid',
      labelColor: isCompleted ? '#059669' : '#dc2626',
      valueHtml: totalPaidDisplay,
      pillBg: isCompleted ? '#ecfdf5' : '#fef2f2',
      pillBorder: isCompleted ? '#34d399' : '#fca5a5',
      pillText: isCompleted ? '#065f46' : '#991b1b',
    },
    {
      label: 'Payment_Method',
      labelColor: isSkrill ? '#9d174d' : '#b45309',
      valueHtml: safePayment,
      pillBg: isSkrill ? '#fce7f3' : '#fef3c7',
      pillBorder: isSkrill ? '#f472b6' : '#fbbf24',
      pillText: isSkrill ? '#831843' : '#92400e',
    },
    {
      label: 'TxHash_/_Ref_ID',
      labelColor: '#4338ca',
      valueHtml: safeTxHash
        ? `<span style="font-family:'SFMono-Regular',Consolas,'Liberation Mono',Menlo,monospace;">${escapeHtml(safeTxHash)}</span>`
        : 'Not provided',
      pillBg: '#e0e7ff',
      pillBorder: '#818cf8',
      pillText: '#312e81',
    },
    {
      label: 'Customer_Country',
      labelColor: '#0f766e',
      valueHtml: safeCountry,
      pillBg: '#ccfbf1',
      pillBorder: '#2dd4bf',
      pillText: '#115e59',
    },
    {
      label: 'Customer_Name',
      labelColor: '#1d4ed8',
      valueHtml: safeName,
      pillBg: '#dbeafe',
      pillBorder: '#60a5fa',
      pillText: '#1e3a8a',
    },
    {
      label: 'Delivery_Email',
      labelColor: '#0369a1',
      valueHtml:
        rawEmail && rawEmail.includes('@')
          ? `<a href="mailto:${safeEmail}" style="color:#075985;text-decoration:none;font-weight:800;">${safeEmail}</a>`
          : safeEmail,
      pillBg: '#e0f2fe',
      pillBorder: '#38bdf8',
      pillText: '#075985',
    },
    {
      label: 'Telegram',
      labelColor: '#0e7490',
      valueHtml: safeTelegram
        ? telegramHref
          ? `<a href="${escapeHtml(telegramHref)}" style="color:#155e75;text-decoration:none;font-weight:800;">${escapeHtml(safeTelegram)}</a>`
          : escapeHtml(safeTelegram)
        : 'Not provided',
      pillBg: '#cffafe',
      pillBorder: '#22d3ee',
      pillText: '#155e75',
    },
    {
      label: 'Whatsapp',
      labelColor: '#15803d',
      valueHtml: safeWhatsapp
        ? whatsappHref
          ? `<a href="${escapeHtml(whatsappHref)}" style="color:#166534;text-decoration:none;font-weight:800;">${escapeHtml(safeWhatsapp)}</a>`
          : escapeHtml(safeWhatsapp)
        : 'Not provided',
      pillBg: '#dcfce7',
      pillBorder: '#4ade80',
      pillText: '#166534',
    },
    {
      label: 'Notes',
      labelColor: '#c2410c',
      valueHtml: safeNotes ? escapeHtml(safeNotes) : 'None',
      pillBg: '#ffedd5',
      pillBorder: '#fb923c',
      pillText: '#9a3412',
    },
  ];

  const detailRowsHtml = rowSpecs
    .map((spec, idx) =>
      buildInfoRow(
        spec.label,
        spec.labelColor,
        spec.valueHtml,
        spec.pillBg,
        spec.pillBorder,
        spec.pillText,
        idx === rowSpecs.length - 1
      )
    )
    .join('');

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1.0" />
  <title>BuyPvaGmail Order Notification</title>
</head>
<body style="margin:0;padding:0;background-color:#f1f5f9;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color:#f1f5f9;padding:18px 10px;">
    <tr>
      <td align="center">
        <table role="presentation" width="500" cellspacing="0" cellpadding="0" border="0" style="max-width:500px;width:100%;background-color:#ffffff;border-radius:16px;overflow:hidden;border:1px solid #cbd5e1;box-shadow:0 10px 24px rgba(15,23,42,0.08);">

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
            <td style="background-color:${headerFallbackBg};background:${headerBg};padding:16px 18px;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0">
                <tr>
                  <td valign="middle">
                    <table role="presentation" cellspacing="0" cellpadding="0" border="0">
                      <tr>
                        <td valign="middle" style="padding-right:10px;">
                          <div style="width:40px;height:40px;border-radius:10px;background-color:#ffffff;text-align:center;line-height:40px;">
                            <img src="${BRAND_LOGO_URL}" alt="BuyPvaGmail" width="28" height="28" style="display:inline-block;vertical-align:middle;border:0;outline:none;border-radius:6px;" />
                          </div>
                        </td>
                        <td valign="middle">
                          <div style="font-size:19px;font-weight:900;letter-spacing:-0.3px;line-height:1.1;color:#ffffff;">
                            BuyPva<span style="color:#f87171;">Gmail</span>
                          </div>
                          <div style="font-size:10px;font-weight:600;color:#cbd5e1;margin-top:2px;">
                            buypvagmail.com &bull; Digital Order Desk
                          </div>
                        </td>
                      </tr>
                    </table>
                  </td>
                  <td align="right" valign="middle">
                    <span style="display:inline-block;padding:5px 10px;border-radius:999px;background-color:${statusBg};color:#ffffff;font-size:10px;font-weight:900;letter-spacing:0.4px;white-space:nowrap;">
                      ${statusText}
                    </span>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Compact Key Metrics Strip -->
          <tr>
            <td style="padding:14px 16px 8px 16px;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color:${accentSoftBg};border:1px solid ${accentBorder};border-radius:12px;">
                <tr>
                  <td style="padding:11px 14px;" valign="middle">
                    <div style="font-size:10px;font-weight:800;color:#475569;text-transform:uppercase;letter-spacing:0.5px;">
                      ${isCompleted ? 'Order ID' : 'Attempt Ref'}
                    </div>
                    <div style="font-size:16px;font-weight:900;color:#1d4ed8;margin-top:2px;font-family:'SFMono-Regular',Consolas,monospace;">
                      #${safeOrderId}
                    </div>
                    <div style="font-size:10px;color:#475569;font-weight:600;margin-top:2px;">${safeTimestamp}</div>
                  </td>
                  <td align="right" style="padding:11px 14px;" valign="middle">
                    <div style="font-size:10px;font-weight:800;color:#475569;text-transform:uppercase;letter-spacing:0.5px;">
                      ${isCompleted ? 'Total Paid' : 'Amount Unpaid'}
                    </div>
                    <div style="font-size:22px;font-weight:900;color:${accentColor};margin-top:2px;line-height:1.1;">
                      $${safeTotal} <span style="font-size:11px;font-weight:800;">USD</span>
                    </div>
                    ${
                      safeDiscount
                        ? `<div style="display:inline-block;margin-top:4px;padding:2px 8px;border-radius:999px;background-color:#d1fae5;border:1px solid #34d399;color:#065f46;font-size:10px;font-weight:800;">${safeDiscount}</div>`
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
                  <td style="padding:4px 16px 6px 16px;">
                    <div style="padding:8px 12px;border-radius:10px;background-color:#fffbeb;border:1px solid #f59e0b;color:#92400e;font-size:11px;font-weight:700;">
                      Notice: Customer cancelled or exited checkout before completing payment.
                    </div>
                  </td>
                </tr>`
              : ''
          }

          <!-- Compact Ordered Items Table -->
          <tr>
            <td style="padding:8px 16px 10px 16px;">
              <div style="font-size:11px;font-weight:800;color:#4338ca;text-transform:uppercase;letter-spacing:0.5px;margin-bottom:6px;">
                Order Details
              </div>
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="border:1px solid #cbd5e1;border-radius:10px;overflow:hidden;border-collapse:separate;">
                <thead>
                  <tr style="background-color:#1e3a8a;background:linear-gradient(90deg,#1e3a8a 0%,#4f46e5 100%);">
                    <th align="left" style="padding:8px 12px;font-size:10px;font-weight:800;color:#ffffff;text-transform:uppercase;letter-spacing:0.5px;">Service &amp; Full Package</th>
                    <th align="center" style="padding:8px 8px;font-size:10px;font-weight:800;color:#ffffff;text-transform:uppercase;letter-spacing:0.5px;">Qty</th>
                    <th align="right" style="padding:8px 12px;font-size:10px;font-weight:800;color:#ffffff;text-transform:uppercase;letter-spacing:0.5px;">Price</th>
                  </tr>
                </thead>
                <tbody>
                  ${itemRowsHtml}
                </tbody>
              </table>
            </td>
          </tr>

          <!-- Compact Uniform Colorful Order Information -->
          <tr>
            <td style="padding:4px 16px 16px 16px;">
              <div style="font-size:11px;font-weight:800;color:#4338ca;text-transform:uppercase;letter-spacing:0.5px;margin-bottom:6px;">
                Order Information
              </div>
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color:#f8fafc;border:1px solid #cbd5e1;border-left:4px solid ${infoCardBorder};border-radius:10px;border-collapse:separate;">
                ${detailRowsHtml}
              </table>
            </td>
          </tr>

          <!-- Clean Branded Footer -->
          <tr>
            <td align="center" style="background-color:#0f172a;padding:12px 16px;color:#94a3b8;font-size:11px;">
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
