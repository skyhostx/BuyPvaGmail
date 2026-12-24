import{r as ye,j as xe}from"./index-Ck6ttwG8.js";import"./vendor-react-BPYgrMta.js";import"./vendor-icons-DYobIInq.js";import"./data-services-DpNXXPCH.js";const X="https://buypvagmail.com/logo.png",z="https://buypvagmail.com";function s(e){return e==null?"":String(e).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function ve(e){const t=e.trim().replace(/^@+/,"").replace(/^https?:\/\/(t\.me|telegram\.me)\//i,"");return!t||!/^[a-zA-Z0-9_]{3,64}$/.test(t)?null:`https://t.me/${t}`}function we(e){const t=e.replace(/\D+/g,"");return t.length<7||t.length>16?null:`https://wa.me/${t}`}function ke(e){if(!e)return null;try{const t=new URL(e.trim());return t.protocol==="http:"||t.protocol==="https:"?t.toString():null}catch{return null}}function Z(e){const t=e.kind==="completed",r=t?"linear-gradient(135deg, #0f172a 0%, #1e3a8a 52%, #0f766e 100%)":"linear-gradient(135deg, #0f172a 0%, #7f1d1d 52%, #c2410c 100%)",o="#0f172a",a=t?"#10b981":"#ef4444",i=t?"PAID &amp; SUBMITTED":"ORDER NOT COMPLETED",l=t?"#059669":"#dc2626",d=t?"#ecfdf5":"#fef2f2",c=t?"#6ee7b7":"#fca5a5",h=t?"#4f46e5":"#ef4444",y=s(e.orderId),b=s(e.paymentMethod),m=/skrill/i.test(e.paymentMethod||""),u=Number(e.totalAmount||0).toFixed(2),w=s(e.customerName?.trim()||"Not provided"),x=(e.deliveryEmail||"").trim(),g=s(x||"Not provided"),f=(e.telegramUsername||"").trim(),k=f?ve(f):null,v=(e.whatsappNumber||"").trim(),T=v?we(v):null,A=s(e.customerCountry?.trim()||"Not specified"),N=(e.orderItemsUrl||e.orderPageUrl||"").trim(),_=ke(N.split(",")[0]?.trim()),C=s(N||z),E=(e.txHash||"").trim(),P=(e.orderNotes||"").trim(),D=s(e.timestamp),U=e.discountLabel?s(e.discountLabel):"",me=e.items.map((p,$)=>{const I=$%2===0?"#ffffff":"#f8fafc",S=s(p.name||"Service"),F=p.variant?s(p.variant):"",H=Number(p.quantity)||1,M=Number(p.price||0).toFixed(2);return`
        <tr style="background-color:${I};">
          <td style="padding:9px 12px;border-bottom:1px solid #e2e8f0;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;font-size:13px;vertical-align:middle;">
            <span style="font-weight:800;color:#1e1b4b;line-height:1.3;">${S}</span>
            ${F?`<br /><span style="display:inline-block;margin-top:4px;padding:3px 9px;border-radius:8px;background-color:#f3e8ff;border:1px solid #c084fc;color:#6b21a8;font-size:11px;font-weight:800;line-height:1.3;">Package: ${F}</span>`:""}
          </td>
          <td align="center" style="padding:9px 8px;border-bottom:1px solid #e2e8f0;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;font-size:12px;white-space:nowrap;vertical-align:middle;">
            <span style="display:inline-block;padding:3px 9px;border-radius:999px;background-color:#dbeafe;border:1px solid #60a5fa;color:#1d4ed8;font-weight:900;">&times;${H}</span>
          </td>
          <td align="right" style="padding:9px 12px;border-bottom:1px solid #e2e8f0;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;font-size:13px;font-weight:900;color:${l};white-space:nowrap;vertical-align:middle;">
            $${M}
          </td>
        </tr>`}).join(""),ue=(p,$,I,S,F,H,M=!1)=>`
    <tr>
      <td style="padding:7px 10px;width:130px;white-space:nowrap;font-size:11px;font-weight:800;color:${$};text-transform:uppercase;letter-spacing:0.4px;vertical-align:middle;${M?"":"border-bottom:1px solid #e2e8f0;"}">
        ${p}
      </td>
      <td style="padding:7px 10px;font-size:12px;vertical-align:middle;${M?"":"border-bottom:1px solid #e2e8f0;"}">
        <span style="display:inline-block;padding:4px 10px;border-radius:8px;background-color:${S};border:1px solid ${F};color:${H};font-weight:800;line-height:1.35;word-break:break-word;">
          ${I}
        </span>
      </td>
    </tr>`,K=s(e.items.map(p=>p.name||"Service").filter(Boolean).join(", ")||"Service Product"),ge=e.items.map(p=>{const $=s(p.name||"Service"),I=p.variant?s(p.variant):"",S=Number(p.quantity)||1;return I?`${$} &mdash; ${I} (&times;${S})`:`${$} (&times;${S})`}).join("<br />"),be=U?`$${u} USD${t?"":" (Unpaid)"} (${U})`:`$${u} USD${t?"":" (Unpaid)"}`,Y=[{label:"Order_ID",labelColor:"#1d4ed8",valueHtml:`<span style="font-family:'SFMono-Regular',Consolas,monospace;">#${y}</span>`,pillBg:"#dbeafe",pillBorder:"#60a5fa",pillText:"#1e3a8a"},{label:"Order_Status",labelColor:t?"#047857":"#b91c1c",valueHtml:t?"PAID &amp; SUBMITTED":"ORDER NOT COMPLETED (Unpaid)",pillBg:t?"#d1fae5":"#fee2e2",pillBorder:t?"#34d399":"#f87171",pillText:t?"#065f46":"#991b1b"},{label:"Order_Items",labelColor:"#3730a3",valueHtml:K,pillBg:"#e0e7ff",pillBorder:"#818cf8",pillText:"#312e81"},{label:"Package_Name",labelColor:"#7e22ce",valueHtml:ge||K,pillBg:"#f3e8ff",pillBorder:"#c084fc",pillText:"#581c87"},{label:"Order_Items_URL",labelColor:"#6d28d9",valueHtml:_?`<a href="${s(_)}" style="color:#5b21b6;text-decoration:none;font-weight:800;">${C}</a>`:C,pillBg:"#ede9fe",pillBorder:"#a78bfa",pillText:"#5b21b6"},{label:"Total_Paid",labelColor:t?"#059669":"#dc2626",valueHtml:be,pillBg:t?"#ecfdf5":"#fef2f2",pillBorder:t?"#34d399":"#fca5a5",pillText:t?"#065f46":"#991b1b"},{label:"Payment_Method",labelColor:m?"#9d174d":"#b45309",valueHtml:b,pillBg:m?"#fce7f3":"#fef3c7",pillBorder:m?"#f472b6":"#fbbf24",pillText:m?"#831843":"#92400e"},{label:"TxHash_/_Ref_ID",labelColor:"#4338ca",valueHtml:E?`<span style="font-family:'SFMono-Regular',Consolas,'Liberation Mono',Menlo,monospace;">${s(E)}</span>`:"Not provided",pillBg:"#e0e7ff",pillBorder:"#818cf8",pillText:"#312e81"},{label:"Customer_Country",labelColor:"#0f766e",valueHtml:A,pillBg:"#ccfbf1",pillBorder:"#2dd4bf",pillText:"#115e59"},{label:"Customer_Name",labelColor:"#1d4ed8",valueHtml:w,pillBg:"#dbeafe",pillBorder:"#60a5fa",pillText:"#1e3a8a"},{label:"Delivery_Email",labelColor:"#0369a1",valueHtml:x&&x.includes("@")?`<a href="mailto:${g}" style="color:#075985;text-decoration:none;font-weight:800;">${g}</a>`:g,pillBg:"#e0f2fe",pillBorder:"#38bdf8",pillText:"#075985"},{label:"Telegram",labelColor:"#0e7490",valueHtml:f?k?`<a href="${s(k)}" style="color:#155e75;text-decoration:none;font-weight:800;">${s(f)}</a>`:s(f):"Not provided",pillBg:"#cffafe",pillBorder:"#22d3ee",pillText:"#155e75"},{label:"Whatsapp",labelColor:"#15803d",valueHtml:v?T?`<a href="${s(T)}" style="color:#166534;text-decoration:none;font-weight:800;">${s(v)}</a>`:s(v):"Not provided",pillBg:"#dcfce7",pillBorder:"#4ade80",pillText:"#166534"},{label:"Notes",labelColor:"#c2410c",valueHtml:P?s(P):"None",pillBg:"#ffedd5",pillBorder:"#fb923c",pillText:"#9a3412"}],he=Y.map((p,$)=>ue(p.label,p.labelColor,p.valueHtml,p.pillBg,p.pillBorder,p.pillText,$===Y.length-1)).join("");return`<!DOCTYPE html>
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
            <td style="background-color:${o};background:${r};padding:16px 18px;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0">
                <tr>
                  <td valign="middle">
                    <table role="presentation" cellspacing="0" cellpadding="0" border="0">
                      <tr>
                        <td valign="middle" style="padding-right:10px;">
                          <div style="width:40px;height:40px;border-radius:10px;background-color:#ffffff;text-align:center;line-height:40px;">
                            <img src="${X}" alt="BuyPvaGmail" width="28" height="28" style="display:inline-block;vertical-align:middle;border:0;outline:none;border-radius:6px;" />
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
                    <span style="display:inline-block;padding:5px 10px;border-radius:999px;background-color:${a};color:#ffffff;font-size:10px;font-weight:900;letter-spacing:0.4px;white-space:nowrap;">
                      ${i}
                    </span>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Compact Key Metrics Strip -->
          <tr>
            <td style="padding:14px 16px 8px 16px;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color:${d};border:1px solid ${c};border-radius:12px;">
                <tr>
                  <td style="padding:11px 14px;" valign="middle">
                    <div style="font-size:10px;font-weight:800;color:#475569;text-transform:uppercase;letter-spacing:0.5px;">
                      ${t?"Order ID":"Attempt Ref"}
                    </div>
                    <div style="font-size:16px;font-weight:900;color:#1d4ed8;margin-top:2px;font-family:'SFMono-Regular',Consolas,monospace;">
                      #${y}
                    </div>
                    <div style="font-size:10px;color:#475569;font-weight:600;margin-top:2px;">${D}</div>
                  </td>
                  <td align="right" style="padding:11px 14px;" valign="middle">
                    <div style="font-size:10px;font-weight:800;color:#475569;text-transform:uppercase;letter-spacing:0.5px;">
                      ${t?"Total Paid":"Amount Unpaid"}
                    </div>
                    <div style="font-size:22px;font-weight:900;color:${l};margin-top:2px;line-height:1.1;">
                      $${u} <span style="font-size:11px;font-weight:800;">USD</span>
                    </div>
                    ${U?`<div style="display:inline-block;margin-top:4px;padding:2px 8px;border-radius:999px;background-color:#d1fae5;border:1px solid #34d399;color:#065f46;font-size:10px;font-weight:800;">${U}</div>`:""}
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          ${t?"":`<tr>
                  <td style="padding:4px 16px 6px 16px;">
                    <div style="padding:8px 12px;border-radius:10px;background-color:#fffbeb;border:1px solid #f59e0b;color:#92400e;font-size:11px;font-weight:700;">
                      Notice: Customer cancelled or exited checkout before completing payment.
                    </div>
                  </td>
                </tr>`}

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
                  ${me}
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
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color:#f8fafc;border:1px solid #cbd5e1;border-left:4px solid ${h};border-radius:10px;border-collapse:separate;">
                ${he}
              </table>
            </td>
          </tr>

          <!-- Clean Branded Footer -->
          <tr>
            <td align="center" style="background-color:#0f172a;padding:12px 16px;color:#94a3b8;font-size:11px;">
              <a href="${z}" style="color:#ffffff;font-weight:800;text-decoration:none;">BuyPvaGmail</a>
              &nbsp;&bull;&nbsp; Automated Digital Order Notification
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>`}function Te(e){const t=s(e.name),r=(e.email||"").trim(),o=s(r||"Not provided"),a=s(e.topic||"General Inquiry"),i=s(e.message||"").replace(/\n/g,"<br />"),l=(e.telegram||"").trim(),d=(e.orderId||"").trim(),c=s(e.timestamp);return`<!DOCTYPE html>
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
                            <img src="${X}" alt="BuyPvaGmail" width="28" height="28" style="display:inline-block;vertical-align:middle;border:0;border-radius:6px;" />
                          </div>
                        </td>
                        <td valign="middle">
                          <div style="font-size:20px;font-weight:900;color:#ffffff;">BuyPva<span style="color:#f87171;">Gmail</span></div>
                          <div style="font-size:11px;color:#cbd5e1;">New Inquiry &bull; ${c}</div>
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
                <tr><td style="padding:6px 0;width:120px;font-size:12px;font-weight:700;color:#64748b;">SENDER</td><td style="padding:6px 0;font-size:13px;font-weight:700;color:#0f172a;">${t}</td></tr>
                <tr><td style="padding:6px 0;width:120px;font-size:12px;font-weight:700;color:#64748b;">EMAIL</td><td style="padding:6px 0;font-size:13px;font-weight:700;color:#2563eb;">${o}</td></tr>
                <tr><td style="padding:6px 0;width:120px;font-size:12px;font-weight:700;color:#64748b;">TOPIC</td><td style="padding:6px 0;font-size:13px;font-weight:700;color:#0f172a;">${a}</td></tr>
                ${l?`<tr><td style="padding:6px 0;width:120px;font-size:12px;font-weight:700;color:#64748b;">TELEGRAM</td><td style="padding:6px 0;font-size:13px;font-weight:700;color:#0284c7;">${s(l)}</td></tr>`:""}
                ${d?`<tr><td style="padding:6px 0;width:120px;font-size:12px;font-weight:700;color:#64748b;">ORDER ID</td><td style="padding:6px 0;font-size:13px;font-weight:700;color:#0f172a;">${s(d)}</td></tr>`:""}
              </table>
              <div style="margin-top:14px;padding:14px 16px;border-radius:12px;background-color:#ffffff;border:1px solid #e2e8f0;font-size:13px;color:#1e293b;line-height:1.55;">
                ${i}
              </div>
            </td>
          </tr>
          <tr>
            <td align="center" style="background-color:#0f172a;padding:12px 24px;color:#94a3b8;font-size:11px;">
              <a href="${z}" style="color:#ffffff;font-weight:800;text-decoration:none;">BuyPvaGmail</a> &bull; buypvagmail.com
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`}const ee={VITE_EMAILJS_PUBLIC_KEY:"",VITE_EMAILJS_SERVICE_ID:"",VITE_EMAILJS_TEMPLATE_ID:""},j="onlinespay247@gmail.com",te=`https://formsubmit.co/ajax/${j}`,oe=`https://formsubmit.co/${j}`,re="/api/send-order-email",O="BuyPvaGmail",ne=new Set(["image/png","image/jpeg","image/jpg","image/webp","image/gif","application/pdf"]),ae=4*1024*1024;function n(e,t=200){return e?String(e).replace(/[\r\n\t\u0000-\u001F\u007F]+/g," ").replace(/\s+/g," ").trim().slice(0,t):""}function L(e,t=2e3){return e?String(e).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g,"").trim().slice(0,t):""}function V(e){return e?/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(e.trim()):!1}function J(){return new Date().toLocaleString("en-US",{month:"short",day:"numeric",year:"numeric",hour:"numeric",minute:"2-digit",hour12:!0})}function $e(){return typeof window<"u"&&window.location?.href?n(window.location.href,500):"https://buypvagmail.com/"}function ie(e){const t=typeof window<"u"&&window.location?.origin?window.location.origin:"https://buypvagmail.com",r=Array.from(new Set(e.map(o=>o.product?`${t}${xe(o.product)}`:"").filter(Boolean)));return r.length>0?n(r.join(", "),800):$e()}function le(e){return e.map(t=>{const r=n(t.product?.name||"Service Product",140),o=t.product?ye(t.product,Number(t.quantity)||1,t.packageId||t.variantId,t.packageName||t.selectedVariant):n(t.packageName||t.selectedVariant||"",160),a=n(o,160)||void 0;return{name:r,variant:a,quantity:Number(t.quantity)||1,price:Number(t.totalPrice||0)}})}function se(e){return e.map(t=>{const r=t.variant?` — ${t.variant}`:"";return`${t.name}${r} (x${t.quantity})`}).join(" | ")}function de(e){return e.map(t=>t.name).filter(Boolean).join(", ")}function ce(e){return e.map((t,r)=>{const o=t.variant?` — Package: ${t.variant}`:"";return`${r+1}. ${t.name}${o} (x${t.quantity}) — $${t.price.toFixed(2)}`}).join(`
`)}function Ne(e){return new Promise(t=>{try{const r=new FileReader;r.onload=()=>{const o=typeof r.result=="string"?r.result:"",a=o.indexOf(",");t(a>=0?o.slice(a+1):o||null)},r.onerror=()=>t(null),r.readAsDataURL(e)}catch{t(null)}})}let B=!1,Q=!1;function Pe(){if(typeof window>"u"||Q)return;Q=!0;const e=typeof AbortController<"u"?new AbortController:null,t=e?window.setTimeout(()=>e.abort(),1200):null;fetch("/api/health",{method:"GET",headers:{Accept:"application/json"},signal:e?.signal}).then(async r=>{if(!r.ok){B=!0;return}(await r.json().catch(()=>null))?.emailConfigured||(B=!0)}).catch(()=>{B=!0}).finally(()=>{t!==null&&window.clearTimeout(t)})}async function W(e,t){if(typeof window>"u"||B)return!1;const r=typeof AbortController<"u"?new AbortController:null,o=r?window.setTimeout(()=>r.abort(),6e3):null;try{const a=await fetch(re,{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify(e),keepalive:!!t?.keepalive,signal:r?.signal});return a.status===404||a.status===405||a.status===503?(B=!0,!1):a.ok?!!(await a.json().catch(()=>null))?.ok:!1}catch{return!1}finally{o!==null&&window.clearTimeout(o)}}async function pe(e,t){const o=(ee||{}).VITE_WEB3FORMS_ACCESS_KEY?.trim();if(!o)return!1;try{const a={access_key:o,from_name:O,subject:e._subject||`[${O}] Order Notification`};e._replyto&&(a.replyto=e._replyto),Object.entries(e).forEach(([d,c])=>{!d.startsWith("_")&&c!==void 0&&c!==null&&(a[d]=String(c))});const i=await fetch("https://api.web3forms.com/submit",{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify(a),keepalive:!!t?.keepalive});return i.ok?!!(await i.json().catch(()=>null))?.success:!1}catch{return!1}}async function q(e){const t=ee||{},r=t.VITE_EMAILJS_SERVICE_ID?.trim(),o=t.VITE_EMAILJS_TEMPLATE_ID?.trim(),a=t.VITE_EMAILJS_PUBLIC_KEY?.trim();if(!r||!o||!a)return!1;try{return(await fetch("https://api.emailjs.com/api/v1.0/email/send",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({service_id:r,template_id:o,user_id:a,template_params:{to_email:j,subject:e.subject,html_body:e.htmlBody,reply_to:e.replyTo||"",order_id:e.orderId||""}}),keepalive:!!e.keepalive})).ok}catch{return!1}}function fe(e,t,r){try{const o=JSON.parse(e);if(o?.success==="true"||o?.success===!0)return{ok:!0};const i=typeof o?.message=="string"?o.message:`FormSubmit rejected request (HTTP ${r})`;return{ok:!1,needsActivation:/activat/i.test(i),error:i}}catch{return{ok:!1,error:t?"Unexpected non-JSON response from email relay":`HTTP ${r}`}}}async function R(e){try{const t=new URLSearchParams;return Object.entries(e).forEach(([r,o])=>{o!=null&&t.append(r,String(o))}),await fetch(oe,{method:"POST",mode:"no-cors",headers:{"Content-Type":"application/x-www-form-urlencoded;charset=UTF-8"},body:t.toString(),keepalive:!0}),!0}catch{return!1}}async function G(e,t){if(await pe(e,t))return{ok:!0};try{const o=await fetch(te,{method:"POST",headers:{Accept:"application/json","Content-Type":"application/json"},body:JSON.stringify(e),keepalive:!!t?.keepalive}),a=await o.text().catch(()=>""),i=fe(a,o.ok,o.status);return i.ok?i:await R(e)?{ok:!0,needsActivation:i.needsActivation,error:i.error}:i}catch(o){return await R(e)?{ok:!0}:{ok:!1,error:o instanceof Error?o.message:"Network error while dispatching email"}}}function _e(e,t){const r=()=>{pe(t,{keepalive:!0}).then(o=>{if(!o)if(typeof navigator<"u"&&typeof navigator.sendBeacon=="function"){const a=new FormData;Object.entries(t).forEach(([i,l])=>{l!=null&&a.append(i,String(l))}),navigator.sendBeacon(oe,a)}else R(t)})};try{return B?(r(),{ok:!0}):(fetch(re,{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify(e),keepalive:!0}).then(async o=>{if(!(o.ok&&(await o.json().catch(()=>null))?.ok))throw new Error("fallback")}).catch(()=>{r()}),{ok:!0})}catch(o){return{ok:!1,error:o instanceof Error?o.message:"Unable to queue unload notification"}}}async function Ee(e,t){if(t instanceof File&&t.size>0&&t.size<=ae&&ne.has(t.type.toLowerCase())&&t)try{const o=new FormData;Object.entries(e).forEach(([d,c])=>{c!=null&&o.append(d,String(c))}),o.append("attachment",t,n(t.name,120)||"payment-proof.png");const a=await fetch(te,{method:"POST",headers:{Accept:"application/json"},body:o}),i=await a.text().catch(()=>""),l=fe(i,a.ok,a.status);if(l.ok)return l}catch{}return G(e,{keepalive:!0})}async function Oe(e){const{order:t,items:r}=e,o=le(r),a=ce(o),i=J(),l=n(t.orderId,60),d=n(e.customerName||"Customer",120),c=n(e.deliveryEmail,160),h=V(c),y=Number(t.totalAmount||0).toFixed(2),b=n(e.paymentMethodSummary,140),m=n(t.txHash,200),u=n(e.telegramUsername,120),w=n(e.whatsappNumber,80),x=n(e.country,80)||"Not specified",g=L(e.orderNotes,800),f=ie(r),k=e.couponCode&&e.discountPercent?`${n(e.couponCode,40)} (${Math.round(e.discountPercent*100)}% OFF)`:e.discountPercent&&e.discountPercent>0?`${Math.round(e.discountPercent*100)}% OFF`:void 0,v=n(`[${O}] New Order #${l} — $${y} USD (${b})`,180);let T;if(e.screenshotFile instanceof File&&e.screenshotFile.size>0&&e.screenshotFile.size<=ae&&ne.has(e.screenshotFile.type.toLowerCase())){const D=await Ne(e.screenshotFile);D&&(T={filename:n(e.screenshotFile.name,120)||"payment-proof.png",contentType:e.screenshotFile.type.toLowerCase(),base64:D})}if(await W({type:"completed",orderId:l,items:o,totalAmount:Number(t.totalAmount||0),discountLabel:k,paymentMethod:b,txHash:m,customerName:d,deliveryEmail:c,telegramUsername:u||void 0,whatsappNumber:w||void 0,customerCountry:x,orderPageUrl:f,orderItemsUrl:f,orderNotes:g||void 0,attachment:T}))return{ok:!0};const N=Z({kind:"completed",orderId:l,items:o,totalAmount:Number(t.totalAmount||0),discountLabel:k,paymentMethod:b,txHash:m,customerName:d,deliveryEmail:c,telegramUsername:u||void 0,whatsappNumber:w||void 0,customerCountry:x,orderPageUrl:f,orderItemsUrl:f,orderNotes:g||void 0,timestamp:i});if(await q({subject:v,htmlBody:N,replyTo:h?c:void 0,orderId:l}))return{ok:!0};const C=n(se(o),500),E=n(de(o),500),P={_subject:v,_template:"table",_captcha:"false",...h?{_replyto:c}:{},Order_ID:`#${l}`,Order_Status:"PAID & SUBMITTED",Order_Items:E||"Service Product",Package_Name:C||n(a,500),Order_Items_URL:f,Total_Paid:k?`$${y} USD (${k})`:`$${y} USD`,Payment_Method:b,"TxHash_/_Ref_ID":m||"Not provided",Customer_Country:x,Customer_Name:d||"Not provided",Delivery_Email:c||"Not provided",Telegram:u||"Not provided",Whatsapp:w||"Not provided",Notes:g||"None"};return Ee(P,e.screenshotFile)}async function Ae(e,t){const r=le(e.items),o=ce(r),a=J(),i=n(e.attemptId,60)||`BPG-UNPAID-${Math.floor(1e5+Math.random()*9e5)}`,l=n(e.customerName,120),d=n(e.deliveryEmail,160),c=V(d),h=Number(e.totalAmount||0).toFixed(2),y=n(e.paymentMethodSummary,140),b=n(e.telegramUsername,120),m=n(e.whatsappNumber,80),u=n(e.country,80)||"Not specified",w=L(e.orderNotes,800),x=n(e.txHash,200),g=ie(e.items),f=e.couponCode&&e.discountPercent?`${n(e.couponCode,40)} (${Math.round(e.discountPercent*100)}% OFF)`:e.discountPercent&&e.discountPercent>0?`${Math.round(e.discountPercent*100)}% OFF`:void 0,v=n(`[${O}] Order Not Completed #${i} — $${h} USD (${l||(c?d:"Guest")})`,180),T={type:"incomplete",orderId:i,items:r,totalAmount:Number(e.totalAmount||0),discountLabel:f,paymentMethod:y,txHash:x||void 0,customerName:l||void 0,deliveryEmail:d||void 0,telegramUsername:b||void 0,whatsappNumber:m||void 0,customerCountry:u,orderPageUrl:g,orderItemsUrl:g,orderNotes:w||void 0},A=n(se(r),500),N=n(de(r),500),_={_subject:v,_template:"table",_captcha:"false",...c?{_replyto:d}:{},Order_ID:`#${i}`,Order_Status:"ORDER NOT COMPLETED (Payment Cancelled / Unpaid)",Order_Items:N||"Service Product",Package_Name:A||n(o,500),Order_Items_URL:g,Total_Paid:f?`$${h} USD (Unpaid — ${f})`:`$${h} USD (Unpaid)`,Payment_Method:y,"TxHash_/_Ref_ID":x||"Not provided",Customer_Country:u,Customer_Name:l||"Not provided",Delivery_Email:d||"Not provided",Telegram:b||"Not provided",Whatsapp:m||"Not provided",Notes:w||"None"};if(t?.preferBeacon)return _e(T,_);if(await W(T,{keepalive:!0}))return{ok:!0};const E=Z({kind:"incomplete",orderId:i,items:r,totalAmount:Number(e.totalAmount||0),discountLabel:f,paymentMethod:y,txHash:x||void 0,customerName:l||void 0,deliveryEmail:d||void 0,telegramUsername:b||void 0,whatsappNumber:m||void 0,customerCountry:u,orderPageUrl:g,orderItemsUrl:g,orderNotes:w||void 0,timestamp:a});return await q({subject:v,htmlBody:E,replyTo:c?d:void 0,orderId:i,keepalive:!0})?{ok:!0}:G(_,{keepalive:!0})}async function De(e){const t=J(),r=n(e.name,120)||"Visitor",o=n(e.email,160),a=V(o),i=n(e.topic||"General Inquiry",140),l=n(e.telegram,120),d=n(e.orderId,80),c=L(e.message,2e3),h=n(`[${O}] Inquiry: ${i} — ${r}`,180);if(await W({type:"contact",formSource:n(e.formSource||"Website Form",100),name:r,email:o,topic:i,message:c,telegram:l||void 0,orderId:d||void 0}))return{ok:!0};const b=Te({formSource:n(e.formSource||"Website Form",100),name:r,email:o,topic:i,message:c,telegram:l||void 0,orderId:d||void 0,timestamp:t});if(await q({subject:h,htmlBody:b,replyTo:a?o:void 0,orderId:d||void 0}))return{ok:!0};const u={_subject:h,_template:"table",_captcha:"false",...a?{_replyto:o}:{},Sender:r,Email:o||"Not provided",Topic:i,...l?{Telegram:l}:{},...d?{"Order ID":d}:{},Message:c};return G(u)}export{j as NOTIFICATION_RECIPIENT_EMAIL,De as sendFormSubmissionEmail,Ae as sendIncompleteOrderEmail,Oe as sendOrderSummaryEmail,Pe as warmEmailNotificationChannel};
