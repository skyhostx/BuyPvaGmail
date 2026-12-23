const q="https://buypvagmail.com/logo.png",M="https://buypvagmail.com";function d(e){return e==null?"":String(e).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function le(e){const t=e.trim().replace(/^@+/,"").replace(/^https?:\/\/(t\.me|telegram\.me)\//i,"");return!t||!/^[a-zA-Z0-9_]{3,64}$/.test(t)?null:`https://t.me/${t}`}function se(e){if(!e)return null;try{const t=new URL(e.trim());return t.protocol==="http:"||t.protocol==="https:"?t.toString():null}catch{return null}}function Y(e){const t=e.kind==="completed",r=t?"linear-gradient(135deg, #0f172a 0%, #1e3a8a 52%, #0f766e 100%)":"linear-gradient(135deg, #0f172a 0%, #7f1d1d 52%, #c2410c 100%)",o="#0f172a",n=t?"#10b981":"#ef4444",i=t?"PAID &amp; SUBMITTED":"ORDER NOT COMPLETED",l=t?"#059669":"#dc2626",s=t?"#ecfdf5":"#fef2f2",c=t?"#6ee7b7":"#fca5a5",h=t?"#4f46e5":"#ef4444",x=d(e.orderId),f=d(e.paymentMethod),m=/skrill/i.test(e.paymentMethod||""),u=Number(e.totalAmount||0).toFixed(2),v=d(e.customerName?.trim()||"Not provided"),g=(e.deliveryEmail||"").trim(),b=d(g||"Not provided"),y=(e.telegramUsername||"").trim(),w=y?le(y):null,E=d(e.customerCountry?.trim()||"Not specified"),k=se(e.orderPageUrl),$=d(k||e.orderPageUrl?.trim()||M),I=(e.txHash||"").trim(),S=(e.orderNotes||"").trim(),B=d(e.timestamp),j=e.discountLabel?d(e.discountLabel):"",ne=e.items.map((p,N)=>{const A=N%2===0?"#ffffff":"#f8fafc",O=d(p.name||"Service"),_=p.variant?d(p.variant):"",D=Number(p.quantity)||1,P=Number(p.price||0).toFixed(2);return`
        <tr style="background-color:${A};">
          <td style="padding:9px 12px;border-bottom:1px solid #e2e8f0;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;font-size:13px;vertical-align:middle;">
            <span style="font-weight:800;color:#1e1b4b;line-height:1.3;">${O}</span>
            ${_?`<br /><span style="display:inline-block;margin-top:4px;padding:2px 8px;border-radius:999px;background-color:#f3e8ff;border:1px solid #c084fc;color:#7e22ce;font-size:11px;font-weight:800;">${_}</span>`:""}
          </td>
          <td align="center" style="padding:9px 8px;border-bottom:1px solid #e2e8f0;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;font-size:12px;white-space:nowrap;vertical-align:middle;">
            <span style="display:inline-block;padding:3px 9px;border-radius:999px;background-color:#dbeafe;border:1px solid #60a5fa;color:#1d4ed8;font-weight:900;">&times;${D}</span>
          </td>
          <td align="right" style="padding:9px 12px;border-bottom:1px solid #e2e8f0;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;font-size:13px;font-weight:900;color:${l};white-space:nowrap;vertical-align:middle;">
            $${P}
          </td>
        </tr>`}).join(""),ie=(p,N,A,O,_,D,P=!1)=>`
    <tr>
      <td style="padding:7px 10px;width:130px;white-space:nowrap;font-size:11px;font-weight:800;color:${N};text-transform:uppercase;letter-spacing:0.4px;vertical-align:middle;${P?"":"border-bottom:1px solid #e2e8f0;"}">
        ${p}
      </td>
      <td style="padding:7px 10px;font-size:12px;vertical-align:middle;${P?"":"border-bottom:1px solid #e2e8f0;"}">
        <span style="display:inline-block;padding:4px 10px;border-radius:8px;background-color:${O};border:1px solid ${_};color:${D};font-weight:800;line-height:1.35;word-break:break-word;">
          ${A}
        </span>
      </td>
    </tr>`,T=[{label:"Customer",labelColor:"#1d4ed8",valueHtml:v,pillBg:"#dbeafe",pillBorder:"#60a5fa",pillText:"#1e3a8a"},{label:"Delivery Email",labelColor:"#0369a1",valueHtml:g&&g.includes("@")?`<a href="mailto:${b}" style="color:#075985;text-decoration:none;font-weight:800;">${b}</a>`:b,pillBg:"#e0f2fe",pillBorder:"#38bdf8",pillText:"#075985"}];y&&T.push({label:"Telegram",labelColor:"#0e7490",valueHtml:w?`<a href="${d(w)}" style="color:#155e75;text-decoration:none;font-weight:800;">${d(y)}</a>`:d(y),pillBg:"#cffafe",pillBorder:"#22d3ee",pillText:"#155e75"}),T.push({label:"Country",labelColor:"#0f766e",valueHtml:E,pillBg:"#ccfbf1",pillBorder:"#2dd4bf",pillText:"#115e59"}),T.push({label:"Payment",labelColor:m?"#9d174d":"#b45309",valueHtml:f,pillBg:m?"#fce7f3":"#fef3c7",pillBorder:m?"#f472b6":"#fbbf24",pillText:m?"#831843":"#92400e"}),I&&T.push({label:"TxHash / Ref",labelColor:"#4338ca",valueHtml:`<span style="font-family:'SFMono-Regular',Consolas,'Liberation Mono',Menlo,monospace;">${d(I)}</span>`,pillBg:"#e0e7ff",pillBorder:"#818cf8",pillText:"#312e81"}),T.push({label:"Order Page URL",labelColor:"#6d28d9",valueHtml:k?`<a href="${d(k)}" style="color:#5b21b6;text-decoration:none;font-weight:800;">${$}</a>`:$,pillBg:"#ede9fe",pillBorder:"#a78bfa",pillText:"#5b21b6"}),S&&T.push({label:"Order Notes",labelColor:"#c2410c",valueHtml:d(S),pillBg:"#ffedd5",pillBorder:"#fb923c",pillText:"#9a3412"});const ae=T.map((p,N)=>ie(p.label,p.labelColor,p.valueHtml,p.pillBg,p.pillBorder,p.pillText,N===T.length-1)).join("");return`<!DOCTYPE html>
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
                            <img src="${q}" alt="BuyPvaGmail" width="28" height="28" style="display:inline-block;vertical-align:middle;border:0;outline:none;border-radius:6px;" />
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
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color:${s};border:1px solid ${c};border-radius:12px;">
                <tr>
                  <td style="padding:11px 14px;" valign="middle">
                    <div style="font-size:10px;font-weight:800;color:#475569;text-transform:uppercase;letter-spacing:0.5px;">
                      ${t?"Order ID":"Attempt Ref"}
                    </div>
                    <div style="font-size:16px;font-weight:900;color:#1d4ed8;margin-top:2px;font-family:'SFMono-Regular',Consolas,monospace;">
                      #${x}
                    </div>
                    <div style="font-size:10px;color:#475569;font-weight:600;margin-top:2px;">${B}</div>
                  </td>
                  <td align="right" style="padding:11px 14px;" valign="middle">
                    <div style="font-size:10px;font-weight:800;color:#475569;text-transform:uppercase;letter-spacing:0.5px;">
                      ${t?"Total Paid":"Amount Unpaid"}
                    </div>
                    <div style="font-size:22px;font-weight:900;color:${l};margin-top:2px;line-height:1.1;">
                      $${u} <span style="font-size:11px;font-weight:800;">USD</span>
                    </div>
                    ${j?`<div style="display:inline-block;margin-top:4px;padding:2px 8px;border-radius:999px;background-color:#d1fae5;border:1px solid #34d399;color:#065f46;font-size:10px;font-weight:800;">${j}</div>`:""}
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
                    <th align="left" style="padding:8px 12px;font-size:10px;font-weight:800;color:#ffffff;text-transform:uppercase;letter-spacing:0.5px;">Product &amp; Variant</th>
                    <th align="center" style="padding:8px 8px;font-size:10px;font-weight:800;color:#ffffff;text-transform:uppercase;letter-spacing:0.5px;">Qty</th>
                    <th align="right" style="padding:8px 12px;font-size:10px;font-weight:800;color:#ffffff;text-transform:uppercase;letter-spacing:0.5px;">Price</th>
                  </tr>
                </thead>
                <tbody>
                  ${ne}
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
                ${ae}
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
</html>`}function de(e){const t=d(e.name),r=(e.email||"").trim(),o=d(r||"Not provided"),n=d(e.topic||"General Inquiry"),i=d(e.message||"").replace(/\n/g,"<br />"),l=(e.telegram||"").trim(),s=(e.orderId||"").trim(),c=d(e.timestamp);return`<!DOCTYPE html>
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
                            <img src="${q}" alt="BuyPvaGmail" width="28" height="28" style="display:inline-block;vertical-align:middle;border:0;border-radius:6px;" />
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
                ${l?`<tr><td style="padding:6px 0;width:120px;font-size:12px;font-weight:700;color:#64748b;">TELEGRAM</td><td style="padding:6px 0;font-size:13px;font-weight:700;color:#0284c7;">${d(l)}</td></tr>`:""}
                ${s?`<tr><td style="padding:6px 0;width:120px;font-size:12px;font-weight:700;color:#64748b;">ORDER ID</td><td style="padding:6px 0;font-size:13px;font-weight:700;color:#0f172a;">${d(s)}</td></tr>`:""}
              </table>
              <div style="margin-top:14px;padding:14px 16px;border-radius:12px;background-color:#ffffff;border:1px solid #e2e8f0;font-size:13px;color:#1e293b;line-height:1.55;">
                ${i}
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
</html>`}const ce={VITE_EMAILJS_PUBLIC_KEY:"",VITE_EMAILJS_SERVICE_ID:"",VITE_EMAILJS_TEMPLATE_ID:""},F="onlinespay247@gmail.com",K=`https://formsubmit.co/ajax/${F}`,W=`https://formsubmit.co/${F}`,Q="/api/send-order-email",U="BuyPvaGmail",X=new Set(["image/png","image/jpeg","image/jpg","image/webp","image/gif","application/pdf"]),Z=4*1024*1024;function a(e,t=200){return e?String(e).replace(/[\r\n\t\u0000-\u001F\u007F]+/g," ").replace(/\s+/g," ").trim().slice(0,t):""}function C(e,t=2e3){return e?String(e).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g,"").trim().slice(0,t):""}function z(e){return e?/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(e.trim()):!1}function H(){return new Date().toLocaleString("en-US",{month:"short",day:"numeric",year:"numeric",hour:"numeric",minute:"2-digit",hour12:!0})}function ee(){return typeof window<"u"&&window.location?.href?a(window.location.href,500):"https://buypvagmail.com/"}function te(e){return e.map(t=>{const r=a(t.product?.name||"Service Product",140),o=a(t.packageName||t.selectedVariant||"",120),n=o&&o.toLowerCase()!==r.toLowerCase()?o.replace(r,"").replace(/^\s*[-–(]\s*/,"").replace(/\)\s*$/,"").trim()||o:void 0;return{name:r,variant:n,quantity:Number(t.quantity)||1,price:Number(t.totalPrice||0)}})}function oe(e){return e.map((t,r)=>{const o=t.variant?` (${t.variant})`:"";return`${r+1}. ${t.name}${o} x${t.quantity} — $${t.price.toFixed(2)}`}).join(`
`)}function pe(e){return new Promise(t=>{try{const r=new FileReader;r.onload=()=>{const o=typeof r.result=="string"?r.result:"",n=o.indexOf(",");t(n>=0?o.slice(n+1):o||null)},r.onerror=()=>t(null),r.readAsDataURL(e)}catch{t(null)}})}let J=!1;async function R(e,t){if(typeof window>"u"||J)return!1;const r=typeof AbortController<"u"?new AbortController:null,o=r?window.setTimeout(()=>r.abort(),1500):null;try{const n=await fetch(Q,{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify(e),keepalive:!!t?.keepalive,signal:r?.signal});return n.status===404||n.status===405||n.status===503?(J=!0,!1):n.ok?!!(await n.json().catch(()=>null))?.ok:!1}catch{return!1}finally{o!==null&&window.clearTimeout(o)}}async function L(e){const t=ce||{},r=t.VITE_EMAILJS_SERVICE_ID?.trim(),o=t.VITE_EMAILJS_TEMPLATE_ID?.trim(),n=t.VITE_EMAILJS_PUBLIC_KEY?.trim();if(!r||!o||!n)return!1;try{return(await fetch("https://api.emailjs.com/api/v1.0/email/send",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({service_id:r,template_id:o,user_id:n,template_params:{to_email:F,subject:e.subject,html_body:e.htmlBody,reply_to:e.replyTo||"",order_id:e.orderId||""}}),keepalive:!!e.keepalive})).ok}catch{return!1}}function re(e,t,r){try{const o=JSON.parse(e);if(o?.success==="true"||o?.success===!0)return{ok:!0};const i=typeof o?.message=="string"?o.message:`FormSubmit rejected request (HTTP ${r})`;return{ok:!1,needsActivation:/activat/i.test(i),error:i}}catch{return{ok:!1,error:t?"Unexpected non-JSON response from email relay":`HTTP ${r}`}}}function G(e){if(typeof document>"u"||!document.body)return!1;try{const t=`bpg_email_relay_${Date.now()}_${Math.floor(Math.random()*1e4)}`,r=document.createElement("iframe");r.name=t,r.style.display="none",r.setAttribute("aria-hidden","true"),r.tabIndex=-1;const o=document.createElement("form");return o.method="POST",o.action=W,o.target=t,o.style.display="none",Object.entries(e).forEach(([n,i])=>{if(i==null)return;const l=document.createElement("input");l.type="hidden",l.name=n,l.value=String(i),o.appendChild(l)}),document.body.appendChild(r),document.body.appendChild(o),o.submit(),o.remove(),window.setTimeout(()=>{r.remove()},15e3),!0}catch{return!1}}async function V(e,t){const r=new URLSearchParams;Object.entries(e).forEach(([o,n])=>{n!=null&&r.append(o,String(n))});try{const o=await fetch(K,{method:"POST",headers:{Accept:"application/json","Content-Type":"application/x-www-form-urlencoded;charset=UTF-8"},body:r.toString(),keepalive:!!t?.keepalive}),n=await o.text().catch(()=>""),i=re(n,o.ok,o.status);return i.ok?i:G(e)?{ok:!0,needsActivation:i.needsActivation,error:i.error}:i}catch(o){return G(e)?{ok:!0}:{ok:!1,error:o instanceof Error?o.message:"Network error while dispatching email"}}}function fe(e,t){try{return fetch(Q,{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify(e),keepalive:!0}).then(async r=>{if(!(r.ok&&(await r.json().catch(()=>null))?.ok))throw new Error("fallback")}).catch(()=>{if(typeof navigator<"u"&&typeof navigator.sendBeacon=="function"){const r=new FormData;Object.entries(t).forEach(([o,n])=>{n!=null&&r.append(o,String(n))}),navigator.sendBeacon(W,r)}}),{ok:!0}}catch(r){return{ok:!1,error:r instanceof Error?r.message:"Unable to queue unload notification"}}}async function me(e,t){if(t instanceof File&&t.size>0&&t.size<=Z&&X.has(t.type.toLowerCase())&&t)try{const o=new FormData;Object.entries(e).forEach(([s,c])=>{c!=null&&o.append(s,String(c))}),o.append("attachment",t,a(t.name,120)||"payment-proof.png");const n=await fetch(K,{method:"POST",headers:{Accept:"application/json"},body:o}),i=await n.text().catch(()=>""),l=re(i,n.ok,n.status);if(l.ok)return l}catch{}return V(e,{keepalive:!0})}async function ue(e){const{order:t,items:r}=e,o=te(r),n=oe(o),i=H(),l=a(t.orderId,60),s=a(e.customerName||"Customer",120),c=a(e.deliveryEmail,160),h=z(c),x=Number(t.totalAmount||0).toFixed(2),f=a(e.paymentMethodSummary,140),m=a(t.txHash,200),u=a(e.telegramUsername,120),v=a(e.country,80)||"Not specified",g=C(e.orderNotes,800),b=ee(),y=e.couponCode&&e.discountPercent?`${a(e.couponCode,40)} (${Math.round(e.discountPercent*100)}% OFF)`:e.discountPercent&&e.discountPercent>0?`${Math.round(e.discountPercent*100)}% OFF`:void 0,w=a(`[${U}] New Order #${l} — $${x} USD (${f})`,180);let E;if(e.screenshotFile instanceof File&&e.screenshotFile.size>0&&e.screenshotFile.size<=Z&&X.has(e.screenshotFile.type.toLowerCase())){const B=await pe(e.screenshotFile);B&&(E={filename:a(e.screenshotFile.name,120)||"payment-proof.png",contentType:e.screenshotFile.type.toLowerCase(),base64:B})}if(await R({type:"completed",orderId:l,items:o,totalAmount:Number(t.totalAmount||0),discountLabel:y,paymentMethod:f,txHash:m,customerName:s,deliveryEmail:c,telegramUsername:u||void 0,customerCountry:v,orderPageUrl:b,orderNotes:g||void 0,attachment:E}))return{ok:!0};const $=Y({kind:"completed",orderId:l,items:o,totalAmount:Number(t.totalAmount||0),discountLabel:y,paymentMethod:f,txHash:m,customerName:s,deliveryEmail:c,telegramUsername:u||void 0,customerCountry:v,orderPageUrl:b,orderNotes:g||void 0,timestamp:i});if(await L({subject:w,htmlBody:$,replyTo:h?c:void 0,orderId:l}))return{ok:!0};const S={_subject:w,_template:"table",_captcha:"false",...h?{_replyto:c}:{},"Order ID":`#${l}`,Status:"PAID & SUBMITTED","Order Items":C(n,2e3),"Total Paid":y?`$${x} USD (${y})`:`$${x} USD`,"Payment Method":f,"TxHash / Ref ID":m,"Customer Name":s,"Delivery Email":c||"Not provided",Customer_Country:v,...u?{Telegram:u}:{},Order_Page_URL:b,...g?{Notes:g}:{}};return me(S,e.screenshotFile)}async function ge(e,t){const r=te(e.items),o=oe(r),n=H(),i=a(e.attemptId,60)||`BPG-UNPAID-${Math.floor(1e5+Math.random()*9e5)}`,l=a(e.customerName,120),s=a(e.deliveryEmail,160),c=z(s),h=Number(e.totalAmount||0).toFixed(2),x=a(e.paymentMethodSummary,140),f=a(e.telegramUsername,120),m=a(e.country,80)||"Not specified",u=C(e.orderNotes,800),v=a(e.txHash,200),g=ee(),b=e.couponCode&&e.discountPercent?`${a(e.couponCode,40)} (${Math.round(e.discountPercent*100)}% OFF)`:e.discountPercent&&e.discountPercent>0?`${Math.round(e.discountPercent*100)}% OFF`:void 0,w=a(`[${U}] Order Not Completed #${i} — $${h} USD (${l||(c?s:"Guest")})`,180),E={type:"incomplete",orderId:i,items:r,totalAmount:Number(e.totalAmount||0),discountLabel:b,paymentMethod:x,txHash:v||void 0,customerName:l||void 0,deliveryEmail:s||void 0,telegramUsername:f||void 0,customerCountry:m,orderPageUrl:g,orderNotes:u||void 0},k={_subject:w,_template:"table",_captcha:"false",...c?{_replyto:s}:{},"Order Ref":`#${i}`,Status:"ORDER NOT COMPLETED (Payment Cancelled / Unpaid)","Selected Items":C(o,2e3),"Total Unpaid":b?`$${h} USD (${b})`:`$${h} USD`,"Payment Method":x,"Customer Name":l||"Not provided","Delivery Email":s||"Not provided",Customer_Country:m,...f?{Telegram:f}:{},...v?{"TxHash / Ref ID":v}:{},Order_Page_URL:g,...u?{Notes:u}:{}};if(t?.preferBeacon)return fe(E,k);if(await R(E,{keepalive:!0}))return{ok:!0};const I=Y({kind:"incomplete",orderId:i,items:r,totalAmount:Number(e.totalAmount||0),discountLabel:b,paymentMethod:x,txHash:v||void 0,customerName:l||void 0,deliveryEmail:s||void 0,telegramUsername:f||void 0,customerCountry:m,orderPageUrl:g,orderNotes:u||void 0,timestamp:n});return await L({subject:w,htmlBody:I,replyTo:c?s:void 0,orderId:i,keepalive:!0})?{ok:!0}:V(k,{keepalive:!0})}async function be(e){const t=H(),r=a(e.name,120)||"Visitor",o=a(e.email,160),n=z(o),i=a(e.topic||"General Inquiry",140),l=a(e.telegram,120),s=a(e.orderId,80),c=C(e.message,2e3),h=a(`[${U}] Inquiry: ${i} — ${r}`,180);if(await R({type:"contact",formSource:a(e.formSource||"Website Form",100),name:r,email:o,topic:i,message:c,telegram:l||void 0,orderId:s||void 0}))return{ok:!0};const f=de({formSource:a(e.formSource||"Website Form",100),name:r,email:o,topic:i,message:c,telegram:l||void 0,orderId:s||void 0,timestamp:t});if(await L({subject:h,htmlBody:f,replyTo:n?o:void 0,orderId:s||void 0}))return{ok:!0};const u={_subject:h,_template:"table",_captcha:"false",...n?{_replyto:o}:{},Sender:r,Email:o||"Not provided",Topic:i,...l?{Telegram:l}:{},...s?{"Order ID":s}:{},Message:c};return V(u)}export{ue as a,ge as b,be as s};
