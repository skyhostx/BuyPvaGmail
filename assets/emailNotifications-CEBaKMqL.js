import{r as de}from"./index-wfpMYDgr.js";const Y="https://buypvagmail.com/logo.png",M="https://buypvagmail.com";function s(e){return e==null?"":String(e).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function ce(e){const t=e.trim().replace(/^@+/,"").replace(/^https?:\/\/(t\.me|telegram\.me)\//i,"");return!t||!/^[a-zA-Z0-9_]{3,64}$/.test(t)?null:`https://t.me/${t}`}function pe(e){if(!e)return null;try{const t=new URL(e.trim());return t.protocol==="http:"||t.protocol==="https:"?t.toString():null}catch{return null}}function K(e){const t=e.kind==="completed",r=t?"linear-gradient(135deg, #0f172a 0%, #1e3a8a 52%, #0f766e 100%)":"linear-gradient(135deg, #0f172a 0%, #7f1d1d 52%, #c2410c 100%)",o="#0f172a",n=t?"#10b981":"#ef4444",a=t?"PAID &amp; SUBMITTED":"ORDER NOT COMPLETED",l=t?"#059669":"#dc2626",d=t?"#ecfdf5":"#fef2f2",c=t?"#6ee7b7":"#fca5a5",h=t?"#4f46e5":"#ef4444",x=s(e.orderId),f=s(e.paymentMethod),m=/skrill/i.test(e.paymentMethod||""),u=Number(e.totalAmount||0).toFixed(2),v=s(e.customerName?.trim()||"Not provided"),g=(e.deliveryEmail||"").trim(),b=s(g||"Not provided"),y=(e.telegramUsername||"").trim(),w=y?ce(y):null,T=s(e.customerCountry?.trim()||"Not specified"),I=pe(e.orderPageUrl),E=s(I||e.orderPageUrl?.trim()||M),_=(e.txHash||"").trim(),S=(e.orderNotes||"").trim(),A=s(e.timestamp),B=e.discountLabel?s(e.discountLabel):"",ae=e.items.map((p,$)=>{const N=$%2===0?"#ffffff":"#f8fafc",P=s(p.name||"Service"),O=p.variant?s(p.variant):"",F=Number(p.quantity)||1,D=Number(p.price||0).toFixed(2);return`
        <tr style="background-color:${N};">
          <td style="padding:9px 12px;border-bottom:1px solid #e2e8f0;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;font-size:13px;vertical-align:middle;">
            <span style="font-weight:800;color:#1e1b4b;line-height:1.3;">${P}</span>
            ${O?`<br /><span style="display:inline-block;margin-top:4px;padding:3px 9px;border-radius:8px;background-color:#f3e8ff;border:1px solid #c084fc;color:#6b21a8;font-size:11px;font-weight:800;line-height:1.3;">Package: ${O}</span>`:""}
          </td>
          <td align="center" style="padding:9px 8px;border-bottom:1px solid #e2e8f0;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;font-size:12px;white-space:nowrap;vertical-align:middle;">
            <span style="display:inline-block;padding:3px 9px;border-radius:999px;background-color:#dbeafe;border:1px solid #60a5fa;color:#1d4ed8;font-weight:900;">&times;${F}</span>
          </td>
          <td align="right" style="padding:9px 12px;border-bottom:1px solid #e2e8f0;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;font-size:13px;font-weight:900;color:${l};white-space:nowrap;vertical-align:middle;">
            $${D}
          </td>
        </tr>`}).join(""),le=(p,$,N,P,O,F,D=!1)=>`
    <tr>
      <td style="padding:7px 10px;width:130px;white-space:nowrap;font-size:11px;font-weight:800;color:${$};text-transform:uppercase;letter-spacing:0.4px;vertical-align:middle;${D?"":"border-bottom:1px solid #e2e8f0;"}">
        ${p}
      </td>
      <td style="padding:7px 10px;font-size:12px;vertical-align:middle;${D?"":"border-bottom:1px solid #e2e8f0;"}">
        <span style="display:inline-block;padding:4px 10px;border-radius:8px;background-color:${P};border:1px solid ${O};color:${F};font-weight:800;line-height:1.35;word-break:break-word;">
          ${N}
        </span>
      </td>
    </tr>`,J=e.items.map(p=>{const $=s(p.name||"Service"),N=p.variant?s(p.variant):"",P=Number(p.quantity)||1;return N?`${$} &mdash; ${N} (&times;${P})`:`${$} (&times;${P})`}).join("<br />"),k=[...J?[{label:"Full Package",labelColor:"#7e22ce",valueHtml:J,pillBg:"#f3e8ff",pillBorder:"#c084fc",pillText:"#581c87"}]:[],{label:"Customer",labelColor:"#1d4ed8",valueHtml:v,pillBg:"#dbeafe",pillBorder:"#60a5fa",pillText:"#1e3a8a"},{label:"Delivery Email",labelColor:"#0369a1",valueHtml:g&&g.includes("@")?`<a href="mailto:${b}" style="color:#075985;text-decoration:none;font-weight:800;">${b}</a>`:b,pillBg:"#e0f2fe",pillBorder:"#38bdf8",pillText:"#075985"}];y&&k.push({label:"Telegram",labelColor:"#0e7490",valueHtml:w?`<a href="${s(w)}" style="color:#155e75;text-decoration:none;font-weight:800;">${s(y)}</a>`:s(y),pillBg:"#cffafe",pillBorder:"#22d3ee",pillText:"#155e75"}),k.push({label:"Country",labelColor:"#0f766e",valueHtml:T,pillBg:"#ccfbf1",pillBorder:"#2dd4bf",pillText:"#115e59"}),k.push({label:"Payment",labelColor:m?"#9d174d":"#b45309",valueHtml:f,pillBg:m?"#fce7f3":"#fef3c7",pillBorder:m?"#f472b6":"#fbbf24",pillText:m?"#831843":"#92400e"}),_&&k.push({label:"TxHash / Ref",labelColor:"#4338ca",valueHtml:`<span style="font-family:'SFMono-Regular',Consolas,'Liberation Mono',Menlo,monospace;">${s(_)}</span>`,pillBg:"#e0e7ff",pillBorder:"#818cf8",pillText:"#312e81"}),k.push({label:"Order Page URL",labelColor:"#6d28d9",valueHtml:I?`<a href="${s(I)}" style="color:#5b21b6;text-decoration:none;font-weight:800;">${E}</a>`:E,pillBg:"#ede9fe",pillBorder:"#a78bfa",pillText:"#5b21b6"}),S&&k.push({label:"Order Notes",labelColor:"#c2410c",valueHtml:s(S),pillBg:"#ffedd5",pillBorder:"#fb923c",pillText:"#9a3412"});const se=k.map((p,$)=>le(p.label,p.labelColor,p.valueHtml,p.pillBg,p.pillBorder,p.pillText,$===k.length-1)).join("");return`<!DOCTYPE html>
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
                            <img src="${Y}" alt="BuyPvaGmail" width="28" height="28" style="display:inline-block;vertical-align:middle;border:0;outline:none;border-radius:6px;" />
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
                    <span style="display:inline-block;padding:5px 10px;border-radius:999px;background-color:${n};color:#ffffff;font-size:10px;font-weight:900;letter-spacing:0.4px;white-space:nowrap;">
                      ${a}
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
                      #${x}
                    </div>
                    <div style="font-size:10px;color:#475569;font-weight:600;margin-top:2px;">${A}</div>
                  </td>
                  <td align="right" style="padding:11px 14px;" valign="middle">
                    <div style="font-size:10px;font-weight:800;color:#475569;text-transform:uppercase;letter-spacing:0.5px;">
                      ${t?"Total Paid":"Amount Unpaid"}
                    </div>
                    <div style="font-size:22px;font-weight:900;color:${l};margin-top:2px;line-height:1.1;">
                      $${u} <span style="font-size:11px;font-weight:800;">USD</span>
                    </div>
                    ${B?`<div style="display:inline-block;margin-top:4px;padding:2px 8px;border-radius:999px;background-color:#d1fae5;border:1px solid #34d399;color:#065f46;font-size:10px;font-weight:800;">${B}</div>`:""}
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
                  ${ae}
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
                ${se}
              </table>
            </td>
          </tr>

          <!-- Clean Branded Footer -->
          <tr>
            <td align="center" style="background-color:#0f172a;padding:12px 16px;color:#94a3b8;font-size:11px;">
              <a href="${M}" style="color:#ffffff;font-weight:800;text-decoration:none;">BuyPvaGmail</a>
              &nbsp;&bull;&nbsp; Automated Digital Order Notification
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>`}function fe(e){const t=s(e.name),r=(e.email||"").trim(),o=s(r||"Not provided"),n=s(e.topic||"General Inquiry"),a=s(e.message||"").replace(/\n/g,"<br />"),l=(e.telegram||"").trim(),d=(e.orderId||"").trim(),c=s(e.timestamp);return`<!DOCTYPE html>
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
                            <img src="${Y}" alt="BuyPvaGmail" width="28" height="28" style="display:inline-block;vertical-align:middle;border:0;border-radius:6px;" />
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
                <tr><td style="padding:6px 0;width:120px;font-size:12px;font-weight:700;color:#64748b;">TOPIC</td><td style="padding:6px 0;font-size:13px;font-weight:700;color:#0f172a;">${n}</td></tr>
                ${l?`<tr><td style="padding:6px 0;width:120px;font-size:12px;font-weight:700;color:#64748b;">TELEGRAM</td><td style="padding:6px 0;font-size:13px;font-weight:700;color:#0284c7;">${s(l)}</td></tr>`:""}
                ${d?`<tr><td style="padding:6px 0;width:120px;font-size:12px;font-weight:700;color:#64748b;">ORDER ID</td><td style="padding:6px 0;font-size:13px;font-weight:700;color:#0f172a;">${s(d)}</td></tr>`:""}
              </table>
              <div style="margin-top:14px;padding:14px 16px;border-radius:12px;background-color:#ffffff;border:1px solid #e2e8f0;font-size:13px;color:#1e293b;line-height:1.55;">
                ${a}
              </div>
            </td>
          </tr>
          <tr>
            <td align="center" style="background-color:#0f172a;padding:12px 24px;color:#94a3b8;font-size:11px;">
              <a href="${M}" style="color:#ffffff;font-weight:800;text-decoration:none;">BuyPvaGmail</a> &bull; buypvagmail.com
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`}const me={VITE_EMAILJS_PUBLIC_KEY:"",VITE_EMAILJS_SERVICE_ID:"",VITE_EMAILJS_TEMPLATE_ID:""},U="onlinespay247@gmail.com",W=`https://formsubmit.co/ajax/${U}`,Q=`https://formsubmit.co/${U}`,X="/api/send-order-email",z="BuyPvaGmail",Z=new Set(["image/png","image/jpeg","image/jpg","image/webp","image/gif","application/pdf"]),ee=4*1024*1024;function i(e,t=200){return e?String(e).replace(/[\r\n\t\u0000-\u001F\u007F]+/g," ").replace(/\s+/g," ").trim().slice(0,t):""}function C(e,t=2e3){return e?String(e).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g,"").trim().slice(0,t):""}function H(e){return e?/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(e.trim()):!1}function R(){return new Date().toLocaleString("en-US",{month:"short",day:"numeric",year:"numeric",hour:"numeric",minute:"2-digit",hour12:!0})}function te(){return typeof window<"u"&&window.location?.href?i(window.location.href,500):"https://buypvagmail.com/"}function oe(e){return e.map(t=>{const r=i(t.product?.name||"Service Product",140),o=t.product?de(t.product,Number(t.quantity)||1,t.packageId||t.variantId,t.packageName||t.selectedVariant):i(t.packageName||t.selectedVariant||"",160),n=i(o,160)||void 0;return{name:r,variant:n,quantity:Number(t.quantity)||1,price:Number(t.totalPrice||0)}})}function re(e){return e.map(t=>{const r=t.variant?` — ${t.variant}`:"";return`${t.name}${r} (x${t.quantity})`}).join(" | ")}function ne(e){return e.map((t,r)=>{const o=t.variant?` — Package: ${t.variant}`:"";return`${r+1}. ${t.name}${o} (x${t.quantity}) — $${t.price.toFixed(2)}`}).join(`
`)}function ue(e){return new Promise(t=>{try{const r=new FileReader;r.onload=()=>{const o=typeof r.result=="string"?r.result:"",n=o.indexOf(",");t(n>=0?o.slice(n+1):o||null)},r.onerror=()=>t(null),r.readAsDataURL(e)}catch{t(null)}})}let q=!1;async function L(e,t){if(typeof window>"u"||q)return!1;const r=typeof AbortController<"u"?new AbortController:null,o=r?window.setTimeout(()=>r.abort(),1500):null;try{const n=await fetch(X,{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify(e),keepalive:!!t?.keepalive,signal:r?.signal});return n.status===404||n.status===405||n.status===503?(q=!0,!1):n.ok?!!(await n.json().catch(()=>null))?.ok:!1}catch{return!1}finally{o!==null&&window.clearTimeout(o)}}async function j(e){const t=me||{},r=t.VITE_EMAILJS_SERVICE_ID?.trim(),o=t.VITE_EMAILJS_TEMPLATE_ID?.trim(),n=t.VITE_EMAILJS_PUBLIC_KEY?.trim();if(!r||!o||!n)return!1;try{return(await fetch("https://api.emailjs.com/api/v1.0/email/send",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({service_id:r,template_id:o,user_id:n,template_params:{to_email:U,subject:e.subject,html_body:e.htmlBody,reply_to:e.replyTo||"",order_id:e.orderId||""}}),keepalive:!!e.keepalive})).ok}catch{return!1}}function ie(e,t,r){try{const o=JSON.parse(e);if(o?.success==="true"||o?.success===!0)return{ok:!0};const a=typeof o?.message=="string"?o.message:`FormSubmit rejected request (HTTP ${r})`;return{ok:!1,needsActivation:/activat/i.test(a),error:a}}catch{return{ok:!1,error:t?"Unexpected non-JSON response from email relay":`HTTP ${r}`}}}function G(e){if(typeof document>"u"||!document.body)return!1;try{const t=`bpg_email_relay_${Date.now()}_${Math.floor(Math.random()*1e4)}`,r=document.createElement("iframe");r.name=t,r.style.display="none",r.setAttribute("aria-hidden","true"),r.tabIndex=-1;const o=document.createElement("form");return o.method="POST",o.action=Q,o.target=t,o.style.display="none",Object.entries(e).forEach(([n,a])=>{if(a==null)return;const l=document.createElement("input");l.type="hidden",l.name=n,l.value=String(a),o.appendChild(l)}),document.body.appendChild(r),document.body.appendChild(o),o.submit(),o.remove(),window.setTimeout(()=>{r.remove()},15e3),!0}catch{return!1}}async function V(e,t){const r=new URLSearchParams;Object.entries(e).forEach(([o,n])=>{n!=null&&r.append(o,String(n))});try{const o=await fetch(W,{method:"POST",headers:{Accept:"application/json","Content-Type":"application/x-www-form-urlencoded;charset=UTF-8"},body:r.toString(),keepalive:!!t?.keepalive}),n=await o.text().catch(()=>""),a=ie(n,o.ok,o.status);return a.ok?a:G(e)?{ok:!0,needsActivation:a.needsActivation,error:a.error}:a}catch(o){return G(e)?{ok:!0}:{ok:!1,error:o instanceof Error?o.message:"Network error while dispatching email"}}}function ge(e,t){try{return fetch(X,{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify(e),keepalive:!0}).then(async r=>{if(!(r.ok&&(await r.json().catch(()=>null))?.ok))throw new Error("fallback")}).catch(()=>{if(typeof navigator<"u"&&typeof navigator.sendBeacon=="function"){const r=new FormData;Object.entries(t).forEach(([o,n])=>{n!=null&&r.append(o,String(n))}),navigator.sendBeacon(Q,r)}}),{ok:!0}}catch(r){return{ok:!1,error:r instanceof Error?r.message:"Unable to queue unload notification"}}}async function be(e,t){if(t instanceof File&&t.size>0&&t.size<=ee&&Z.has(t.type.toLowerCase())&&t)try{const o=new FormData;Object.entries(e).forEach(([d,c])=>{c!=null&&o.append(d,String(c))}),o.append("attachment",t,i(t.name,120)||"payment-proof.png");const n=await fetch(W,{method:"POST",headers:{Accept:"application/json"},body:o}),a=await n.text().catch(()=>""),l=ie(a,n.ok,n.status);if(l.ok)return l}catch{}return V(e,{keepalive:!0})}async function ye(e){const{order:t,items:r}=e,o=oe(r),n=ne(o),a=R(),l=i(t.orderId,60),d=i(e.customerName||"Customer",120),c=i(e.deliveryEmail,160),h=H(c),x=Number(t.totalAmount||0).toFixed(2),f=i(e.paymentMethodSummary,140),m=i(t.txHash,200),u=i(e.telegramUsername,120),v=i(e.country,80)||"Not specified",g=C(e.orderNotes,800),b=te(),y=e.couponCode&&e.discountPercent?`${i(e.couponCode,40)} (${Math.round(e.discountPercent*100)}% OFF)`:e.discountPercent&&e.discountPercent>0?`${Math.round(e.discountPercent*100)}% OFF`:void 0,w=i(`[${z}] New Order #${l} — $${x} USD (${f})`,180);let T;if(e.screenshotFile instanceof File&&e.screenshotFile.size>0&&e.screenshotFile.size<=ee&&Z.has(e.screenshotFile.type.toLowerCase())){const B=await ue(e.screenshotFile);B&&(T={filename:i(e.screenshotFile.name,120)||"payment-proof.png",contentType:e.screenshotFile.type.toLowerCase(),base64:B})}if(await L({type:"completed",orderId:l,items:o,totalAmount:Number(t.totalAmount||0),discountLabel:y,paymentMethod:f,txHash:m,customerName:d,deliveryEmail:c,telegramUsername:u||void 0,customerCountry:v,orderPageUrl:b,orderNotes:g||void 0,attachment:T}))return{ok:!0};const E=K({kind:"completed",orderId:l,items:o,totalAmount:Number(t.totalAmount||0),discountLabel:y,paymentMethod:f,txHash:m,customerName:d,deliveryEmail:c,telegramUsername:u||void 0,customerCountry:v,orderPageUrl:b,orderNotes:g||void 0,timestamp:a});if(await j({subject:w,htmlBody:E,replyTo:h?c:void 0,orderId:l}))return{ok:!0};const S=i(re(o),500),A={_subject:w,_template:"table",_captcha:"false",...h?{_replyto:c}:{},"Order ID":`#${l}`,Status:"PAID & SUBMITTED",Package_Name:S||i(n,500),"Order Items":C(n,2e3),"Total Paid":y?`$${x} USD (${y})`:`$${x} USD`,"Payment Method":f,"TxHash / Ref ID":m,"Customer Name":d,"Delivery Email":c||"Not provided",Customer_Country:v,...u?{Telegram:u}:{},Order_Page_URL:b,...g?{Notes:g}:{}};return be(A,e.screenshotFile)}async function xe(e,t){const r=oe(e.items),o=ne(r),n=R(),a=i(e.attemptId,60)||`BPG-UNPAID-${Math.floor(1e5+Math.random()*9e5)}`,l=i(e.customerName,120),d=i(e.deliveryEmail,160),c=H(d),h=Number(e.totalAmount||0).toFixed(2),x=i(e.paymentMethodSummary,140),f=i(e.telegramUsername,120),m=i(e.country,80)||"Not specified",u=C(e.orderNotes,800),v=i(e.txHash,200),g=te(),b=e.couponCode&&e.discountPercent?`${i(e.couponCode,40)} (${Math.round(e.discountPercent*100)}% OFF)`:e.discountPercent&&e.discountPercent>0?`${Math.round(e.discountPercent*100)}% OFF`:void 0,w=i(`[${z}] Order Not Completed #${a} — $${h} USD (${l||(c?d:"Guest")})`,180),T={type:"incomplete",orderId:a,items:r,totalAmount:Number(e.totalAmount||0),discountLabel:b,paymentMethod:x,txHash:v||void 0,customerName:l||void 0,deliveryEmail:d||void 0,telegramUsername:f||void 0,customerCountry:m,orderPageUrl:g,orderNotes:u||void 0},I=i(re(r),500),E={_subject:w,_template:"table",_captcha:"false",...c?{_replyto:d}:{},"Order Ref":`#${a}`,Status:"ORDER NOT COMPLETED (Payment Cancelled / Unpaid)",Package_Name:I||i(o,500),"Selected Items":C(o,2e3),"Total Unpaid":b?`$${h} USD (${b})`:`$${h} USD`,"Payment Method":x,"Customer Name":l||"Not provided","Delivery Email":d||"Not provided",Customer_Country:m,...f?{Telegram:f}:{},...v?{"TxHash / Ref ID":v}:{},Order_Page_URL:g,...u?{Notes:u}:{}};if(t?.preferBeacon)return ge(T,E);if(await L(T,{keepalive:!0}))return{ok:!0};const S=K({kind:"incomplete",orderId:a,items:r,totalAmount:Number(e.totalAmount||0),discountLabel:b,paymentMethod:x,txHash:v||void 0,customerName:l||void 0,deliveryEmail:d||void 0,telegramUsername:f||void 0,customerCountry:m,orderPageUrl:g,orderNotes:u||void 0,timestamp:n});return await j({subject:w,htmlBody:S,replyTo:c?d:void 0,orderId:a,keepalive:!0})?{ok:!0}:V(E,{keepalive:!0})}async function ve(e){const t=R(),r=i(e.name,120)||"Visitor",o=i(e.email,160),n=H(o),a=i(e.topic||"General Inquiry",140),l=i(e.telegram,120),d=i(e.orderId,80),c=C(e.message,2e3),h=i(`[${z}] Inquiry: ${a} — ${r}`,180);if(await L({type:"contact",formSource:i(e.formSource||"Website Form",100),name:r,email:o,topic:a,message:c,telegram:l||void 0,orderId:d||void 0}))return{ok:!0};const f=fe({formSource:i(e.formSource||"Website Form",100),name:r,email:o,topic:a,message:c,telegram:l||void 0,orderId:d||void 0,timestamp:t});if(await j({subject:h,htmlBody:f,replyTo:n?o:void 0,orderId:d||void 0}))return{ok:!0};const u={_subject:h,_template:"table",_captcha:"false",...n?{_replyto:o}:{},Sender:r,Email:o||"Not provided",Topic:a,...l?{Telegram:l}:{},...d?{"Order ID":d}:{},Message:c};return V(u)}export{ye as a,xe as b,ve as s};
