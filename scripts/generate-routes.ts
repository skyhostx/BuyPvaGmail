import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { detailedServicesData, type DetailedServiceInfo } from '../src/data/servicesData.ts';
import { servicesSeoDatabase } from '../src/data/serviceSeoContent.ts';
import { getProductFullUrl, getProductPath, getProductSeoTitle, getServiceSlug } from '../src/utils/urlHelpers.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');
const distDir = path.resolve(rootDir, 'dist');
const publicDir = path.resolve(rootDir, 'public');

const SITE_ORIGIN = 'https://buypvagmail.com';
const BUILD_LASTMOD = new Date().toISOString().replace(/\.\d{3}Z$/, '+00:00');
const BUILD_DATE = BUILD_LASTMOD.slice(0, 10);

if (!fs.existsSync(distDir)) {
  console.error('❌ dist/ directory not found. Please run vite build first.');
  process.exit(1);
}

const templatePath = path.join(distDir, 'index.html');
if (!fs.existsSync(templatePath)) {
  console.error('❌ dist/index.html not found.');
  process.exit(1);
}

const baseTemplate = fs.readFileSync(templatePath, 'utf8');

function escapeHtml(value: unknown): string {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

interface ParsedBlogGuide {
  id: string;
  title: string;
  slug: string;
  category: string;
  readTime: string;
  date: string;
  excerpt: string;
  tags: string[];
  image: string;
  productId?: string;
  productName?: string;
  productUrl?: string;
  content: string[];
}

function loadBlogGuides(): ParsedBlogGuide[] {
  const blogDataPath = path.join(rootDir, 'src', 'data', 'blogData.ts');
  const raw = fs.readFileSync(blogDataPath, 'utf8');
  const arrayStart = raw.indexOf('export const blogGuides');
  const bracketStart = raw.indexOf('[', arrayStart);
  const bracketEnd = raw.indexOf('\n];', bracketStart);
  if (bracketStart < 0 || bracketEnd < 0) {
    throw new Error('Failed to parse src/data/blogData.ts');
  }
  const body = raw.slice(bracketStart, bracketEnd + 2);
  const publicBlogImages: Record<string, string> = {
    usaGmail: `${SITE_ORIGIN}/images/blog/blog_usa_gmail.webp`,
    pvaSim: `${SITE_ORIGIN}/images/blog/blog_pva_sim.webp`,
    freshBulk: `${SITE_ORIGIN}/images/blog/blog_fresh_bulk.webp`,
    agedGmail: `${SITE_ORIGIN}/images/blog/blog_aged_gmail.webp`,
    googleReviews: `${SITE_ORIGIN}/images/blog/blog_google_reviews.webp`,
    googleAds: `${SITE_ORIGIN}/images/blog/blog_google_ads.webp`,
    smtpServers: `${SITE_ORIGIN}/images/blog/blog_smtp_servers.webp`,
    brevoSmtp: `${SITE_ORIGIN}/images/blog/blog_brevo_smtp.webp`,
    dedicatedRelay: `${SITE_ORIGIN}/images/blog/blog_dedicated_relay.webp`,
  };
  const fn = new Function('BLOG_IMAGES', `return (${body});`);
  return fn(publicBlogImages) as ParsedBlogGuide[];
}

const blogGuides = loadBlogGuides();

function parseBlogDateIso(dateStr: string): string {
  const parsed = Date.parse(dateStr);
  if (Number.isNaN(parsed)) return BUILD_DATE;
  return new Date(parsed).toISOString().slice(0, 10);
}

function renderSiteHeader(): string {
  return `
      <header style="max-width:1200px;margin:0 auto 32px auto;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:16px;border-bottom:1px solid #1e293b;padding-bottom:16px;">
        <a href="${SITE_ORIGIN}/" style="color:#ffffff;text-decoration:none;font-size:22px;font-weight:900;">BuyPva<span style="color:#ef4444;">Gmail</span></a>
        <nav aria-label="Primary Navigation" style="display:flex;flex-wrap:wrap;gap:16px;font-size:14px;font-weight:600;">
          <a href="${SITE_ORIGIN}/" style="color:#94a3b8;text-decoration:none;">Home</a>
          <a href="${SITE_ORIGIN}/gmail/" style="color:#94a3b8;text-decoration:none;">Gmail Accounts</a>
          <a href="${SITE_ORIGIN}/smtp/" style="color:#94a3b8;text-decoration:none;">SMTP Accounts</a>
          <a href="${SITE_ORIGIN}/review/" style="color:#94a3b8;text-decoration:none;">Review Services</a>
          <a href="${SITE_ORIGIN}/smm/" style="color:#94a3b8;text-decoration:none;">SMM Services</a>
          <a href="${SITE_ORIGIN}/account/" style="color:#94a3b8;text-decoration:none;">Verified Accounts</a>
          <a href="${SITE_ORIGIN}/pricing/" style="color:#94a3b8;text-decoration:none;">Wholesale Pricing</a>
          <a href="${SITE_ORIGIN}/blog/" style="color:#94a3b8;text-decoration:none;">Guides</a>
          <a href="${SITE_ORIGIN}/warranty/" style="color:#94a3b8;text-decoration:none;">7-Day Warranty</a>
        </nav>
      </header>`;
}

function renderSiteFooter(): string {
  return `
      <footer style="max-width:1200px;margin:50px auto 0 auto;padding-top:32px;border-top:1px solid #1e293b;font-size:13px;color:#94a3b8;">
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:24px;margin-bottom:32px;">
          <div>
            <h3 style="color:#ffffff;font-size:14px;font-weight:700;margin-bottom:12px;">Product Categories</h3>
            <ul style="list-style:none;padding:0;margin:0;line-height:2;">
              <li><a href="${SITE_ORIGIN}/gmail/" style="color:#94a3b8;text-decoration:none;">Gmail Accounts</a></li>
              <li><a href="${SITE_ORIGIN}/smtp/" style="color:#94a3b8;text-decoration:none;">SMTP Accounts</a></li>
              <li><a href="${SITE_ORIGIN}/review/" style="color:#94a3b8;text-decoration:none;">Review Services</a></li>
              <li><a href="${SITE_ORIGIN}/smm/" style="color:#94a3b8;text-decoration:none;">SMM Services</a></li>
              <li><a href="${SITE_ORIGIN}/account/" style="color:#94a3b8;text-decoration:none;">Verified Accounts</a></li>
            </ul>
          </div>
          <div>
            <h3 style="color:#ffffff;font-size:14px;font-weight:700;margin-bottom:12px;">Resources &amp; Company</h3>
            <ul style="list-style:none;padding:0;margin:0;line-height:2;">
              <li><a href="${SITE_ORIGIN}/pricing/" style="color:#94a3b8;text-decoration:none;">Wholesale Pricing</a></li>
              <li><a href="${SITE_ORIGIN}/blog/" style="color:#94a3b8;text-decoration:none;">Warmup Guides &amp; Blog</a></li>
              <li><a href="${SITE_ORIGIN}/faq/" style="color:#94a3b8;text-decoration:none;">FAQ</a></li>
              <li><a href="${SITE_ORIGIN}/about/" style="color:#94a3b8;text-decoration:none;">About Us</a></li>
              <li><a href="${SITE_ORIGIN}/contact/" style="color:#94a3b8;text-decoration:none;">Contact 24/7 Support</a></li>
            </ul>
          </div>
          <div>
            <h3 style="color:#ffffff;font-size:14px;font-weight:700;margin-bottom:12px;">Trust &amp; Legal Policies</h3>
            <ul style="list-style:none;padding:0;margin:0;line-height:2;">
              <li><a href="${SITE_ORIGIN}/warranty/" style="color:#94a3b8;text-decoration:none;">7-Day Replacement Policy</a></li>
              <li><a href="${SITE_ORIGIN}/terms/" style="color:#94a3b8;text-decoration:none;">Terms of Service</a></li>
              <li><a href="${SITE_ORIGIN}/privacy/" style="color:#94a3b8;text-decoration:none;">Privacy Policy</a></li>
              <li><a href="${SITE_ORIGIN}/sitemap/" style="color:#94a3b8;text-decoration:none;">HTML Sitemap</a></li>
            </ul>
          </div>
        </div>
        <div style="border-top:1px solid #1e293b;padding-top:16px;text-align:center;font-size:12px;color:#64748b;">
          &copy; 2026 BuyPvaGmail.com. All rights reserved. 100% Phone Verified &amp; Aged Accounts Marketplace.
        </div>
      </footer>`;
}

function getBaseOrgAndWebsiteNodes(): Record<string, unknown>[] {
  return [
    {
      '@type': 'WebSite',
      '@id': `${SITE_ORIGIN}/#website`,
      url: `${SITE_ORIGIN}/`,
      name: 'BuyPvaGmail',
      publisher: { '@id': `${SITE_ORIGIN}/#organization` },
      inLanguage: 'en-US',
    },
    {
      '@type': 'Organization',
      '@id': `${SITE_ORIGIN}/#organization`,
      name: 'BuyPvaGmail',
      url: `${SITE_ORIGIN}/`,
      logo: {
        '@type': 'ImageObject',
        url: `${SITE_ORIGIN}/logo.png`,
        width: '512',
        height: '512',
      },
      sameAs: ['https://t.me/BuyPvaGmail', 'https://wa.me/12534080049'],
    },
  ];
}

function generateHtml(options: {
  title: string;
  description: string;
  canonical: string;
  robots?: string;
  ogType?: string;
  ogImage?: string;
  schemaGraph?: Record<string, unknown>[];
  bodyContent: string;
}): string {
  let html = baseTemplate;

  const safeTitle = escapeHtml(options.title);
  const safeDesc = escapeHtml(options.description);
  const safeCanonical = escapeHtml(options.canonical);
  const robots = options.robots || 'index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1';
  const ogType = options.ogType || 'website';
  const ogImage = escapeHtml(options.ogImage || `${SITE_ORIGIN}/og-preview.png`);

  html = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${safeTitle}</title>`);
  html = html.replace(
    /<meta\s+name=["']title["']\s+content=["'][\s\S]*?["']\s*\/?>/i,
    `<meta name="title" content="${safeTitle}" />`
  );
  html = html.replace(
    /<meta\s+name=["']description["']\s+content=["'][\s\S]*?["']\s*\/?>/i,
    `<meta name="description" content="${safeDesc}" />`
  );
  html = html.replace(
    /<link\s+rel=["']canonical["']\s+href=["'][\s\S]*?["']\s*\/?>/i,
    `<link rel="canonical" href="${safeCanonical}" />`
  );
  html = html.replace(
    /<meta\s+name=["']robots["']\s+content=["'][\s\S]*?["']\s*\/?>/i,
    `<meta name="robots" content="${robots}" />`
  );
  html = html.replace(
    /<meta\s+name=["']googlebot["']\s+content=["'][\s\S]*?["']\s*\/?>/i,
    `<meta name="googlebot" content="${robots}" />`
  );
  html = html.replace(
    /<meta\s+name=["']bingbot["']\s+content=["'][\s\S]*?["']\s*\/?>/i,
    `<meta name="bingbot" content="${robots}" />`
  );
  html = html.replace(
    /<meta\s+property=["']og:type["']\s+content=["'][\s\S]*?["']\s*\/?>/i,
    `<meta property="og:type" content="${ogType}" />`
  );
  html = html.replace(
    /<meta\s+property=["']og:title["']\s+content=["'][\s\S]*?["']\s*\/?>/i,
    `<meta property="og:title" content="${safeTitle}" />`
  );
  html = html.replace(
    /<meta\s+property=["']og:description["']\s+content=["'][\s\S]*?["']\s*\/?>/i,
    `<meta property="og:description" content="${safeDesc}" />`
  );
  html = html.replace(
    /<meta\s+property=["']og:url["']\s+content=["'][\s\S]*?["']\s*\/?>/i,
    `<meta property="og:url" content="${safeCanonical}" />`
  );
  html = html.replace(
    /<meta\s+property=["']og:image["']\s+content=["'][\s\S]*?["']\s*\/?>/i,
    `<meta property="og:image" content="${ogImage}" />`
  );
  html = html.replace(
    /<meta\s+name=["']twitter:title["']\s+content=["'][\s\S]*?["']\s*\/?>/i,
    `<meta name="twitter:title" content="${safeTitle}" />`
  );
  html = html.replace(
    /<meta\s+name=["']twitter:description["']\s+content=["'][\s\S]*?["']\s*\/?>/i,
    `<meta name="twitter:description" content="${safeDesc}" />`
  );
  html = html.replace(
    /<meta\s+name=["']twitter:url["']\s+content=["'][\s\S]*?["']\s*\/?>/i,
    `<meta name="twitter:url" content="${safeCanonical}" />`
  );
  html = html.replace(
    /<meta\s+name=["']twitter:image["']\s+content=["'][\s\S]*?["']\s*\/?>/i,
    `<meta name="twitter:image" content="${ogImage}" />`
  );

  // Replace the homepage-only JSON-LD graph with clean page-specific structured data
  const pageSchemaPayload = {
    '@context': 'https://schema.org',
    '@graph': [...getBaseOrgAndWebsiteNodes(), ...(options.schemaGraph || [])],
  };
  const schemaScript = `<!-- PAGE_SCHEMA -->\n    <script type="application/ld+json">\n${JSON.stringify(
    pageSchemaPayload,
    null,
    2
  )}\n    </script>`;

  if (/<!-- HOMEPAGE_SCHEMA_START -->[\s\S]*?<!-- HOMEPAGE_SCHEMA_END -->/i.test(html)) {
    html = html.replace(/<!-- HOMEPAGE_SCHEMA_START -->[\s\S]*?<!-- HOMEPAGE_SCHEMA_END -->/i, schemaScript);
  } else {
    html = html.replace('</head>', `${schemaScript}\n  </head>`);
  }

  // Replace fallback body inside #root with rich route-specific semantic HTML
  html = html.replace(
    /<div id="root">[\s\S]*?<\/div>\s*<noscript>/i,
    `<div id="root">${options.bodyContent}</div>\n    <noscript>`
  );

  return html;
}

function generateRedirectConsolidationHtml(targetCanonical: string, title: string): string {
  const safeTarget = escapeHtml(targetCanonical);
  const safeTitle = escapeHtml(title);
  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${safeTitle}</title>
    <meta name="robots" content="noindex, follow" />
    <link rel="canonical" href="${safeTarget}" />
    <meta http-equiv="refresh" content="0;url=${safeTarget}" />
    <script>window.location.replace(${JSON.stringify(targetCanonical)});</script>
  </head>
  <body style="background:#020617;color:#f8fafc;font-family:system-ui,sans-serif;padding:40px;text-align:center;">
    <p>Redirecting to <a href="${safeTarget}" style="color:#60a5fa;">${safeTarget}</a>...</p>
  </body>
</html>`;
}

function getCategoryMeta(cat: string): {
  path: string;
  label: string;
  title: string;
  description: string;
  heading: string;
  subheading: string;
} {
  switch (cat) {
    case 'smtp':
      return {
        path: 'smtp',
        label: 'SMTP Accounts',
        title: 'Buy SMTP Accounts (Mailgun, Brevo & Dedicated Relay) | BuyPvaGmail',
        description:
          'Buy pre-warmed high-deliverability SMTP accounts (Mailgun, Brevo & Dedicated Relays). 50k to 200k monthly sending limits, clean dedicated IPs, and SPF/DKIM/DMARC configured.',
        heading: 'Buy Enterprise SMTP Sending Accounts',
        subheading:
          'Pre-warmed Mailgun, Brevo, and dedicated MTA SMTP relays with authenticated SPF, DKIM, DMARC, and clean dedicated IPs.',
      };
    case 'review':
      return {
        path: 'review',
        label: 'Review Services',
        title: 'Buy Google & Trustpilot Reviews (Sticky Local Guide) | BuyPvaGmail',
        description:
          'Buy permanent non-drop Google Maps and Trustpilot reviews from aged Local Guide profiles on residential IPs. Natural drip pacing and 7-day replacement guarantee.',
        heading: 'Buy Verified Google & Trustpilot Reviews',
        subheading:
          'Sticky, non-drop business reviews posted manually from aged Local Guide and verified profiles with geo-targeted residential IPs.',
      };
    case 'smm':
      return {
        path: 'smm',
        label: 'SMM Services',
        title: 'Buy SMM Services (Instagram, YouTube, TikTok & Facebook) | BuyPvaGmail',
        description:
          'High-retention SMM growth packs for Instagram followers, YouTube monetization subscribers & watch hours, TikTok Live followers, and Facebook Page likes with refill warranty.',
        heading: 'Buy High-Retention SMM Growth Services',
        subheading:
          'Monetization-safe YouTube watch hours, real-retention Instagram followers, TikTok Live packs, and Facebook Page engagement.',
      };
    case 'account':
      return {
        path: 'account',
        label: 'Verified Accounts',
        title: 'Buy Verified Accounts (Google Voice, LinkedIn, FB & IG) | BuyPvaGmail',
        description:
          'Order USA verified Google Voice numbers, outreach-ready aged LinkedIn profiles (50+ to 500+ connections), and aged Facebook & Instagram PVA accounts with 2FA & cookies.',
        heading: 'Buy Verified Social & Business Accounts',
        subheading:
          'USA Google Voice numbers, aged LinkedIn profiles for B2B outreach, and aged Facebook & Instagram PVA accounts with 2FA keys.',
      };
    default:
      return {
        path: 'gmail',
        label: 'Gmail Accounts',
        title: 'Buy PVA & Aged Gmail Accounts Catalog (USA & 2008–2025) | BuyPvaGmail',
        description:
          'Browse our complete catalog of phone-verified (PVA) and aged Gmail accounts (2008–2025). USA carrier SIM, global mixed, Google Ads, and Google Maps review profiles.',
        heading: 'Verified PVA & Aged Gmail Accounts Catalog',
        subheading:
          '100% physical carrier SIM-verified USA, fresh PVA, and 2008–2025 aged Gmail accounts with 2FA TOTP keys, recovery email, and 7-day replacement guarantee.',
      };
  }
}

function getProductCategory(product: DetailedServiceInfo): string {
  const p = getProductPath(product);
  return p.split('/').filter(Boolean)[0] || 'gmail';
}

function renderProductCardsGrid(products: DetailedServiceInfo[]): string {
  return `<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(290px,1fr));gap:20px;margin-top:24px;">
${products
  .map((product) => {
    const url = getProductFullUrl(product);
    const minPkgPrice =
      product.packages && product.packages.length > 0
        ? Math.min(...product.packages.map((p) => p.price))
        : product.unitPrice;
    const featuresPreview = (product.features || []).slice(0, 3);
    return `  <article style="background:#0f172a;border:1px solid #1e293b;border-radius:16px;padding:22px;">
    <h3 style="font-size:18px;font-weight:800;color:#ffffff;margin:0 0 8px 0;">
      <a href="${escapeHtml(url)}" style="color:#60a5fa;text-decoration:none;">${escapeHtml(product.name)}</a>
    </h3>
    <p style="font-size:13px;color:#94a3b8;line-height:1.6;margin:0 0 12px 0;">${escapeHtml(product.shortDesc || product.shortDescription)}</p>
    ${
      featuresPreview.length > 0
        ? `<ul style="margin:0 0 14px 18px;padding:0;font-size:12px;color:#cbd5e1;line-height:1.7;">${featuresPreview
            .map((f) => `<li>${escapeHtml(f)}</li>`)
            .join('')}</ul>`
        : ''
    }
    <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;margin-top:12px;">
      <span style="font-size:15px;font-weight:800;color:#10b981;">From $${minPkgPrice.toFixed(2)} USD</span>
      <a href="${escapeHtml(url)}" style="font-size:13px;font-weight:700;color:#38bdf8;text-decoration:underline;">View Packages &rarr;</a>
    </div>
  </article>`;
  })
  .join('\n')}
</div>`;
}

function renderProductRichBody(product: DetailedServiceInfo, canonical: string): string {
  const cat = getProductCategory(product);
  const catMeta = getCategoryMeta(cat);
  const catUrl = `${SITE_ORIGIN}/${catMeta.path}/`;
  const seoData = servicesSeoDatabase[product.id];
  const relatedProducts = detailedServicesData
    .filter((p) => getProductCategory(p) === cat && p.id !== product.id)
    .slice(0, 4);
  const relatedGuides = blogGuides
    .filter((g) => g.productId === product.id || g.productUrl === getProductPath(product))
    .slice(0, 3);

  const packagesTableRows = (product.packages || [])
    .map(
      (pkg) => `<tr>
        <td style="padding:12px;border-bottom:1px solid #1e293b;color:#f8fafc;font-weight:700;">${escapeHtml(pkg.name)}</td>
        <td style="padding:12px;border-bottom:1px solid #1e293b;color:#cbd5e1;">${pkg.quantity}</td>
        <td style="padding:12px;border-bottom:1px solid #1e293b;color:#10b981;font-weight:800;">$${pkg.price.toFixed(2)} USD</td>
        <td style="padding:12px;border-bottom:1px solid #1e293b;color:#94a3b8;">${escapeHtml((pkg.features || []).slice(0, 2).join(' • '))}</td>
      </tr>`
    )
    .join('\n');

  const variantsListHtml =
    product.variants && product.variants.length > 0
      ? `<section style="margin:32px 0;">
          <h2 style="font-size:22px;font-weight:800;color:#ffffff;margin-bottom:14px;">Available Tiers &amp; Options</h2>
          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:16px;">
            ${product.variants
              .map(
                (v) => `<div style="background:#0f172a;border:1px solid #1e293b;border-radius:12px;padding:16px;">
                  <h3 style="font-size:15px;font-weight:800;color:#ffffff;margin:0 0 6px 0;">${escapeHtml(v.name)}</h3>
                  <p style="font-size:13px;color:#94a3b8;margin:0 0 8px 0;line-height:1.5;">${escapeHtml(v.description || '')}</p>
                  <div style="font-size:14px;font-weight:800;color:#10b981;">$${v.unitPrice.toFixed(2)} USD</div>
                </div>`
              )
              .join('\n')}
          </div>
        </section>`
      : '';

  const seoSectionsHtml = seoData
    ? `<section style="margin:36px 0;">
        <h2 style="font-size:24px;font-weight:900;color:#ffffff;margin-bottom:16px;">${escapeHtml(seoData.title)}</h2>
        ${seoData.sections
          .map(
            (sec) => `<article style="margin-bottom:24px;background:#0b1120;border:1px solid #1e293b;border-radius:14px;padding:22px;">
              <h3 style="font-size:19px;font-weight:800;color:#f8fafc;margin:0 0 8px 0;">${escapeHtml(sec.heading)}</h3>
              ${sec.subheading ? `<p style="font-size:13px;color:#60a5fa;font-weight:600;margin:0 0 12px 0;">${escapeHtml(sec.subheading)}</p>` : ''}
              ${sec.paragraphs.map((p) => `<p style="font-size:14px;color:#cbd5e1;line-height:1.75;margin:0 0 12px 0;">${escapeHtml(p)}</p>`).join('')}
              ${
                sec.bulletPoints && sec.bulletPoints.length > 0
                  ? `<ul style="margin:12px 0 0 20px;color:#cbd5e1;font-size:14px;line-height:1.8;">${sec.bulletPoints
                      .map((bp) => `<li>${escapeHtml(bp)}</li>`)
                      .join('')}</ul>`
                  : ''
              }
            </article>`
          )
          .join('\n')}
      </section>`
    : '';

  const faqHtml =
    seoData && seoData.faqItems.length > 0
      ? `<section style="margin:36px 0;background:#0b1120;border:1px solid #1e293b;border-radius:16px;padding:24px;">
          <h2 style="font-size:22px;font-weight:800;color:#ffffff;margin:0 0 16px 0;">Frequently Asked Questions About ${escapeHtml(product.name)}</h2>
          ${seoData.faqItems
            .map(
              (f) => `<div style="margin-bottom:16px;padding-bottom:16px;border-bottom:1px solid #1e293b;">
                <h3 style="font-size:16px;font-weight:700;color:#60a5fa;margin:0 0 6px 0;">${escapeHtml(f.question)}</h3>
                <p style="font-size:14px;color:#cbd5e1;line-height:1.65;margin:0;">${escapeHtml(f.answer)}</p>
              </div>`
            )
            .join('\n')}
        </section>`
      : '';

  const minPrice =
    product.packages && product.packages.length > 0
      ? Math.min(...product.packages.map((p) => p.price))
      : product.unitPrice;

  return `
    <div id="initial-page-loader" style="min-height:100vh;background:#020617;color:#f8fafc;font-family:system-ui,-apple-system,sans-serif;padding:24px;">
      ${renderSiteHeader()}
      <main style="max-width:1100px;margin:0 auto;">
        <nav aria-label="Breadcrumb" style="font-size:13px;color:#94a3b8;margin-bottom:16px;">
          <a href="${SITE_ORIGIN}/" style="color:#60a5fa;text-decoration:none;">Home</a> /
          <a href="${escapeHtml(catUrl)}" style="color:#60a5fa;text-decoration:none;">${escapeHtml(catMeta.label)}</a> /
          <span style="color:#e2e8f0;">${escapeHtml(product.name)}</span>
        </nav>

        <section style="margin-bottom:32px;">
          <h1 style="font-size:34px;font-weight:900;color:#ffffff;line-height:1.2;margin:0 0 12px 0;">${escapeHtml(product.name)}</h1>
          <p style="font-size:16px;color:#cbd5e1;line-height:1.7;margin:0 0 16px 0;">${escapeHtml(product.heroTagline || product.shortDesc)}</p>
          <p style="font-size:15px;color:#94a3b8;line-height:1.75;margin:0 0 24px 0;">${escapeHtml(product.longDescription || product.description)}</p>
          <div style="background:#0f172a;border:1px solid #1e293b;border-radius:16px;padding:24px;display:flex;flex-wrap:wrap;gap:20px;align-items:center;justify-content:space-between;">
            <div>
              <div style="font-size:12px;color:#94a3b8;text-transform:uppercase;font-weight:700;">Starting Package Price</div>
              <div style="font-size:28px;font-weight:900;color:#10b981;">$${minPrice.toFixed(2)} <span style="font-size:14px;color:#94a3b8;font-weight:500;">USD</span></div>
              <div style="font-size:13px;color:#60a5fa;margin-top:4px;">Instant Delivery • 100% Verified Quality • 7-Day Replacement Guarantee</div>
            </div>
            <a href="${escapeHtml(canonical)}" style="display:inline-block;padding:12px 28px;background:#ef4444;color:#ffffff;border-radius:10px;text-decoration:none;font-weight:800;font-size:15px;">Order ${escapeHtml(product.name)}</a>
          </div>
        </section>

        ${
          packagesTableRows
            ? `<section style="margin:32px 0;">
                <h2 style="font-size:22px;font-weight:800;color:#ffffff;margin-bottom:14px;">${escapeHtml(product.name)} Packages &amp; Wholesale Pricing</h2>
                <div style="overflow-x:auto;background:#0f172a;border:1px solid #1e293b;border-radius:14px;">
                  <table style="width:100%;border-collapse:collapse;font-size:14px;text-align:left;">
                    <thead>
                      <tr style="background:#1e293b;color:#f8fafc;">
                        <th style="padding:12px;">Package Name</th>
                        <th style="padding:12px;">Quantity</th>
                        <th style="padding:12px;">Total Price</th>
                        <th style="padding:12px;">Included Highlights</th>
                      </tr>
                    </thead>
                    <tbody>${packagesTableRows}</tbody>
                  </table>
                </div>
              </section>`
            : ''
        }

        ${variantsListHtml}

        <section style="display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:20px;margin:32px 0;">
          <div style="background:#0f172a;border:1px solid #1e293b;border-radius:14px;padding:20px;">
            <h2 style="font-size:18px;font-weight:800;color:#ffffff;margin:0 0 12px 0;">Key Features Included</h2>
            <ul style="margin:0 0 0 18px;padding:0;color:#cbd5e1;font-size:14px;line-height:1.8;">
              ${(product.features || []).map((f) => `<li>${escapeHtml(f)}</li>`).join('')}
            </ul>
          </div>
          <div style="background:#0f172a;border:1px solid #1e293b;border-radius:14px;padding:20px;">
            <h2 style="font-size:18px;font-weight:800;color:#ffffff;margin:0 0 12px 0;">Primary Use Cases</h2>
            <ul style="margin:0 0 0 18px;padding:0;color:#cbd5e1;font-size:14px;line-height:1.8;">
              ${(product.useCases || []).map((u) => `<li>${escapeHtml(u)}</li>`).join('')}
            </ul>
          </div>
        </section>

        ${
          product.loginInstructions && product.loginInstructions.length > 0
            ? `<section style="margin:32px 0;background:#0f172a;border:1px solid #1e293b;border-radius:14px;padding:22px;">
                <h2 style="font-size:20px;font-weight:800;color:#ffffff;margin:0 0 12px 0;">Delivery Format &amp; Safe Login Guidelines</h2>
                <p style="font-size:13px;color:#94a3b8;margin:0 0 12px 0;">Standard Format: <code>${escapeHtml(product.sampleFormat)}</code></p>
                <ol style="margin:0 0 0 20px;padding:0;color:#cbd5e1;font-size:14px;line-height:1.8;">
                  ${product.loginInstructions.map((step) => `<li>${escapeHtml(step)}</li>`).join('')}
                </ol>
              </section>`
            : ''
        }

        ${seoSectionsHtml}
        ${faqHtml}

        ${
          relatedProducts.length > 0
            ? `<section style="margin:36px 0;">
                <h2 style="font-size:22px;font-weight:800;color:#ffffff;margin-bottom:14px;">Related ${escapeHtml(catMeta.label)}</h2>
                ${renderProductCardsGrid(relatedProducts)}
              </section>`
            : ''
        }

        ${
          relatedGuides.length > 0
            ? `<section style="margin:32px 0;">
                <h2 style="font-size:20px;font-weight:800;color:#ffffff;margin-bottom:12px;">Technical Guides &amp; SOPs</h2>
                <ul style="list-style:none;padding:0;margin:0;line-height:2;">
                  ${relatedGuides
                    .map(
                      (g) =>
                        `<li><a href="${SITE_ORIGIN}/blog/${escapeHtml(g.slug)}/" style="color:#60a5fa;text-decoration:underline;">${escapeHtml(g.title)}</a></li>`
                    )
                    .join('')}
                </ul>
              </section>`
            : ''
        }
      </main>
      ${renderSiteFooter()}
    </div>`;
}

function renderBlogArticleRichBody(guide: ParsedBlogGuide): string {
  const paragraphsHtml = guide.content
    .map((block) => {
      const trimmed = block.trim();
      if (trimmed.startsWith('### ')) {
        return `<h2 style="font-size:22px;font-weight:800;color:#ffffff;margin:28px 0 12px 0;line-height:1.35;">${escapeHtml(trimmed.slice(4))}</h2>`;
      }
      if (trimmed.startsWith('> ')) {
        return `<blockquote style="margin:20px 0;padding:16px 20px;background:#0f172a;border-left:4px solid #3b82f6;border-radius:8px;color:#e2e8f0;font-size:14px;line-height:1.7;">${escapeHtml(trimmed.slice(2))}</blockquote>`;
      }
      return `<p style="font-size:15px;color:#cbd5e1;line-height:1.8;margin:0 0 16px 0;">${escapeHtml(trimmed)}</p>`;
    })
    .join('\n');

  const otherGuides = blogGuides.filter((g) => g.slug !== guide.slug).slice(0, 5);
  const relatedProductFullUrl = guide.productUrl
    ? `${SITE_ORIGIN}${guide.productUrl.endsWith('/') ? guide.productUrl : `${guide.productUrl}/`}`
    : `${SITE_ORIGIN}/gmail/`;

  return `
    <div id="initial-page-loader" style="min-height:100vh;background:#020617;color:#f8fafc;font-family:system-ui,-apple-system,sans-serif;padding:24px;">
      ${renderSiteHeader()}
      <main style="max-width:880px;margin:0 auto;">
        <nav aria-label="Breadcrumb" style="font-size:13px;color:#94a3b8;margin-bottom:16px;">
          <a href="${SITE_ORIGIN}/" style="color:#60a5fa;text-decoration:none;">Home</a> /
          <a href="${SITE_ORIGIN}/blog/" style="color:#60a5fa;text-decoration:none;">Guides &amp; Blog</a> /
          <span style="color:#e2e8f0;">${escapeHtml(guide.category)}</span>
        </nav>

        <article>
          <div style="font-size:12px;color:#60a5fa;font-weight:700;text-transform:uppercase;margin-bottom:10px;">
            ${escapeHtml(guide.category)} • ${escapeHtml(guide.date)} • ${escapeHtml(guide.readTime)}
          </div>
          <h1 style="font-size:34px;font-weight:900;color:#ffffff;line-height:1.25;margin:0 0 16px 0;">${escapeHtml(guide.title)}</h1>
          <p style="font-size:17px;color:#94a3b8;line-height:1.7;margin:0 0 28px 0;">${escapeHtml(guide.excerpt)}</p>

          <div>${paragraphsHtml}</div>

          ${
            guide.tags && guide.tags.length > 0
              ? `<div style="margin-top:28px;display:flex;flex-wrap:wrap;gap:8px;">
                  ${guide.tags
                    .map(
                      (t) =>
                        `<span style="padding:4px 10px;background:#0f172a;border:1px solid #1e293b;border-radius:9999px;font-size:12px;color:#94a3b8;">#${escapeHtml(t)}</span>`
                    )
                    .join('')}
                </div>`
              : ''
          }
        </article>

        <section style="margin:36px 0;padding:24px;background:#0f172a;border:1px solid #1e293b;border-radius:16px;">
          <h2 style="font-size:20px;font-weight:800;color:#ffffff;margin:0 0 8px 0;">Recommended Service: ${escapeHtml(guide.productName || 'Verified PVA & Aged Accounts')}</h2>
          <p style="font-size:14px;color:#94a3b8;margin:0 0 16px 0;">Deploy clean residential ISP accounts verified with physical carrier SIMs, complete with 2FA TOTP keys and a 7-day 1-to-1 replacement warranty.</p>
          <a href="${escapeHtml(relatedProductFullUrl)}" style="display:inline-block;padding:12px 22px;background:#2563eb;color:#ffffff;border-radius:8px;text-decoration:none;font-weight:700;font-size:14px;">View ${escapeHtml(guide.productName || 'Catalog')} &rarr;</a>
        </section>

        <section style="margin:32px 0;">
          <h2 style="font-size:20px;font-weight:800;color:#ffffff;margin-bottom:12px;">More Technical Guides &amp; Agency SOPs</h2>
          <ul style="list-style:none;padding:0;margin:0;line-height:2.1;">
            ${otherGuides
              .map(
                (g) =>
                  `<li><a href="${SITE_ORIGIN}/blog/${escapeHtml(g.slug)}/" style="color:#60a5fa;text-decoration:underline;">${escapeHtml(g.title)}</a></li>`
              )
              .join('')}
          </ul>
        </section>
      </main>
      ${renderSiteFooter()}
    </div>`;
}

console.log('🚀 Generating rich pre-rendered SEO routes & unified sitemaps...');

let generatedCount = 0;
const canonicalPageUrls: { loc: string; priority: string; changefreq: string; lastmod: string }[] = [
  { loc: `${SITE_ORIGIN}/`, priority: '1.00', changefreq: 'daily', lastmod: BUILD_LASTMOD },
];
const canonicalProductUrls: { loc: string; priority: string; changefreq: string; lastmod: string }[] = [];
const canonicalPostUrls: { loc: string; priority: string; changefreq: string; lastmod: string }[] = [];
const validCanonicalPaths = new Set<string>(['/']);

function writeRouteHtml(relPath: string, html: string) {
  const cleanRel = relPath.replace(/^\/+|\/+$/g, '');
  const targetDir = path.join(distDir, cleanRel);
  fs.mkdirSync(targetDir, { recursive: true });
  fs.writeFileSync(path.join(targetDir, 'index.html'), html, 'utf8');
  generatedCount++;
}

// 1. Generate 5 Category Catalog Pages (/gmail/, /smtp/, /review/, /smm/, /account/)
const categories = ['gmail', 'smtp', 'review', 'smm', 'account'] as const;
for (const cat of categories) {
  const meta = getCategoryMeta(cat);
  const canonical = `${SITE_ORIGIN}/${meta.path}/`;
  const catProducts = detailedServicesData.filter((p) => getProductCategory(p) === cat);

  const bodyContent = `
    <div id="initial-page-loader" style="min-height:100vh;background:#020617;color:#f8fafc;font-family:system-ui,-apple-system,sans-serif;padding:24px;">
      ${renderSiteHeader()}
      <main style="max-width:1200px;margin:0 auto;">
        <nav aria-label="Breadcrumb" style="font-size:13px;color:#94a3b8;margin-bottom:16px;">
          <a href="${SITE_ORIGIN}/" style="color:#60a5fa;text-decoration:none;">Home</a> /
          <span style="color:#e2e8f0;">${escapeHtml(meta.label)}</span>
        </nav>
        <h1 style="font-size:34px;font-weight:900;color:#ffffff;margin:0 0 12px 0;">${escapeHtml(meta.heading)}</h1>
        <p style="font-size:16px;color:#94a3b8;line-height:1.7;max-width:820px;margin:0 0 24px 0;">${escapeHtml(meta.subheading)}</p>
        ${renderProductCardsGrid(catProducts)}
      </main>
      ${renderSiteFooter()}
    </div>`;

  const schemaGraph = [
    {
      '@type': 'CollectionPage',
      '@id': `${canonical}#webpage`,
      url: canonical,
      name: meta.title,
      description: meta.description,
      isPartOf: { '@id': `${SITE_ORIGIN}/#website` },
      mainEntity: {
        '@type': 'ItemList',
        numberOfItems: catProducts.length,
        itemListElement: catProducts.map((p, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: p.name,
          url: getProductFullUrl(p),
        })),
      },
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${canonical}#breadcrumb`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_ORIGIN}/` },
        { '@type': 'ListItem', position: 2, name: meta.label, item: canonical },
      ],
    },
  ];

  writeRouteHtml(
    meta.path,
    generateHtml({
      title: meta.title,
      description: meta.description,
      canonical,
      schemaGraph,
      bodyContent,
    })
  );
  canonicalPageUrls.push({ loc: canonical, priority: '0.95', changefreq: 'daily', lastmod: BUILD_LASTMOD });
  validCanonicalPaths.add(`/${meta.path}/`);
}

// 2. Generate all 17 Rich Product Detail Pages
for (const product of detailedServicesData) {
  const cat = getProductCategory(product);
  const catMeta = getCategoryMeta(cat);
  const canonicalPath = getProductPath(product);
  const canonical = getProductFullUrl(product);
  const seoData = servicesSeoDatabase[product.id];
  const seoTitle = getProductSeoTitle(product);
  const seoDesc =
    seoData?.metaDescription ||
    `${product.shortDesc} Starting from $${product.unitPrice.toFixed(2)} USD. Instant delivery, verified credentials & 7-day replacement guarantee.`;

  const pkgPrices = (product.packages || []).map((p) => p.price);
  const lowPrice = pkgPrices.length > 0 ? Math.min(...pkgPrices) : product.unitPrice;
  const highPrice = pkgPrices.length > 0 ? Math.max(...pkgPrices) : product.unitPrice;
  const productSlug = getServiceSlug(product);
  const imageUrl = `${SITE_ORIGIN}/og-preview.png`;

  const schemaGraph: Record<string, unknown>[] = [
    {
      '@type': 'Product',
      '@id': `${canonical}#product`,
      name: product.name,
      description: seoDesc,
      image: [imageUrl],
      sku: `BPG-${product.id.toUpperCase()}`,
      url: canonical,
      brand: { '@type': 'Brand', name: 'BuyPvaGmail' },
      aggregateRating: {
        '@type': 'AggregateRating',
        ratingValue: String(product.rating || 4.95),
        reviewCount: String(product.reviewsCount || 180),
        bestRating: '5',
        worstRating: '1',
      },
      offers: {
        '@type': 'AggregateOffer',
        lowPrice: lowPrice.toFixed(2),
        highPrice: highPrice.toFixed(2),
        offerCount: String(Math.max(1, (product.packages || []).length)),
        priceCurrency: 'USD',
        availability: 'https://schema.org/InStock',
        url: canonical,
      },
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${canonical}#breadcrumb`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_ORIGIN}/` },
        { '@type': 'ListItem', position: 2, name: catMeta.label, item: `${SITE_ORIGIN}/${catMeta.path}/` },
        { '@type': 'ListItem', position: 3, name: product.name, item: canonical },
      ],
    },
  ];

  if (seoData && seoData.faqItems.length > 0) {
    schemaGraph.push({
      '@type': 'FAQPage',
      '@id': `${canonical}#faq`,
      mainEntity: seoData.faqItems.map((f) => ({
        '@type': 'Question',
        name: f.question,
        acceptedAnswer: { '@type': 'Answer', text: f.answer },
      })),
    });
  }

  writeRouteHtml(
    canonicalPath,
    generateHtml({
      title: seoTitle,
      description: seoDesc,
      canonical,
      ogType: 'product',
      ogImage: imageUrl,
      schemaGraph,
      bodyContent: renderProductRichBody(product, canonical),
    })
  );

  canonicalProductUrls.push({
    loc: canonical,
    priority: product.id === 'usa-gmail-accounts' ? '1.00' : '0.95',
    changefreq: 'daily',
    lastmod: BUILD_LASTMOD,
  });
  validCanonicalPaths.add(canonicalPath);

  // Consolidate legacy non-canonical product slug paths cleanly (noindex + canonical + redirect)
  const legacyPaths = new Set<string>([
    `${cat}/${product.id}`,
    `services/${product.id}`,
    `services/${productSlug}`,
  ]);
  legacyPaths.delete(`${cat}/${productSlug}`);
  for (const legacy of legacyPaths) {
    writeRouteHtml(legacy, generateRedirectConsolidationHtml(canonical, seoTitle));
  }
}

// 3. Generate all 15 Full-Length Rich Blog Guide Pages
for (const guide of blogGuides) {
  const canonicalPath = `/blog/${guide.slug}/`;
  const canonical = `${SITE_ORIGIN}${canonicalPath}`;
  const fullTitle = `${guide.title} | BuyPvaGmail`;
  const isoDate = parseBlogDateIso(guide.date);

  const schemaGraph = [
    {
      '@type': 'Article',
      '@id': `${canonical}#article`,
      headline: guide.title,
      description: guide.excerpt,
      image: [guide.image || `${SITE_ORIGIN}/og-preview.png`],
      url: canonical,
      datePublished: isoDate,
      dateModified: BUILD_DATE,
      mainEntityOfPage: { '@type': 'WebPage', '@id': canonical },
      author: {
        '@type': 'Organization',
        name: 'BuyPvaGmail Editorial Team',
        url: `${SITE_ORIGIN}/about/`,
      },
      publisher: { '@id': `${SITE_ORIGIN}/#organization` },
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${canonical}#breadcrumb`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_ORIGIN}/` },
        { '@type': 'ListItem', position: 2, name: 'Guides & Blog', item: `${SITE_ORIGIN}/blog/` },
        { '@type': 'ListItem', position: 3, name: guide.title, item: canonical },
      ],
    },
  ];

  writeRouteHtml(
    canonicalPath,
    generateHtml({
      title: fullTitle,
      description: guide.excerpt,
      canonical,
      ogType: 'article',
      ogImage: guide.image || `${SITE_ORIGIN}/og-preview.png`,
      schemaGraph,
      bodyContent: renderBlogArticleRichBody(guide),
    })
  );

  canonicalPostUrls.push({
    loc: canonical,
    priority: '0.88',
    changefreq: 'weekly',
    lastmod: BUILD_LASTMOD,
  });
  validCanonicalPaths.add(canonicalPath);

  // Consolidate legacy /guides/<slug> into /blog/<slug>/
  writeRouteHtml(`guides/${guide.slug}`, generateRedirectConsolidationHtml(canonical, fullTitle));
}

// 4. Generate 9 Core Commercial & Resource Pages with Rich Semantic Content
const corePages: {
  path: string;
  title: string;
  description: string;
  heading: string;
  priority: string;
  changefreq: string;
  renderMain: () => string;
  extraSchema?: Record<string, unknown>[];
}[] = [
  {
    path: 'pricing',
    title: 'Wholesale Pricing & Volume Discounts for PVA Gmail & SMTP | BuyPvaGmail',
    description:
      'Transparent wholesale pricing across all 17 services: USA PVA Gmail, 2008–2025 Aged Gmail, SMTP Mailgun/Brevo, Google Reviews, SMM Packs & Verified Accounts.',
    heading: 'Wholesale Tiered Pricing & Bulk Packages',
    priority: '0.90',
    changefreq: 'weekly',
    renderMain: () => `
      <p style="font-size:16px;color:#94a3b8;line-height:1.7;margin-bottom:24px;">Compare transparent unit and wholesale package pricing across all 17 verified services. Every order includes instant dispatch and our 7-day replacement guarantee.</p>
      <div style="overflow-x:auto;background:#0f172a;border:1px solid #1e293b;border-radius:14px;">
        <table style="width:100%;border-collapse:collapse;font-size:14px;text-align:left;">
          <thead>
            <tr style="background:#1e293b;color:#ffffff;">
              <th style="padding:12px;">Service</th>
              <th style="padding:12px;">Category</th>
              <th style="padding:12px;">Starting Package</th>
              <th style="padding:12px;">Details</th>
            </tr>
          </thead>
          <tbody>
            ${detailedServicesData
              .map((p) => {
                const low = p.packages?.length ? Math.min(...p.packages.map((k) => k.price)) : p.unitPrice;
                return `<tr>
                  <td style="padding:12px;border-bottom:1px solid #1e293b;font-weight:700;"><a href="${escapeHtml(getProductFullUrl(p))}" style="color:#60a5fa;text-decoration:none;">${escapeHtml(p.name)}</a></td>
                  <td style="padding:12px;border-bottom:1px solid #1e293b;color:#94a3b8;text-transform:uppercase;">${escapeHtml(getProductCategory(p))}</td>
                  <td style="padding:12px;border-bottom:1px solid #1e293b;color:#10b981;font-weight:800;">$${low.toFixed(2)} USD</td>
                  <td style="padding:12px;border-bottom:1px solid #1e293b;color:#cbd5e1;">${escapeHtml(p.shortDesc)}</td>
                </tr>`;
              })
              .join('\n')}
          </tbody>
        </table>
      </div>`,
  },
  {
    path: 'blog',
    title: 'Gmail Warmup Guides, SMTP Deliverability & Agency SOPs | BuyPvaGmail',
    description:
      'In-depth agency SOPs and technical guides covering USA PVA Gmail warmup, anti-detect browsers, residential proxies, Google Ads trust, and SMTP deliverability.',
    heading: 'Technical Knowledge Base & Agency SOP Guides',
    priority: '0.90',
    changefreq: 'daily',
    renderMain: () => `
      <p style="font-size:16px;color:#94a3b8;line-height:1.7;margin-bottom:24px;">Browse ${blogGuides.length} step-by-step operational playbooks written by our deliverability engineers to protect your accounts and maximize inbox placement.</p>
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:20px;">
        ${blogGuides
          .map(
            (g) => `<article style="background:#0f172a;border:1px solid #1e293b;border-radius:14px;padding:20px;">
              <div style="font-size:12px;color:#60a5fa;font-weight:700;margin-bottom:6px;">${escapeHtml(g.category)} • ${escapeHtml(g.readTime)}</div>
              <h2 style="font-size:18px;font-weight:800;color:#ffffff;margin:0 0 8px 0;line-height:1.35;">
                <a href="${SITE_ORIGIN}/blog/${escapeHtml(g.slug)}/" style="color:#f8fafc;text-decoration:none;">${escapeHtml(g.title)}</a>
              </h2>
              <p style="font-size:13px;color:#94a3b8;line-height:1.6;margin:0 0 12px 0;">${escapeHtml(g.excerpt)}</p>
              <a href="${SITE_ORIGIN}/blog/${escapeHtml(g.slug)}/" style="font-size:13px;color:#38bdf8;font-weight:700;text-decoration:underline;">Read Full Guide &rarr;</a>
            </article>`
          )
          .join('\n')}
      </div>`,
  },
  {
    path: 'faq',
    title: 'Frequently Asked Questions (FAQ) — PVA & Aged Gmail | BuyPvaGmail',
    description:
      'Clear answers about buying phone-verified USA & aged Gmail accounts, 2FA secret keys, payment options, delivery times, proxy setup, and our 7-day warranty.',
    heading: 'Frequently Asked Questions',
    priority: '0.85',
    changefreq: 'weekly',
    renderMain: () => {
      const faqs = [
        {
          q: 'How quickly are orders delivered after payment?',
          a: 'Orders are verified and dispatched immediately upon payment confirmation. Credentials arrive in clean Email:Password:Recovery:2FA_Key format directly to your delivery email and order receipt.',
        },
        {
          q: 'Are your USA and PVA Gmail accounts created with real physical SIM cards?',
          a: 'Yes. Every PVA account is verified using genuine physical carrier SIM cards (Verizon, AT&T, T-Mobile, and Tier-1 global carriers) on clean residential ISP IPs — never virtual VoIP or datacenter proxies.',
        },
        {
          q: 'What does the 7-day 1-to-1 free replacement warranty cover?',
          a: 'If any delivered account encounters a login checkpoint, password mismatch, or disabled flag within 7 days of delivery, our 24/7 Telegram (@BuyPvaGmail) and WhatsApp (+1-253-408-0049) desk replaces it 1-to-1 free of charge.',
        },
        {
          q: 'Which payment methods do you accept?',
          a: 'We accept USDT (TRC20, BEP20, ERC20), Bitcoin (BTC), Ethereum (ETH), Solana (SOL), Litecoin (LTC), and Skrill USD with zero hidden gateway fees.',
        },
        {
          q: 'How should I log into multiple purchased Gmail accounts safely?',
          a: 'Isolate each account inside an anti-detect browser profile (AdsPower, Dolphin{anty}, or Multilogin) paired with a static residential proxy matching the account region, and use the included 2FA TOTP key.',
        },
      ];
      return `<div style="display:grid;gap:16px;">${faqs
        .map(
          (f) => `<article style="background:#0f172a;border:1px solid #1e293b;border-radius:14px;padding:20px;">
            <h2 style="font-size:18px;font-weight:800;color:#60a5fa;margin:0 0 8px 0;">${escapeHtml(f.q)}</h2>
            <p style="font-size:14px;color:#cbd5e1;line-height:1.7;margin:0;">${escapeHtml(f.a)}</p>
          </article>`
        )
        .join('\n')}</div>`;
    },
  },
  {
    path: 'about',
    title: 'About BuyPvaGmail — Direct Supplier of Verified Accounts | BuyPvaGmail',
    description:
      'Learn about BuyPvaGmail, a direct supplier of real carrier SIM-verified PVA Gmail accounts, aged 2008–2025 accounts, SMTP relays, and verified social accounts.',
    heading: 'About BuyPvaGmail',
    priority: '0.80',
    changefreq: 'monthly',
    renderMain: () => `
      <div style="background:#0f172a;border:1px solid #1e293b;border-radius:16px;padding:24px;line-height:1.8;color:#cbd5e1;font-size:15px;">
        <p style="margin:0 0 16px 0;">BuyPvaGmail is a direct digital infrastructure supplier serving over 6,940+ marketing agencies, outbound B2B sales teams, SEO professionals, and media buyers worldwide.</p>
        <p style="margin:0 0 16px 0;">Unlike middleman resellers who distribute recycled VoIP accounts, our engineering team provisions phone-verified (PVA) Gmail accounts on physical cellular SIM arrays and clean residential ISP subnets, alongside pre-warmed Mailgun/Brevo SMTP servers, sticky Google Maps &amp; Trustpilot reviews, high-retention SMM growth, and aged business accounts.</p>
        <p style="margin:0;">Every order is protected by automated credential validation before dispatch and an unconditional 7-day 1-to-1 replacement warranty supported 24/7 on Telegram and WhatsApp.</p>
      </div>`,
  },
  {
    path: 'contact',
    title: 'Contact 24/7 Support Desk — Telegram, WhatsApp & Email | BuyPvaGmail',
    description:
      'Reach BuyPvaGmail 24/7 live technical support on Telegram (@BuyPvaGmail), WhatsApp (+1-253-408-0049), or email for order assistance, warranty claims, and bulk quotes.',
    heading: '24/7 Customer Support & Live Desk',
    priority: '0.80',
    changefreq: 'monthly',
    renderMain: () => `
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:20px;">
        <div style="background:#0f172a;border:1px solid #1e293b;border-radius:14px;padding:22px;">
          <h2 style="font-size:18px;font-weight:800;color:#ffffff;margin:0 0 8px 0;">Telegram 24/7 Desk</h2>
          <p style="font-size:14px;color:#94a3b8;margin:0 0 12px 0;">Fastest response for instant order verification, wholesale bulk pricing, and 7-day warranty replacements.</p>
          <a href="https://t.me/BuyPvaGmail" style="color:#38bdf8;font-weight:700;">@BuyPvaGmail</a>
        </div>
        <div style="background:#0f172a;border:1px solid #1e293b;border-radius:14px;padding:22px;">
          <h2 style="font-size:18px;font-weight:800;color:#ffffff;margin:0 0 8px 0;">WhatsApp Live Support</h2>
          <p style="font-size:14px;color:#94a3b8;margin:0 0 12px 0;">Direct support line for agency onboarding, payment confirmation, and custom inventory requests.</p>
          <a href="https://wa.me/12534080049" style="color:#10b981;font-weight:700;">+1 (253) 408-0049</a>
        </div>
        <div style="background:#0f172a;border:1px solid #1e293b;border-radius:14px;padding:22px;">
          <h2 style="font-size:18px;font-weight:800;color:#ffffff;margin:0 0 8px 0;">Support Email</h2>
          <p style="font-size:14px;color:#94a3b8;margin:0 0 12px 0;">For invoices, enterprise SLA agreements, and technical delivery inquiries.</p>
          <span style="color:#cbd5e1;font-weight:700;">support@buypvagmail.com</span>
        </div>
      </div>`,
  },
  {
    path: 'warranty',
    title: '7-Day Free Replacement Warranty Policy | BuyPvaGmail',
    description:
      'Every account purchased on BuyPvaGmail is backed by our unconditional 7-day 1-to-1 free replacement warranty covering login checkpoints and disabled accounts.',
    heading: '7-Day 1-to-1 Free Replacement Warranty',
    priority: '0.80',
    changefreq: 'monthly',
    renderMain: () => `
      <div style="background:#0f172a;border:1px solid #1e293b;border-radius:16px;padding:24px;color:#cbd5e1;font-size:15px;line-height:1.8;">
        <p style="margin:0 0 16px 0;">All verified PVA Gmail accounts, aged 2008–2025 Gmail accounts, SMTP accounts, and verified social accounts include a full 7-day 1-to-1 replacement guarantee from the timestamp of delivery.</p>
        <ul style="margin:0 0 16px 20px;line-height:1.9;">
          <li>Covers invalid credentials, immediate phone verification checkpoints, or disabled flags upon first login.</li>
          <li>Instant replacement dispatched via Telegram (@BuyPvaGmail) or WhatsApp (+1-253-408-0049) with your Order ID.</li>
          <li>High-retention review and SMM packages carry non-drop refill protection according to tier terms.</li>
        </ul>
      </div>`,
  },
  {
    path: 'sitemap',
    title: 'HTML Sitemap & Complete Directory | BuyPvaGmail',
    description:
      'Complete HTML sitemap of BuyPvaGmail linking directly to all 5 categories, 17 verified services, 15 technical warmup guides, and commercial policy pages.',
    heading: 'Complete HTML Sitemap Directory',
    priority: '0.75',
    changefreq: 'weekly',
    renderMain: () => `
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:24px;">
        <section style="background:#0f172a;border:1px solid #1e293b;border-radius:14px;padding:20px;">
          <h2 style="font-size:18px;font-weight:800;color:#ffffff;margin:0 0 12px 0;">Categories &amp; Main Pages</h2>
          <ul style="list-style:none;padding:0;margin:0;line-height:2;">
            <li><a href="${SITE_ORIGIN}/" style="color:#60a5fa;">Homepage</a></li>
            <li><a href="${SITE_ORIGIN}/gmail/" style="color:#60a5fa;">Gmail Accounts Catalog</a></li>
            <li><a href="${SITE_ORIGIN}/smtp/" style="color:#60a5fa;">SMTP Accounts Catalog</a></li>
            <li><a href="${SITE_ORIGIN}/review/" style="color:#60a5fa;">Review Services Catalog</a></li>
            <li><a href="${SITE_ORIGIN}/smm/" style="color:#60a5fa;">SMM Services Catalog</a></li>
            <li><a href="${SITE_ORIGIN}/account/" style="color:#60a5fa;">Verified Accounts Catalog</a></li>
            <li><a href="${SITE_ORIGIN}/pricing/" style="color:#60a5fa;">Wholesale Pricing</a></li>
            <li><a href="${SITE_ORIGIN}/blog/" style="color:#60a5fa;">Guides &amp; Knowledge Base</a></li>
            <li><a href="${SITE_ORIGIN}/faq/" style="color:#60a5fa;">FAQ</a></li>
            <li><a href="${SITE_ORIGIN}/about/" style="color:#60a5fa;">About Us</a></li>
            <li><a href="${SITE_ORIGIN}/contact/" style="color:#60a5fa;">Contact Support</a></li>
            <li><a href="${SITE_ORIGIN}/warranty/" style="color:#60a5fa;">7-Day Warranty</a></li>
            <li><a href="${SITE_ORIGIN}/privacy/" style="color:#60a5fa;">Privacy Policy</a></li>
            <li><a href="${SITE_ORIGIN}/terms/" style="color:#60a5fa;">Terms of Service</a></li>
          </ul>
        </section>
        <section style="background:#0f172a;border:1px solid #1e293b;border-radius:14px;padding:20px;">
          <h2 style="font-size:18px;font-weight:800;color:#ffffff;margin:0 0 12px 0;">All 17 Verified Services</h2>
          <ul style="list-style:none;padding:0;margin:0;line-height:2;">
            ${detailedServicesData
              .map(
                (p) =>
                  `<li><a href="${escapeHtml(getProductFullUrl(p))}" style="color:#60a5fa;">${escapeHtml(p.name)}</a></li>`
              )
              .join('\n')}
          </ul>
        </section>
        <section style="background:#0f172a;border:1px solid #1e293b;border-radius:14px;padding:20px;">
          <h2 style="font-size:18px;font-weight:800;color:#ffffff;margin:0 0 12px 0;">All ${blogGuides.length} Technical Guides</h2>
          <ul style="list-style:none;padding:0;margin:0;line-height:2;">
            ${blogGuides
              .map(
                (g) =>
                  `<li><a href="${SITE_ORIGIN}/blog/${escapeHtml(g.slug)}/" style="color:#60a5fa;">${escapeHtml(g.title)}</a></li>`
              )
              .join('\n')}
          </ul>
        </section>
      </div>`,
  },
  {
    path: 'privacy',
    title: 'Privacy Policy & Zero-Log Data Protection | BuyPvaGmail',
    description:
      'BuyPvaGmail privacy policy explaining our zero-log credential handling, encrypted checkout, and strict customer confidentiality commitment.',
    heading: 'Privacy Policy & Data Protection',
    priority: '0.70',
    changefreq: 'monthly',
    renderMain: () => `
      <div style="background:#0f172a;border:1px solid #1e293b;border-radius:16px;padding:24px;color:#cbd5e1;font-size:15px;line-height:1.8;">
        <p style="margin:0 0 14px 0;">BuyPvaGmail operates with a strict zero-log policy for delivered account credentials. Once an order is fulfilled, credentials are delivered exclusively to the buyer and purged from active inventory to guarantee 100% single-owner exclusivity.</p>
        <p style="margin:0;">Order contact details (delivery email, Telegram, or WhatsApp) are used strictly for order fulfillment and 7-day replacement warranty verification and are never sold or shared with third parties.</p>
      </div>`,
  },
  {
    path: 'terms',
    title: 'Terms of Service & Usage Guidelines | BuyPvaGmail',
    description:
      'Official BuyPvaGmail terms of service governing verified PVA Gmail, aged accounts, SMTP relays, review services, delivery timelines, and replacement rules.',
    heading: 'Terms of Service',
    priority: '0.70',
    changefreq: 'monthly',
    renderMain: () => `
      <div style="background:#0f172a;border:1px solid #1e293b;border-radius:16px;padding:24px;color:#cbd5e1;font-size:15px;line-height:1.8;">
        <p style="margin:0 0 14px 0;">By ordering digital services through BuyPvaGmail, buyers agree to follow safe login hygiene (clean residential proxies and isolated browser profiles) and comply with applicable platform laws.</p>
        <p style="margin:0;">All digital account orders carry a 7-day 1-to-1 replacement guarantee for login checkpoints or disabled states reported to our 24/7 support desk with a valid Order ID.</p>
      </div>`,
  },
];

for (const page of corePages) {
  const canonical = `${SITE_ORIGIN}/${page.path}/`;
  const bodyContent = `
    <div id="initial-page-loader" style="min-height:100vh;background:#020617;color:#f8fafc;font-family:system-ui,-apple-system,sans-serif;padding:24px;">
      ${renderSiteHeader()}
      <main style="max-width:1200px;margin:0 auto;">
        <nav aria-label="Breadcrumb" style="font-size:13px;color:#94a3b8;margin-bottom:16px;">
          <a href="${SITE_ORIGIN}/" style="color:#60a5fa;text-decoration:none;">Home</a> /
          <span style="color:#e2e8f0;">${escapeHtml(page.heading)}</span>
        </nav>
        <h1 style="font-size:34px;font-weight:900;color:#ffffff;margin:0 0 18px 0;">${escapeHtml(page.heading)}</h1>
        ${page.renderMain()}
      </main>
      ${renderSiteFooter()}
    </div>`;

  const schemaGraph: Record<string, unknown>[] = [
    {
      '@type': 'WebPage',
      '@id': `${canonical}#webpage`,
      url: canonical,
      name: page.title,
      description: page.description,
      isPartOf: { '@id': `${SITE_ORIGIN}/#website` },
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${canonical}#breadcrumb`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_ORIGIN}/` },
        { '@type': 'ListItem', position: 2, name: page.heading, item: canonical },
      ],
    },
    ...(page.extraSchema || []),
  ];

  writeRouteHtml(
    page.path,
    generateHtml({
      title: page.title,
      description: page.description,
      canonical,
      schemaGraph,
      bodyContent,
    })
  );

  canonicalPageUrls.push({
    loc: canonical,
    priority: page.priority,
    changefreq: page.changefreq,
    lastmod: BUILD_LASTMOD,
  });
  validCanonicalPaths.add(`/${page.path}/`);
}

// 5. Internal SEO tool route (/instant-indexing/) — pre-rendered as noindex, follow so it never wastes index quota
writeRouteHtml(
  'instant-indexing',
  generateHtml({
    title: 'Instant Indexing Console | BuyPvaGmail',
    description: 'Internal SEO indexing diagnostic and IndexNow submission tool for BuyPvaGmail.',
    canonical: `${SITE_ORIGIN}/instant-indexing/`,
    robots: 'noindex, follow',
    bodyContent: `
      <div id="initial-page-loader" style="min-height:100vh;background:#020617;color:#f8fafc;font-family:system-ui,sans-serif;padding:24px;">
        ${renderSiteHeader()}
        <main style="max-width:960px;margin:0 auto;">
          <h1 style="font-size:30px;font-weight:900;color:#ffffff;">BuyPvaGmail Instant Indexing Console</h1>
          <p style="color:#94a3b8;">Internal IndexNow &amp; Sitemap management tool.</p>
        </main>
        ${renderSiteFooter()}
      </div>`,
  })
);
validCanonicalPaths.add('/instant-indexing/');

// 6. Clean Consolidation Stubs (noindex + canonical + instant redirect) for legacy alias & vintage URLs
const legacyAliasRedirects: Record<string, string> = {
  services: `${SITE_ORIGIN}/gmail/`,
  'services-catalog': `${SITE_ORIGIN}/gmail/`,
  'category/gmail': `${SITE_ORIGIN}/gmail/`,
  'smtp-category': `${SITE_ORIGIN}/smtp/`,
  'smtp-services': `${SITE_ORIGIN}/smtp/`,
  'smtp-accounts': `${SITE_ORIGIN}/smtp/`,
  'category/smtp': `${SITE_ORIGIN}/smtp/`,
  reviews: `${SITE_ORIGIN}/review/`,
  'review-services': `${SITE_ORIGIN}/review/`,
  'category/reviews': `${SITE_ORIGIN}/review/`,
  'category/review': `${SITE_ORIGIN}/review/`,
  'about-us': `${SITE_ORIGIN}/about/`,
  guides: `${SITE_ORIGIN}/blog/`,
  'privacy-policy': `${SITE_ORIGIN}/privacy/`,
  'terms-of-service': `${SITE_ORIGIN}/terms/`,
  'warranty-guidelines': `${SITE_ORIGIN}/warranty/`,
  'html-sitemap': `${SITE_ORIGIN}/sitemap/`,
};

for (const [legacyPath, targetCanonical] of Object.entries(legacyAliasRedirects)) {
  writeRouteHtml(legacyPath, generateRedirectConsolidationHtml(targetCanonical, 'Redirecting | BuyPvaGmail'));
}

const vintageCanonical = `${SITE_ORIGIN}/gmail/buy-aged-mix-country-gmail/`;
for (let yr = 2008; yr <= 2025; yr++) {
  const html = generateRedirectConsolidationHtml(
    vintageCanonical,
    `Buy Aged ${yr} Gmail Accounts | BuyPvaGmail`
  );
  writeRouteHtml(`gmail/aged-${yr}-gmail-accounts`, html);
  writeRouteHtml(`services/aged-${yr}-gmail-accounts`, html);
}

// 7. Ensure 404 route is available at /404/index.html
const notFoundSource = fs.existsSync(path.join(distDir, '404.html'))
  ? fs.readFileSync(path.join(distDir, '404.html'), 'utf8')
  : fs.readFileSync(path.join(publicDir, '404.html'), 'utf8');
writeRouteHtml('404', notFoundSource);

// 8. Auto-generate clean, non-overlapping, trailing-slash XML sitemaps in BOTH public/ and dist/
function buildUrlsetXml(entries: { loc: string; lastmod: string; changefreq: string; priority: string }[]): string {
  const urlsXml = entries
    .map(
      (u) => `  <url>
    <loc>${escapeXml(u.loc)}</loc>
    <lastmod>${u.lastmod}</lastmod>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`
    )
    .join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>
<?xml-stylesheet type="text/xsl" href="/main-sitemap.xsl"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urlsXml}
</urlset>
`;
}

const sitemapIndexXml = `<?xml version="1.0" encoding="UTF-8"?>
<?xml-stylesheet type="text/xsl" href="/main-sitemap.xsl"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <sitemap>
    <loc>${SITE_ORIGIN}/product-sitemap.xml</loc>
    <lastmod>${BUILD_LASTMOD}</lastmod>
  </sitemap>
  <sitemap>
    <loc>${SITE_ORIGIN}/page-sitemap.xml</loc>
    <lastmod>${BUILD_LASTMOD}</lastmod>
  </sitemap>
  <sitemap>
    <loc>${SITE_ORIGIN}/post-sitemap.xml</loc>
    <lastmod>${BUILD_LASTMOD}</lastmod>
  </sitemap>
</sitemapindex>
`;

const productSitemapXml = buildUrlsetXml(canonicalProductUrls);
const pageSitemapXml = buildUrlsetXml(canonicalPageUrls);
const postSitemapXml = buildUrlsetXml(canonicalPostUrls);
const flatSitemapXml = buildUrlsetXml([
  ...canonicalPageUrls,
  ...canonicalProductUrls,
  ...canonicalPostUrls,
]);

const generatedSitemaps: Record<string, string> = {
  'sitemap_index.xml': sitemapIndexXml,
  'sitemap.xml': flatSitemapXml,
  'product-sitemap.xml': productSitemapXml,
  'page-sitemap.xml': pageSitemapXml,
  'post-sitemap.xml': postSitemapXml,
};

for (const [filename, content] of Object.entries(generatedSitemaps)) {
  fs.writeFileSync(path.join(publicDir, filename), content, 'utf8');
  fs.writeFileSync(path.join(distDir, filename), content, 'utf8');
}

// 9. Write canonical routes manifest for server.ts (exact HTTP 200 vs real HTTP 404 detection)
const allCanonicalUrls = [
  ...canonicalPageUrls.map((u) => u.loc),
  ...canonicalProductUrls.map((u) => u.loc),
  ...canonicalPostUrls.map((u) => u.loc),
];
fs.writeFileSync(
  path.join(distDir, 'canonical-routes.json'),
  JSON.stringify(
    {
      generatedAt: BUILD_LASTMOD,
      totalCanonicalUrls: allCanonicalUrls.length,
      paths: Array.from(validCanonicalPaths),
      urls: allCanonicalUrls,
    },
    null,
    2
  ),
  'utf8'
);

// 10. Copy essential deployment files into dist/
for (const file of [
  '.nojekyll',
  'CNAME',
  '_headers',
  '_redirects',
  'robots.txt',
  'c4b8e21a97df43fba8e1467026723709.txt',
  'indexnow-key.txt',
  'llms.txt',
]) {
  const src = path.join(publicDir, file);
  const dest = path.join(distDir, file);
  if (fs.existsSync(src)) {
    fs.copyFileSync(src, dest);
  }
}

console.log(
  `✅ Generated ${generatedCount} static HTML routes & ${allCanonicalUrls.length} canonical sitemap URLs (${canonicalPageUrls.length} pages, ${canonicalProductUrls.length} products, ${canonicalPostUrls.length} guides).`
);
