import React, { useState, useEffect, lazy, Suspense } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ServicesSection } from './components/ServicesSection';
import { Footer } from './components/Footer';
import { FloatingSocialButtons } from './components/FloatingSocialButtons';
import { ScrollMotionEngine } from './components/ScrollMotionEngine';

// Lazy-loaded below-the-fold homepage sections (keeps first paint & initial JS tiny)
const WhyChooseUs = lazy(() => import('./components/WhyChooseUs').then((m) => ({ default: m.WhyChooseUs })));
const ComparisonSection = lazy(() => import('./components/ComparisonSection').then((m) => ({ default: m.ComparisonSection })));
const TieredPricing = lazy(() => import('./components/TieredPricing').then((m) => ({ default: m.TieredPricing })));
const ReviewsSection = lazy(() => import('./components/ReviewsSection').then((m) => ({ default: m.ReviewsSection })));
const GuidesSection = lazy(() => import('./components/GuidesSection').then((m) => ({ default: m.GuidesSection })));
const FaqSection = lazy(() => import('./components/FaqSection').then((m) => ({ default: m.FaqSection })));
const ContactSection = lazy(() => import('./components/ContactSection').then((m) => ({ default: m.ContactSection })));
const LiveSupportWidget = lazy(() => import('./components/LiveSupportWidget').then((m) => ({ default: m.LiveSupportWidget })));
const CustomCursor = lazy(() => import('./components/CustomCursor').then((m) => ({ default: m.CustomCursor })));

// Lazy-loaded heavy modals (warmed during browser idle so opening checkout/cart is 0ms)
const preloadOrderModal = () => import('./components/OrderModal');
const preloadCartDrawer = () => import('./components/CartDrawer');
const OrderModal = lazy(() => preloadOrderModal().then((m) => ({ default: m.OrderModal })));
const CartDrawer = lazy(() => preloadCartDrawer().then((m) => ({ default: m.CartDrawer })));
const AccountCheckerModal = lazy(() => import('./components/AccountCheckerModal').then((m) => ({ default: m.AccountCheckerModal })));
const OrderTrackingModal = lazy(() => import('./components/OrderTrackingModal').then((m) => ({ default: m.OrderTrackingModal })));
const SeoAnalyticsModal = lazy(() => import('./components/SeoAnalyticsModal').then((m) => ({ default: m.SeoAnalyticsModal })));

// Preloadable standalone page chunk importers (warmed on hover/touch for 0ms transitions)
const pageLoaders = {
  'services-catalog': () => import('./components/pages/ServicesCatalogPage'),
  'service-detail': () => import('./components/pages/ServiceDetailPage'),
  pricing: () => import('./components/pages/PricingPage'),
  about: () => import('./components/pages/AboutUsPage'),
  blog: () => import('./components/pages/BlogPage'),
  faq: () => import('./components/pages/FaqPage'),
  contact: () => import('./components/pages/ContactPage'),
  privacy: () => import('./components/pages/PrivacyPolicyPage'),
  terms: () => import('./components/pages/TermsOfServicePage'),
  warranty: () => import('./components/pages/WarrantyGuidelinesPage'),
  sitemap: () => import('./components/pages/SitemapPage'),
  'not-found': () => import('./components/pages/NotFoundPage'),
  'instant-indexing': () => import('./components/pages/InstantIndexingPage'),
  smtp: () => import('./components/pages/SmtpCategoryPage'),
  review: () => import('./components/pages/ReviewCategoryPage'),
  smm: () => import('./components/pages/SmmCategoryPage'),
  account: () => import('./components/pages/AccountCategoryPage'),
};

const ServicesCatalogPage = lazy(() => pageLoaders['services-catalog']().then((m) => ({ default: m.ServicesCatalogPage })));
const ServiceDetailPage = lazy(() => pageLoaders['service-detail']().then((m) => ({ default: m.ServiceDetailPage })));
const PricingPage = lazy(() => pageLoaders.pricing().then((m) => ({ default: m.PricingPage })));
const AboutUsPage = lazy(() => pageLoaders.about().then((m) => ({ default: m.AboutUsPage })));
const BlogPage = lazy(() => pageLoaders.blog().then((m) => ({ default: m.BlogPage })));
const FaqPage = lazy(() => pageLoaders.faq().then((m) => ({ default: m.FaqPage })));
const ContactPage = lazy(() => pageLoaders.contact().then((m) => ({ default: m.ContactPage })));
const PrivacyPolicyPage = lazy(() => pageLoaders.privacy().then((m) => ({ default: m.PrivacyPolicyPage })));
const TermsOfServicePage = lazy(() => pageLoaders.terms().then((m) => ({ default: m.TermsOfServicePage })));
const WarrantyGuidelinesPage = lazy(() => pageLoaders.warranty().then((m) => ({ default: m.WarrantyGuidelinesPage })));
const SitemapPage = lazy(() => pageLoaders.sitemap().then((m) => ({ default: m.SitemapPage })));
const NotFoundPage = lazy(() => pageLoaders['not-found']().then((m) => ({ default: m.NotFoundPage })));
const InstantIndexingPage = lazy(() => pageLoaders['instant-indexing']().then((m) => ({ default: m.InstantIndexingPage })));
const SmtpCategoryPage = lazy(() => pageLoaders.smtp().then((m) => ({ default: m.SmtpCategoryPage })));
const ReviewCategoryPage = lazy(() => pageLoaders.review().then((m) => ({ default: m.ReviewCategoryPage })));
const SmmCategoryPage = lazy(() => pageLoaders.smm().then((m) => ({ default: m.SmmCategoryPage })));
const AccountCategoryPage = lazy(() => pageLoaders.account().then((m) => ({ default: m.AccountCategoryPage })));

import { initGoogleAnalytics, trackPageView, trackAddToCart, trackRemoveFromCart, trackPurchase } from './utils/analytics';

import { ServiceProduct, CartItem } from './types';
import { servicesData, detailedServicesData, getServiceById } from './data/servicesData';
import { isKnownBlogSlug } from './data/blogSlugs';
import { calculateProductPricing, sanitizeCart } from './utils/pricing';
import { isSmtpProduct, isReviewProduct, isSmmProduct, isAccountProduct, getServiceIdFromSlugOrId, getServiceSlug, getProductPath, getProductFullUrl, getProductSeoTitle } from './utils/urlHelpers';
import { pushSpaHistory, initInstantLinkPrefetch, registerRoutePreloaders } from './utils/navigation';
import { Check } from 'lucide-react';

export type AppView = 
  | 'home' 
  | 'services-catalog' 
  | 'service-detail' 
  | 'smtp'
  | 'review'
  | 'smm'
  | 'account'
  | 'pricing' 
  | 'about' 
  | 'blog' 
  | 'faq' 
  | 'contact'
  | 'privacy'
  | 'terms'
  | 'warranty'
  | 'sitemap'
  | 'instant-indexing'
  | 'not-found';

function getInitialRoute(): { view: AppView; serviceId: string; invalidPath?: string; articleSlug?: string } {
  try {
    const rawPath = typeof window !== 'undefined' ? (window.location.pathname.replace(/\/+$/, '') || '/') : '/';
    const searchParams = typeof window !== 'undefined' ? new URLSearchParams(window.location.search) : new URLSearchParams();
    const viewParam = searchParams.get('view');
    const serviceParam = searchParams.get('service');
    const rawHash = typeof window !== 'undefined' ? (window.location.hash || '').replace(/^#\/?/, '').trim() : '';

    const effectivePath = rawHash && (
      rawHash.startsWith('service') || 
      rawHash.startsWith('gmail') ||
      rawHash.startsWith('smtp') || 
      rawHash.startsWith('smm') ||
      rawHash.startsWith('account') ||
      rawHash.startsWith('pricing') || 
      rawHash.startsWith('about') || 
      rawHash.startsWith('blog') || 
      rawHash.startsWith('faq') || 
      rawHash.startsWith('contact') ||
      rawHash.startsWith('privacy') ||
      rawHash.startsWith('terms') ||
      rawHash.startsWith('warranty') ||
      rawHash.startsWith('sitemap') ||
      rawHash === '404' ||
      rawHash === 'not-found'
    )
      ? '/' + rawHash
      : rawPath;

    if (effectivePath === '/404' || viewParam === '404' || viewParam === 'not-found') {
      return { view: 'not-found', serviceId: 'usa-gmail-accounts', invalidPath: effectivePath };
    }

    let targetServiceId: string | null = null;

    // Check direct /smtp/:slug (e.g. /smtp/buy-smtp-mailgun-accounts/ or /smtp/smtp-mailgun-accounts)
    if (effectivePath.startsWith('/smtp/')) {
      const parts = effectivePath.split('/').filter(Boolean);
      if (parts[1]) {
        const rawSlug = decodeURIComponent(parts[1]);
        const matchedId = getServiceIdFromSlugOrId(rawSlug);
        const matched = detailedServicesData.find((s) => s.id === matchedId || s.id === rawSlug);
        if (matched) {
          return { view: 'service-detail', serviceId: matched.id };
        } else {
          return { view: 'not-found', serviceId: 'smtp-mailgun-accounts', invalidPath: effectivePath };
        }
      }
    }

    // Check direct /review/:slug or /reviews/:slug (e.g. /review/buy-google-reviews/)
    if (effectivePath.startsWith('/review/') || effectivePath.startsWith('/reviews/')) {
      const parts = effectivePath.split('/').filter(Boolean);
      if (parts[1]) {
        const rawSlug = decodeURIComponent(parts[1]);
        const matchedId = getServiceIdFromSlugOrId(rawSlug);
        const matched = detailedServicesData.find((s) => s.id === matchedId || s.id === rawSlug);
        if (matched) {
          return { view: 'service-detail', serviceId: matched.id };
        } else {
          return { view: 'not-found', serviceId: 'buy-google-reviews', invalidPath: effectivePath };
        }
      }
    }

    // Check direct /smm/:slug (e.g. /smm/buy-instagram-smm-services/)
    if (effectivePath.startsWith('/smm/')) {
      const parts = effectivePath.split('/').filter(Boolean);
      if (parts[1]) {
        const rawSlug = decodeURIComponent(parts[1]);
        const matchedId = getServiceIdFromSlugOrId(rawSlug);
        const matched = detailedServicesData.find((s) => s.id === matchedId || s.id === rawSlug);
        if (matched) {
          return { view: 'service-detail', serviceId: matched.id };
        } else {
          return { view: 'not-found', serviceId: 'buy-instagram-smm-services', invalidPath: effectivePath };
        }
      }
    }

    // Check direct /account/:slug or /accounts/:slug (e.g. /account/buy-google-voice-accounts/)
    if (effectivePath.startsWith('/account/') || effectivePath.startsWith('/accounts/')) {
      const parts = effectivePath.split('/').filter(Boolean);
      if (parts[1]) {
        const rawSlug = decodeURIComponent(parts[1]);
        const matchedId = getServiceIdFromSlugOrId(rawSlug);
        const matched = detailedServicesData.find((s) => s.id === matchedId || s.id === rawSlug);
        if (matched) {
          return { view: 'service-detail', serviceId: matched.id };
        } else {
          return { view: 'not-found', serviceId: 'buy-google-voice-accounts', invalidPath: effectivePath };
        }
      }
    }

    // Check /gmail/:slug, /services/:slug, or /service/:slug
    if (effectivePath.startsWith('/gmail/') || effectivePath.startsWith('/services/') || effectivePath.startsWith('/service/')) {
      const parts = effectivePath.split('/').filter(Boolean);
      if (parts[1]) {
        const rawSlug = decodeURIComponent(parts[1]);
        const matchedId = getServiceIdFromSlugOrId(rawSlug);
        const matched = detailedServicesData.find((s) => s.id === matchedId || s.id === rawSlug);
        if (matched) {
          return { view: 'service-detail', serviceId: matched.id };
        } else {
          return { view: 'not-found', serviceId: 'usa-gmail-accounts', invalidPath: effectivePath };
        }
      }
    } else if (serviceParam) {
      targetServiceId = getServiceIdFromSlugOrId(serviceParam);
      const matched = detailedServicesData.find((s) => s.id === targetServiceId);
      if (matched) {
        return { view: 'service-detail', serviceId: matched.id };
      }
    }

    // Direct blog guide article check: /blog/:slug or /guides/:slug
    if (effectivePath.startsWith('/blog/') || effectivePath.startsWith('/guides/')) {
      const parts = effectivePath.split('/');
      if (parts[2]) {
        const slug = decodeURIComponent(parts[2]);
        if (isKnownBlogSlug(slug)) {
          return { view: 'blog', serviceId: 'usa-gmail-accounts', articleSlug: slug };
        } else {
          return { view: 'not-found', serviceId: 'usa-gmail-accounts', invalidPath: effectivePath };
        }
      }
    }

    // Direct root-level product or blog slug fallback (e.g. /buy-usa-gmail-accounts or /buy-google-reviews)
    const singleSegment = effectivePath.replace(/^\//, '').replace(/\/+$/, '');
    if (singleSegment && !singleSegment.includes('/')) {
      const decodedSegment = decodeURIComponent(singleSegment);
      const directMatchedId = getServiceIdFromSlugOrId(decodedSegment);
      const directMatched = detailedServicesData.find((s) => s.id === directMatchedId || s.id === decodedSegment);
      if (directMatched) {
        return { view: 'service-detail', serviceId: directMatched.id };
      }
      if (isKnownBlogSlug(decodedSegment)) {
        return { view: 'blog', serviceId: 'usa-gmail-accounts', articleSlug: decodedSegment };
      }
    }

    if (viewParam === 'service-detail') {
      const matched = targetServiceId ? detailedServicesData.find((s) => s.id === targetServiceId) : detailedServicesData[0];
      return { view: 'service-detail', serviceId: (matched || detailedServicesData[0]).id };
    }

    if (effectivePath === '/' || effectivePath === '' || viewParam === 'home' || rawHash === 'home') {
      return { view: 'home', serviceId: 'usa-gmail-accounts' };
    }
    if (
      effectivePath === '/smtp' ||
      effectivePath === '/smtp-category' ||
      effectivePath === '/smtp-services' ||
      effectivePath === '/smtp-accounts' ||
      effectivePath === '/category/smtp' ||
      viewParam === 'smtp' ||
      rawHash === 'smtp' ||
      rawHash === 'smtp-services'
    ) {
      return { view: 'smtp', serviceId: 'smtp-mailgun-accounts' };
    }
    if (
      effectivePath === '/review' ||
      effectivePath === '/reviews' ||
      effectivePath === '/review-services' ||
      effectivePath === '/category/review' ||
      effectivePath === '/category/reviews' ||
      viewParam === 'review' ||
      viewParam === 'reviews' ||
      rawHash === 'review' ||
      rawHash === 'reviews'
    ) {
      return { view: 'review', serviceId: 'buy-google-reviews' };
    }
    if (
      effectivePath === '/smm' ||
      effectivePath === '/smm-services' ||
      effectivePath === '/smm-panel' ||
      effectivePath === '/category/smm' ||
      viewParam === 'smm' ||
      rawHash === 'smm' ||
      rawHash === 'smm-services'
    ) {
      return { view: 'smm', serviceId: 'buy-instagram-smm-services' };
    }
    if (
      effectivePath === '/account' ||
      effectivePath === '/accounts' ||
      effectivePath === '/account-services' ||
      effectivePath === '/category/account' ||
      effectivePath === '/category/accounts' ||
      viewParam === 'account' ||
      viewParam === 'accounts' ||
      rawHash === 'account' ||
      rawHash === 'accounts'
    ) {
      return { view: 'account', serviceId: 'buy-google-voice-accounts' };
    }
    if (
      effectivePath === '/gmail' ||
      effectivePath === '/category/gmail' ||
      effectivePath === '/services' || 
      effectivePath === '/services-catalog' || 
      effectivePath === '/products' || 
      effectivePath === '/shop' || 
      effectivePath === '/category' || 
      viewParam === 'gmail' ||
      viewParam === 'services' || 
      rawHash === 'gmail' ||
      rawHash === 'services' ||
      rawHash === 'products' ||
      rawHash === 'shop'
    ) {
      return { view: 'services-catalog', serviceId: 'usa-gmail-accounts' };
    }
    if (effectivePath === '/pricing' || viewParam === 'pricing' || rawHash === 'pricing') {
      return { view: 'pricing', serviceId: 'usa-gmail-accounts' };
    }
    if (effectivePath === '/about' || effectivePath === '/about-us' || viewParam === 'about' || rawHash === 'about' || rawHash === 'about-us') {
      return { view: 'about', serviceId: 'usa-gmail-accounts' };
    }
    if (effectivePath === '/blog' || effectivePath === '/guides' || viewParam === 'blog' || rawHash === 'blog' || rawHash === 'guides') {
      return { view: 'blog', serviceId: 'usa-gmail-accounts' };
    }
    if (effectivePath === '/faq' || viewParam === 'faq' || rawHash === 'faq') {
      return { view: 'faq', serviceId: 'usa-gmail-accounts' };
    }
    if (effectivePath === '/contact' || viewParam === 'contact' || rawHash === 'contact') {
      return { view: 'contact', serviceId: 'usa-gmail-accounts' };
    }
    if (effectivePath === '/privacy' || effectivePath === '/privacy-policy' || viewParam === 'privacy' || rawHash === 'privacy' || rawHash === 'privacy-policy') {
      return { view: 'privacy', serviceId: 'usa-gmail-accounts' };
    }
    if (effectivePath === '/terms' || effectivePath === '/terms-of-service' || viewParam === 'terms' || rawHash === 'terms' || rawHash === 'terms-of-service') {
      return { view: 'terms', serviceId: 'usa-gmail-accounts' };
    }
    if (
      effectivePath === '/warranty' || 
      effectivePath === '/warranty-guidelines' || 
      effectivePath === '/replacement-policy' || 
      viewParam === 'warranty' || 
      rawHash === 'warranty' || 
      rawHash === 'warranty-guidelines' ||
      rawHash === 'replacement-policy'
    ) {
      return { view: 'warranty', serviceId: 'usa-gmail-accounts' };
    }
    if (
      effectivePath === '/sitemap' || 
      effectivePath === '/html-sitemap' || 
      viewParam === 'sitemap' || 
      rawHash === 'sitemap' || 
      rawHash === 'html-sitemap'
    ) {
      return { view: 'sitemap', serviceId: 'usa-gmail-accounts' };
    }
    if (
      effectivePath === '/instant-indexing' || 
      effectivePath === '/instant-index' || 
      effectivePath === '/rank-math' || 
      effectivePath === '/rankmath' || 
      viewParam === 'instant-indexing' || 
      rawHash === 'instant-indexing' || 
      rawHash === 'instant-index'
    ) {
      return { view: 'instant-indexing', serviceId: 'usa-gmail-accounts' };
    }

    // Any unrecognized path returns 404
    return { view: 'not-found', serviceId: 'usa-gmail-accounts', invalidPath: effectivePath };
  } catch {
    // fallback
  }
  return { view: 'home', serviceId: 'usa-gmail-accounts' };
}

export default function App() {
  const initialRoute = getInitialRoute();
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem('buypvagmail_cart');
      return saved ? sanitizeCart(JSON.parse(saved)) : [];
    } catch {
      return [];
    }
  });

  const [activeSection, setActiveSection] = useState(initialRoute.view === 'home' ? 'home' : (initialRoute.view === 'service-detail' || initialRoute.view === 'services-catalog' ? 'services' : initialRoute.view));
  const [currentView, setCurrentView] = useState<AppView>(initialRoute.view);
  const [selectedServiceId, setSelectedServiceId] = useState<string>(initialRoute.serviceId);
  const [selectedArticleSlug, setSelectedArticleSlug] = useState<string | null>(initialRoute.articleSlug || null);
  const [invalidPath, setInvalidPath] = useState<string | undefined>(initialRoute.invalidPath);

  const [isOrderModalOpen, setIsOrderModalOpen] = useState(false);
  const [orderModalProduct, setOrderModalProduct] = useState<ServiceProduct>(servicesData[0]);
  const [orderModalQuantity, setOrderModalQuantity] = useState<number>(1);
  const [orderModalPackageId, setOrderModalPackageId] = useState<string | undefined>(undefined);
  const [orderModalInitialStep, setOrderModalInitialStep] = useState<1 | 2>(1);
  const [isCartCheckout, setIsCartCheckout] = useState(false);
  const [cartDiscountPercent, setCartDiscountPercent] = useState(0);
  const [cartCouponCode, setCartCouponCode] = useState('');
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckerModalOpen, setIsCheckerModalOpen] = useState(false);
  const [isTrackingModalOpen, setIsTrackingModalOpen] = useState(false);
  const [isSeoAnalyticsOpen, setIsSeoAnalyticsOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [enhancementsReady, setEnhancementsReady] = useState(false);

  // Register lazy page chunk preloaders and hover/touch intent prefetcher for 0ms navigation
  useEffect(() => {
    registerRoutePreloaders(pageLoaders);
    return initInstantLinkPrefetch();
  }, []);

  // Defer non-critical UI enhancements & silently warm checkout/email channels after first paint
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const warmIdleTasks = () => {
      setEnhancementsReady(true);
      void preloadOrderModal().catch(() => {});
      void preloadCartDrawer().catch(() => {});
      void import('./utils/emailNotifications')
        .then((m) => m.warmEmailNotificationChannel())
        .catch(() => {});
    };
    const win = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout?: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    if (typeof win.requestIdleCallback === 'function') {
      const id = win.requestIdleCallback(warmIdleTasks, { timeout: 700 });
      return () => win.cancelIdleCallback?.(id);
    }
    const timer = window.setTimeout(warmIdleTasks, 250);
    return () => window.clearTimeout(timer);
  }, []);

  // SEO & Dynamic Metadata Engine (Title, Meta Description, Canonical, OG Tags & Robots)
  useEffect(() => {
    let cancelled = false;
    const applySeoMetadata = async () => {
    try {
      let pageTitle = 'Buy PVA Gmail Accounts (2008–2025 Aged & USA Verified) | BuyPvaGmail';
      let pageDesc = 'Buy 100% Phone Verified (PVA) USA Aged Gmail Accounts (2008–2025). Clean residential IPs, recovery email & 2FA secret key included. Instant auto-delivery & 7-day warranty.';
      let pageUrl = 'https://buypvagmail.com/';
      let isRobotsIndex = true;

      if (currentView === 'service-detail') {
        const product = getServiceById(selectedServiceId) || detailedServicesData[0];
        pageTitle = getProductSeoTitle(product);
        pageDesc = `${product.shortDesc} Unit price from $${product.unitPrice.toFixed(2)}. 100% real SIM verified, 2FA secret key, recovery email & 7-day free replacement guarantee.`;
        pageUrl = getProductFullUrl(product);
      } else if (currentView === 'services-catalog') {
        pageTitle = 'PVA & Aged Gmail Accounts Catalog (USA, Global, 2008–2025) | BuyPvaGmail';
        pageDesc = 'Explore our verified inventory of USA PVA, 2008–2025 Aged Mix, Google Maps Review, and Google Ads media buying Gmail accounts with instant delivery.';
        pageUrl = 'https://buypvagmail.com/gmail';
      } else if (currentView === 'smtp') {
        pageTitle = 'Buy SMTP Accounts (Mailgun, Brevo, Dedicated Relay) | 50k-200k/mo - BuyPvaGmail';
        pageDesc = 'Buy pre-warmed high-deliverability SMTP accounts (Mailgun, Brevo & Dedicated Relays). 50k to 200k monthly sending limits, clean IPs, and SPF/DKIM/DMARC configured.';
        pageUrl = 'https://buypvagmail.com/smtp';
      } else if (currentView === 'review') {
        pageTitle = 'Buy Google & Trustpilot Reviews (Local Guide & Verified Accounts) | BuyPvaGmail';
        pageDesc = 'Buy sticky Google Maps and Trustpilot reviews from aged Local Guide profiles and verified accounts. Guaranteed high stick rate and 7-day replacement warranty.';
        pageUrl = 'https://buypvagmail.com/review';
      } else if (currentView === 'smm') {
        pageTitle = 'Buy SMM Services (Instagram, YouTube, TikTok & Facebook Growth) | BuyPvaGmail';
        pageDesc = 'High-retention SMM growth packs for Instagram followers, YouTube monetization subscribers & watch hours, TikTok Live-ready followers, and Facebook Page likes.';
        pageUrl = 'https://buypvagmail.com/smm';
      } else if (currentView === 'account') {
        pageTitle = 'Buy Verified Accounts (Google Voice, Aged LinkedIn, Facebook & Instagram) | BuyPvaGmail';
        pageDesc = 'Order USA verified Google Voice numbers, outreach-ready aged LinkedIn accounts (50+ to 500+ connections), and aged Facebook & Instagram PVA profiles with 2FA & cookies.';
        pageUrl = 'https://buypvagmail.com/account';
      } else if (currentView === 'pricing') {
        pageTitle = 'PVA Gmail Wholesale Pricing & Tiered Volume Discounts | BuyPvaGmail';
        pageDesc = 'Wholesale pricing tiers for marketing agencies and lead generators. Up to 30% volume discount on bulk orders of verified USA & aged Gmail accounts.';
        pageUrl = 'https://buypvagmail.com/pricing';
      } else if (currentView === 'blog') {
        pageTitle = 'Gmail Warmup Guides & Agency SOP Protocols | BuyPvaGmail';
        pageDesc = 'Expert guides on anti-detect browser setup, residential proxy configuration, 2FA TOTP login, and warming protocols for maximum inbox delivery.';
        pageUrl = selectedArticleSlug
          ? `https://buypvagmail.com/blog/${selectedArticleSlug}`
          : 'https://buypvagmail.com/blog';
      } else if (currentView === 'faq') {
        pageTitle = 'Frequently Asked Questions (FAQ) — Buying PVA Accounts | BuyPvaGmail';
        pageDesc = 'Clear answers on PVA verification methods, replacement guarantees, delivery formats, cryptocurrency checkout, and multi-login security.';
        pageUrl = 'https://buypvagmail.com/faq';
      } else if (currentView === 'about') {
        pageTitle = 'About Us — Authoritative Supplier of Verified PVA Gmail | BuyPvaGmail';
        pageDesc = 'Learn how BuyPvaGmail delivers carrier SIM-verified and aged Gmail accounts to over 6,940+ digital marketing agencies and media buyers worldwide.';
        pageUrl = 'https://buypvagmail.com/about';
      } else if (currentView === 'contact') {
        pageTitle = 'Contact 24/7 Support Desk — Telegram, WhatsApp & Email | BuyPvaGmail';
        pageDesc = 'Connect with our live technical support desk on Telegram (@BuyPvaGmail) and WhatsApp (+1-253-408-0049) for instant account support and bulk quotes.';
        pageUrl = 'https://buypvagmail.com/contact';
      } else if (currentView === 'privacy') {
        pageTitle = 'Privacy Policy — Confidentiality & Order Data Protection | BuyPvaGmail';
        pageDesc = 'Read our customer data protection protocols, zero-log policy, and encrypted checkout security standards.';
        pageUrl = 'https://buypvagmail.com/privacy';
      } else if (currentView === 'terms') {
        pageTitle = 'Terms of Service — PVA Delivery & Usage Policy | BuyPvaGmail';
        pageDesc = 'Official service agreement, delivery specifications, acceptable usage guidelines, and warranty terms.';
        pageUrl = 'https://buypvagmail.com/terms';
      } else if (currentView === 'warranty') {
        pageTitle = '7-Day Free Replacement Guarantee & Warranty Policy | BuyPvaGmail';
        pageDesc = 'Comprehensive 7-day 1-to-1 account replacement policy covering login checkpoints, password invalidations, and disabled states.';
        pageUrl = 'https://buypvagmail.com/warranty';
      } else if (currentView === 'sitemap') {
        pageTitle = 'HTML Sitemap Index — All Pages, Services & Guides | BuyPvaGmail';
        pageDesc = 'Complete directory of all BuyPvaGmail verified product tiers, 2008–2025 vintage accounts, technical guides, and legal resources.';
        pageUrl = 'https://buypvagmail.com/sitemap';
      } else if (currentView === 'instant-indexing') {
        pageTitle = 'Rank Math SEO Instant Indexing Console & API Fast Dispatcher | BuyPvaGmail';
        pageDesc = 'Directly dispatch fast indexing notifications to Google Indexing API v3, Microsoft Bing, and Yandex via IndexNow Protocol with verified cryptographic keys.';
        pageUrl = 'https://buypvagmail.com/instant-indexing';
      } else if (currentView === 'not-found') {
        pageTitle = '404 - Page Not Found | BuyPvaGmail';
        pageDesc = 'The requested page could not be located. Search our inventory of verified USA PVA and 2008–2025 aged Gmail accounts.';
        pageUrl = 'https://buypvagmail.com/404';
        isRobotsIndex = false;
      }

      // Update Document Title
      document.title = pageTitle;

      // Update Meta Tags
      const setMeta = (nameAttr: string, nameValue: string, contentValue: string) => {
        let meta = document.querySelector(`meta[${nameAttr}="${nameValue}"]`);
        if (!meta) {
          meta = document.createElement('meta');
          meta.setAttribute(nameAttr, nameValue);
          document.head.appendChild(meta);
        }
        meta.setAttribute('content', contentValue);
      };

      setMeta('name', 'description', pageDesc);
      setMeta('name', 'title', pageTitle);
      setMeta('property', 'og:title', pageTitle);
      setMeta('property', 'og:description', pageDesc);
      setMeta('property', 'og:url', pageUrl);
      setMeta('name', 'twitter:title', pageTitle);
      setMeta('name', 'twitter:description', pageDesc);
      setMeta('name', 'twitter:url', pageUrl);

      const robotsDirective = isRobotsIndex
        ? 'index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1'
        : 'noindex, follow';
      setMeta('name', 'robots', robotsDirective);
      setMeta('name', 'googlebot', robotsDirective);
      setMeta('name', 'bingbot', robotsDirective);

      // Update Canonical Link
      let canonicalLink = document.querySelector('link[rel="canonical"]');
      if (!canonicalLink) {
        canonicalLink = document.createElement('link');
        canonicalLink.setAttribute('rel', 'canonical');
        document.head.appendChild(canonicalLink);
      }
      canonicalLink.setAttribute('href', pageUrl);

      // Inject / Update Dynamic BreadcrumbList Structured Data (Schema.org)
      let breadcrumbScript = document.getElementById('dynamic-breadcrumb-schema');
      if (!breadcrumbScript) {
        breadcrumbScript = document.createElement('script');
        breadcrumbScript.id = 'dynamic-breadcrumb-schema';
        breadcrumbScript.setAttribute('type', 'application/ld+json');
        document.head.appendChild(breadcrumbScript);
      }

      const breadcrumbItems = [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://buypvagmail.com/"
        }
      ];

      if (currentView === 'service-detail') {
        const product = getServiceById(selectedServiceId) || detailedServicesData[0];
        const isSmtp = isSmtpProduct(product);
        const isReview = isReviewProduct(product);
        const isSmm = isSmmProduct(product);
        const isAccount = isAccountProduct(product);
        breadcrumbItems.push({
          "@type": "ListItem",
          "position": 2,
          "name": isAccount ? "Account Services" : isSmm ? "SMM Services" : isReview ? "Review Accounts" : isSmtp ? "SMTP Accounts" : "Gmail",
          "item": isAccount ? "https://buypvagmail.com/account" : isSmm ? "https://buypvagmail.com/smm" : isReview ? "https://buypvagmail.com/review" : isSmtp ? "https://buypvagmail.com/smtp" : "https://buypvagmail.com/gmail"
        });
        breadcrumbItems.push({
          "@type": "ListItem",
          "position": 3,
          "name": product.name,
          "item": getProductFullUrl(product)
        });
      } else if (currentView === 'services-catalog') {
        breadcrumbItems.push({
          "@type": "ListItem",
          "position": 2,
          "name": "Gmail Catalog",
          "item": "https://buypvagmail.com/gmail"
        });
      } else if (currentView === 'smtp') {
        breadcrumbItems.push({
          "@type": "ListItem",
          "position": 2,
          "name": "SMTP Accounts",
          "item": "https://buypvagmail.com/smtp"
        });
      } else if (currentView === 'review') {
        breadcrumbItems.push({
          "@type": "ListItem",
          "position": 2,
          "name": "Review Accounts",
          "item": "https://buypvagmail.com/review"
        });
      } else if (currentView === 'smm') {
        breadcrumbItems.push({
          "@type": "ListItem",
          "position": 2,
          "name": "SMM Services",
          "item": "https://buypvagmail.com/smm"
        });
      } else if (currentView === 'account') {
        breadcrumbItems.push({
          "@type": "ListItem",
          "position": 2,
          "name": "Account Services",
          "item": "https://buypvagmail.com/account"
        });
      } else if (currentView === 'blog') {
        breadcrumbItems.push({
          "@type": "ListItem",
          "position": 2,
          "name": "Guides & Blog",
          "item": "https://buypvagmail.com/blog"
        });
      } else if (currentView !== 'home') {
        const cleanName = currentView.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
        breadcrumbItems.push({
          "@type": "ListItem",
          "position": 2,
          "name": cleanName,
          "item": pageUrl
        });
      }

      breadcrumbScript.textContent = JSON.stringify({
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": breadcrumbItems
      });

      // Inject / Update Dynamic Product Structured Data (Schema.org / Merchant Listings)
      // Only present on individual purchasable product pages (/gmail/:id or /services/:id)
      let productScript = document.getElementById('dynamic-product-schema');
      if (currentView === 'service-detail') {
        if (!productScript) {
          productScript = document.createElement('script');
          productScript.id = 'dynamic-product-schema';
          productScript.setAttribute('type', 'application/ld+json');
          document.head.appendChild(productScript);
        }
        const product = getServiceById(selectedServiceId) || detailedServicesData[0];
        const productUrl = getProductFullUrl(product);
        const productImage = isSmtpProduct(product)
          ? `https://buypvagmail.com/images/products/${getServiceSlug(product)}.png`
          : `https://buypvagmail.com/images/products/${product.id}.png`;

        const skuMap: Record<string, string> = {
          'usa-gmail-accounts': 'PVA-USA-2025',
          'pva-gmail-accounts': 'PVA-GLOBAL-2025',
          'new-gmail-accounts': 'FRESH-PVA-2025',
          'aged-mix-country-gmail': 'AGED-2008-2025',
          'aged-gmail-for-reviews': 'AGED-GMB-REVIEW',
          'aged-gmail-for-google-ads': 'AGED-GADS-PRO',
          'smtp-mailgun-accounts': 'BPG-SMTP-MAILGUN-01',
          'smtp-brevo-accounts': 'BPG-SMTP-BREVO-02',
          'smtp-relay-services-account': 'BPG-SMTP-RELAY-03',
          'buy-google-reviews': 'BPG-GOOGLE-REVIEWS-01',
          'buy-truatpilot-reviews': 'BPG-TRUSTPILOT-REVIEWS-02',
          'buy-instagram-smm-services': 'BPG-SMM-IG-01',
          'buy-youtube-smm-services': 'BPG-SMM-YT-02',
          'buy-tiktok-facebook-smm-services': 'BPG-SMM-TTFB-03',
          'buy-google-voice-accounts': 'BPG-ACCT-GV-01',
          'buy-linkedin-accounts': 'BPG-ACCT-LI-02',
          'buy-facebook-instagram-accounts': 'BPG-ACCT-FBIG-03'
        };
        const sku = skuMap[product.id] || `BPG-${product.id.toUpperCase()}`;

        const productSchema = {
          "@context": "https://schema.org",
          "@type": "Product",
          "@id": `${productUrl}#product`,
          "name": product.name,
          "description": product.shortDescription || product.description,
          "image": [productImage],
          "sku": sku,
          "brand": {
            "@type": "Brand",
            "name": "BuyPvaGmail"
          },
          "offers": {
            "@type": "Offer",
            "url": productUrl,
            "priceCurrency": "USD",
            "price": product.unitPrice.toFixed(2),
            "priceValidUntil": "2027-12-31",
            "itemCondition": "https://schema.org/NewCondition",
            "availability": "https://schema.org/InStock",
            "seller": {
              "@type": "Organization",
              "name": "BuyPvaGmail",
              "url": "https://buypvagmail.com/"
            }
          },
          "aggregateRating": {
            "@type": "AggregateRating",
            "ratingValue": product.rating.toFixed(2),
            "reviewCount": product.reviewsCount,
            "bestRating": "5",
            "worstRating": "1"
          }
        };
        productScript.textContent = JSON.stringify(productSchema);
      } else if (productScript) {
        productScript.remove();
      }

      // Inject / Update Dynamic BlogPosting Structured Data (Schema.org) lazily only on article views
      let articleScript = document.getElementById('dynamic-article-schema');
      if (currentView === 'blog' && selectedArticleSlug) {
        const { blogGuides } = await import('./data/blogData');
        if (cancelled) return;
        const guide = blogGuides.find((g) => g.slug === selectedArticleSlug);
        if (guide) {
          const articleTitle = `${guide.title} | BuyPvaGmail`;
          document.title = articleTitle;
          setMeta('name', 'description', guide.excerpt);
          setMeta('name', 'title', articleTitle);
          setMeta('property', 'og:title', articleTitle);
          setMeta('property', 'og:description', guide.excerpt);
          setMeta('name', 'twitter:title', articleTitle);
          setMeta('name', 'twitter:description', guide.excerpt);

          if (!articleScript) {
            articleScript = document.createElement('script');
            articleScript.id = 'dynamic-article-schema';
            articleScript.setAttribute('type', 'application/ld+json');
            document.head.appendChild(articleScript);
          }
          const articleUrl = `https://buypvagmail.com/blog/${guide.slug}`;
          const articleImageUrl = guide.image.startsWith('http')
            ? guide.image
            : `https://buypvagmail.com${guide.image.startsWith('/') ? guide.image : `/${guide.image}`}`;

          const articleSchema = {
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            "@id": `${articleUrl}#article`,
            "headline": guide.title,
            "description": guide.excerpt,
            "image": [articleImageUrl],
            "datePublished": "2026-09-20T08:00:00+00:00",
            "dateModified": "2026-09-29T12:00:00+00:00",
            "inLanguage": "en-US",
            "mainEntityOfPage": {
              "@type": "WebPage",
              "@id": articleUrl
            },
            "author": {
              "@type": "Organization",
              "name": "BuyPvaGmail Technical Research Team",
              "url": "https://buypvagmail.com/about"
            },
            "publisher": {
              "@type": "Organization",
              "name": "BuyPvaGmail",
              "url": "https://buypvagmail.com/",
              "logo": {
                "@type": "ImageObject",
                "url": "https://buypvagmail.com/logo.png"
              }
            },
            "articleBody": guide.content.join(" "),
            "keywords": guide.tags.join(", ")
          };
          articleScript.textContent = JSON.stringify(articleSchema);
        } else if (articleScript) {
          articleScript.remove();
        }
      } else if (articleScript) {
        articleScript.remove();
      }

      // Trigger Google Analytics 4 SPA page view telemetry
      trackPageView(pageUrl.replace('https://buypvagmail.com', '') || '/', document.title || pageTitle);
    } catch {
      // ignore
    }
    };
    void applySeoMetadata();
    return () => {
      cancelled = true;
    };
  }, [currentView, selectedServiceId, selectedArticleSlug]);

  // Canonicalize address bar URL for SMTP or legacy paths
  useEffect(() => {
    if (typeof window === 'undefined') return;
    try {
      if (currentView === 'service-detail') {
        const product = getServiceById(selectedServiceId);
        if (product) {
          const canonicalPath = getProductPath(product);
          const currentPath = window.location.pathname;
          if (
            (currentPath.includes('smtp-mailgun-accounts') || 
             currentPath.includes('smtp-brevo-accounts') || 
             currentPath.includes('smtp-relay-services-account') ||
             (isSmtpProduct(product) && !currentPath.startsWith('/smtp/'))) &&
            currentPath !== canonicalPath
          ) {
            window.history.replaceState({ view: 'service-detail', serviceId: product.id }, '', canonicalPath);
          }
        }
      }
    } catch {
      // ignore
    }
  }, [currentView, selectedServiceId]);

  // Defer non-critical GA initialization to idle time so initial render is unblocked
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const runInit = () => {
      try {
        initGoogleAnalytics();
      } catch {
        // ignore
      }
    };
    const win = window as Window & {
      requestIdleCallback?: (cb: () => void) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    if (typeof win.requestIdleCallback === 'function') {
      const idleId = win.requestIdleCallback(runInit);
      return () => {
        if (typeof win.cancelIdleCallback === 'function') {
          win.cancelIdleCallback(idleId);
        }
      };
    }
    const timer = window.setTimeout(runInit, 0);
    return () => window.clearTimeout(timer);
  }, []);

  // Clean URL and View Synchronization with standard pathnames (/contact, /blog, /services, /services/:id, etc.)
  useEffect(() => {
    const handleUrlRouting = () => {
      try {
        const rawPath = window.location.pathname.replace(/\/+$/, '') || '/';
        const searchParams = new URLSearchParams(window.location.search);
        const viewParam = searchParams.get('view');
        const serviceParam = searchParams.get('service');
        const rawHash = (window.location.hash || '').replace(/^#\/?/, '').trim();

        // Effective path can come from pathname or hash
        const effectivePath = rawHash && (
          rawHash.startsWith('service') || 
          rawHash.startsWith('gmail') || 
          rawHash.startsWith('smtp') || 
          rawHash.startsWith('smm') ||
          rawHash.startsWith('account') ||
          rawHash.startsWith('pricing') || 
          rawHash.startsWith('about') || 
          rawHash.startsWith('blog') || 
          rawHash.startsWith('faq') || 
          rawHash.startsWith('contact') ||
          rawHash.startsWith('privacy') ||
          rawHash.startsWith('terms') ||
          rawHash.startsWith('warranty') ||
          rawHash.startsWith('sitemap') ||
          rawHash === '404' ||
          rawHash === 'not-found'
        )
          ? '/' + rawHash
          : rawPath;

        if (effectivePath === '/404' || viewParam === '404' || viewParam === 'not-found') {
          setCurrentView('not-found');
          setActiveSection('not-found');
          setInvalidPath(effectivePath);
          window.scrollTo({ top: 0, behavior: 'smooth' });
          return;
        }

        // Match service detail: /smtp/:slug (e.g. /smtp/buy-smtp-mailgun-accounts/)
        if (effectivePath.startsWith('/smtp/')) {
          const parts = effectivePath.split('/').filter(Boolean);
          if (parts[1]) {
            const rawSlug = decodeURIComponent(parts[1]);
            const matchedId = getServiceIdFromSlugOrId(rawSlug);
            const matchedService = getServiceById(matchedId) || detailedServicesData.find((s) => s.id === rawSlug);
            if (matchedService) {
              setSelectedServiceId(matchedService.id);
              setCurrentView('service-detail');
              setActiveSection('smtp');
              window.scrollTo({ top: 0, behavior: 'smooth' });
              return;
            } else {
              setCurrentView('not-found');
              setActiveSection('not-found');
              setInvalidPath(effectivePath);
              window.scrollTo({ top: 0, behavior: 'smooth' });
              return;
            }
          }
        }

        // Match service detail: /review/:slug (e.g. /review/buy-google-reviews/)
        if (effectivePath.startsWith('/review/') || effectivePath.startsWith('/reviews/')) {
          const parts = effectivePath.split('/').filter(Boolean);
          if (parts[1]) {
            const rawSlug = decodeURIComponent(parts[1]);
            const matchedId = getServiceIdFromSlugOrId(rawSlug);
            const matchedService = getServiceById(matchedId) || detailedServicesData.find((s) => s.id === rawSlug);
            if (matchedService) {
              setSelectedServiceId(matchedService.id);
              setCurrentView('service-detail');
              setActiveSection('review');
              window.scrollTo({ top: 0, behavior: 'smooth' });
              return;
            } else {
              setCurrentView('not-found');
              setActiveSection('not-found');
              setInvalidPath(effectivePath);
              window.scrollTo({ top: 0, behavior: 'smooth' });
              return;
            }
          }
        }

        // Match service detail: /smm/:slug (e.g. /smm/buy-instagram-smm-services/)
        if (effectivePath.startsWith('/smm/')) {
          const parts = effectivePath.split('/').filter(Boolean);
          if (parts[1]) {
            const rawSlug = decodeURIComponent(parts[1]);
            const matchedId = getServiceIdFromSlugOrId(rawSlug);
            const matchedService = getServiceById(matchedId) || detailedServicesData.find((s) => s.id === rawSlug);
            if (matchedService) {
              setSelectedServiceId(matchedService.id);
              setCurrentView('service-detail');
              setActiveSection('smm');
              window.scrollTo({ top: 0, behavior: 'smooth' });
              return;
            } else {
              setCurrentView('not-found');
              setActiveSection('not-found');
              setInvalidPath(effectivePath);
              window.scrollTo({ top: 0, behavior: 'smooth' });
              return;
            }
          }
        }

        // Match service detail: /account/:slug or /accounts/:slug (e.g. /account/buy-google-voice-accounts/)
        if (effectivePath.startsWith('/account/') || effectivePath.startsWith('/accounts/')) {
          const parts = effectivePath.split('/').filter(Boolean);
          if (parts[1]) {
            const rawSlug = decodeURIComponent(parts[1]);
            const matchedId = getServiceIdFromSlugOrId(rawSlug);
            const matchedService = getServiceById(matchedId) || detailedServicesData.find((s) => s.id === rawSlug);
            if (matchedService) {
              setSelectedServiceId(matchedService.id);
              setCurrentView('service-detail');
              setActiveSection('account');
              window.scrollTo({ top: 0, behavior: 'smooth' });
              return;
            } else {
              setCurrentView('not-found');
              setActiveSection('not-found');
              setInvalidPath(effectivePath);
              window.scrollTo({ top: 0, behavior: 'smooth' });
              return;
            }
          }
        }

        // Match service detail: /gmail/:slug, /services/:slug, or /service/:slug
        let targetServiceId: string | null = null;
        if (effectivePath.startsWith('/gmail/') || effectivePath.startsWith('/services/') || effectivePath.startsWith('/service/')) {
          const parts = effectivePath.split('/').filter(Boolean);
          if (parts[1]) {
            const rawSlug = decodeURIComponent(parts[1]);
            const matchedId = getServiceIdFromSlugOrId(rawSlug);
            const matchedService = getServiceById(matchedId) || detailedServicesData.find((s) => s.id === rawSlug);
            if (matchedService) {
              setSelectedServiceId(matchedService.id);
              setCurrentView('service-detail');
              setActiveSection(matchedService.category === 'smtp' ? 'smtp' : 'services');
              window.scrollTo({ top: 0, behavior: 'smooth' });
              return;
            } else {
              setCurrentView('not-found');
              setActiveSection('not-found');
              setInvalidPath(effectivePath);
              window.scrollTo({ top: 0, behavior: 'smooth' });
              return;
            }
          }
        } else if (serviceParam) {
          targetServiceId = getServiceIdFromSlugOrId(serviceParam);
          const matchedService = getServiceById(targetServiceId);
          if (matchedService) {
            setSelectedServiceId(matchedService.id);
            setCurrentView('service-detail');
            setActiveSection(matchedService.category === 'smtp' ? 'smtp' : 'services');
            window.scrollTo({ top: 0, behavior: 'smooth' });
            return;
          }
        }

        if (viewParam === 'service-detail') {
          const matchedService = targetServiceId ? (getServiceById(targetServiceId) || detailedServicesData[0]) : detailedServicesData[0];
          setSelectedServiceId(matchedService.id);
          setCurrentView('service-detail');
          setActiveSection(matchedService.category === 'smtp' ? 'smtp' : 'services');
          window.scrollTo({ top: 0, behavior: 'smooth' });
          return;
        }


        // SMTP Category Page
        if (
          effectivePath === '/smtp' ||
          effectivePath === '/smtp-category' ||
          effectivePath === '/smtp-services' ||
          effectivePath === '/smtp-accounts' ||
          effectivePath === '/category/smtp' ||
          viewParam === 'smtp' ||
          rawHash === 'smtp' ||
          rawHash === 'smtp-services'
        ) {
          setCurrentView('smtp');
          setActiveSection('smtp');
          window.scrollTo({ top: 0, behavior: 'smooth' });
          return;
        }

        // Review Category Page
        if (
          effectivePath === '/review' ||
          effectivePath === '/reviews' ||
          effectivePath === '/review-services' ||
          effectivePath === '/category/review' ||
          effectivePath === '/category/reviews' ||
          viewParam === 'review' ||
          viewParam === 'reviews' ||
          rawHash === 'review' ||
          rawHash === 'reviews'
        ) {
          setCurrentView('review');
          setActiveSection('review');
          window.scrollTo({ top: 0, behavior: 'smooth' });
          return;
        }

        // SMM Category Page
        if (
          effectivePath === '/smm' ||
          effectivePath === '/smm-services' ||
          effectivePath === '/smm-panel' ||
          effectivePath === '/category/smm' ||
          viewParam === 'smm' ||
          rawHash === 'smm' ||
          rawHash === 'smm-services'
        ) {
          setCurrentView('smm');
          setActiveSection('smm');
          window.scrollTo({ top: 0, behavior: 'smooth' });
          return;
        }

        // Account Category Page
        if (
          effectivePath === '/account' ||
          effectivePath === '/accounts' ||
          effectivePath === '/account-services' ||
          effectivePath === '/category/account' ||
          effectivePath === '/category/accounts' ||
          viewParam === 'account' ||
          viewParam === 'accounts' ||
          rawHash === 'account' ||
          rawHash === 'accounts'
        ) {
          setCurrentView('account');
          setActiveSection('account');
          window.scrollTo({ top: 0, behavior: 'smooth' });
          return;
        }

        // Services Catalog (including /products, /shop, /category, /gmail)
        if (
          effectivePath === '/services' ||
          effectivePath === '/services-catalog' ||
          effectivePath === '/gmail' ||
          effectivePath === '/category/gmail' ||
          effectivePath === '/products' ||
          effectivePath === '/shop' ||
          effectivePath === '/category' ||
          viewParam === 'services' ||
          viewParam === 'services-catalog' ||
          viewParam === 'gmail' ||
          rawHash === 'services' ||
          rawHash === 'gmail' ||
          rawHash === 'products' ||
          rawHash === 'shop'
        ) {
          setCurrentView('services-catalog');
          setActiveSection('services');
          window.scrollTo({ top: 0, behavior: 'smooth' });
          return;
        }

        // Pricing
        if (effectivePath === '/pricing' || viewParam === 'pricing' || rawHash === 'pricing') {
          setCurrentView('pricing');
          setActiveSection('pricing');
          window.scrollTo({ top: 0, behavior: 'smooth' });
          return;
        }

        // About
        if (
          effectivePath === '/about' ||
          effectivePath === '/about-us' ||
          viewParam === 'about' ||
          rawHash === 'about' ||
          rawHash === 'about-us'
        ) {
          setCurrentView('about');
          setActiveSection('about');
          window.scrollTo({ top: 0, behavior: 'smooth' });
          return;
        }

        // Direct blog guide article check: /blog/:slug or /guides/:slug
        if (effectivePath.startsWith('/blog/') || effectivePath.startsWith('/guides/')) {
          const parts = effectivePath.split('/');
          if (parts[2]) {
            const slug = decodeURIComponent(parts[2]);
            if (isKnownBlogSlug(slug)) {
              setSelectedArticleSlug(slug);
              setCurrentView('blog');
              setActiveSection('blog');
              window.scrollTo({ top: 0, behavior: 'auto' });
              return;
            } else {
              setCurrentView('not-found');
              setActiveSection('not-found');
              setInvalidPath(effectivePath);
              window.scrollTo({ top: 0, behavior: 'auto' });
              return;
            }
          }
        }

        // Blog / Guides Overview
        if (
          effectivePath === '/blog' ||
          effectivePath === '/guides' ||
          viewParam === 'blog' ||
          rawHash === 'blog' ||
          rawHash === 'guides'
        ) {
          setSelectedArticleSlug(null);
          setCurrentView('blog');
          setActiveSection('blog');
          window.scrollTo({ top: 0, behavior: 'smooth' });
          return;
        }

        // FAQ
        if (effectivePath === '/faq' || viewParam === 'faq' || rawHash === 'faq') {
          setCurrentView('faq');
          setActiveSection('faq');
          window.scrollTo({ top: 0, behavior: 'smooth' });
          return;
        }

        // Contact
        if (effectivePath === '/contact' || viewParam === 'contact' || rawHash === 'contact') {
          setCurrentView('contact');
          setActiveSection('contact');
          window.scrollTo({ top: 0, behavior: 'smooth' });
          return;
        }

        // Privacy Policy
        if (
          effectivePath === '/privacy' || 
          effectivePath === '/privacy-policy' || 
          viewParam === 'privacy' || 
          rawHash === 'privacy' || 
          rawHash === 'privacy-policy'
        ) {
          setCurrentView('privacy');
          setActiveSection('privacy');
          window.scrollTo({ top: 0, behavior: 'smooth' });
          return;
        }

        // Terms of Service
        if (
          effectivePath === '/terms' || 
          effectivePath === '/terms-of-service' || 
          viewParam === 'terms' || 
          rawHash === 'terms' || 
          rawHash === 'terms-of-service'
        ) {
          setCurrentView('terms');
          setActiveSection('terms');
          window.scrollTo({ top: 0, behavior: 'smooth' });
          return;
        }

        // Warranty Guidelines
        if (
          effectivePath === '/warranty' || 
          effectivePath === '/warranty-guidelines' || 
          effectivePath === '/replacement-policy' || 
          viewParam === 'warranty' || 
          rawHash === 'warranty' || 
          rawHash === 'warranty-guidelines' ||
          rawHash === 'replacement-policy'
        ) {
          setCurrentView('warranty');
          setActiveSection('warranty');
          window.scrollTo({ top: 0, behavior: 'smooth' });
          return;
        }

        // Sitemap
        if (
          effectivePath === '/sitemap' || 
          effectivePath === '/html-sitemap' || 
          viewParam === 'sitemap' || 
          rawHash === 'sitemap' || 
          rawHash === 'html-sitemap'
        ) {
          setCurrentView('sitemap');
          setActiveSection('sitemap');
          window.scrollTo({ top: 0, behavior: 'smooth' });
          return;
        }

        // Instant Indexing (Rank Math & IndexNow)
        if (
          effectivePath === '/instant-indexing' || 
          effectivePath === '/instant-index' || 
          effectivePath === '/rank-math' || 
          effectivePath === '/rankmath' || 
          viewParam === 'instant-indexing' || 
          rawHash === 'instant-indexing' || 
          rawHash === 'instant-index'
        ) {
          setCurrentView('instant-indexing');
          setActiveSection('sitemap');
          window.scrollTo({ top: 0, behavior: 'smooth' });
          return;
        }

        // Home (/)
        if (effectivePath === '/' || effectivePath === '' || viewParam === 'home' || rawHash === 'home') {
          setCurrentView('home');
          setActiveSection('home');
          return;
        }

        // Any other unrecognized route -> 404
        setCurrentView('not-found');
        setActiveSection('not-found');
        setInvalidPath(effectivePath);
      } catch (err) {
        console.error('URL Routing error:', err);
        setCurrentView('home');
      }
    };

    window.addEventListener('popstate', handleUrlRouting);
    window.addEventListener('hashchange', handleUrlRouting);
    return () => {
      window.removeEventListener('popstate', handleUrlRouting);
      window.removeEventListener('hashchange', handleUrlRouting);
    };
  }, []);

  // Save cart to local storage
  useEffect(() => {
    try {
      localStorage.setItem('buypvagmail_cart', JSON.stringify(cart));
    } catch (e) {
      // Ignore storage errors
    }
  }, [cart]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3000);
  };

  const navigateToPage = (view: AppView, serviceId?: string, skipHistoryPush?: boolean, articleSlug?: string) => {
    let targetUrl = '/';

    if (view === 'service-detail') {
      const validId = serviceId || selectedServiceId || detailedServicesData[0].id;
      const targetService = detailedServicesData.find((s) => s.id === validId) || detailedServicesData[0];
      setSelectedServiceId(targetService.id);
      setCurrentView('service-detail');
      setActiveSection(
        isAccountProduct(targetService)
          ? 'account'
          : isSmmProduct(targetService)
            ? 'smm'
            : isSmtpProduct(targetService)
              ? 'smtp'
              : isReviewProduct(targetService)
                ? 'review'
                : 'services'
      );
      targetUrl = getProductPath(targetService);
    } else if (view === 'services-catalog') {
      setCurrentView('services-catalog');
      setActiveSection('services');
      targetUrl = '/gmail';
    } else if (view === 'smtp') {
      setCurrentView('smtp');
      setActiveSection('smtp');
      targetUrl = '/smtp';
    } else if (view === 'review') {
      setCurrentView('review');
      setActiveSection('review');
      targetUrl = '/review';
    } else if (view === 'smm') {
      setCurrentView('smm');
      setActiveSection('smm');
      targetUrl = '/smm';
    } else if (view === 'account') {
      setCurrentView('account');
      setActiveSection('account');
      targetUrl = '/account';
    } else if (view === 'pricing') {
      setCurrentView('pricing');
      setActiveSection('pricing');
      targetUrl = '/pricing';
    } else if (view === 'about') {
      setCurrentView('about');
      setActiveSection('about');
      targetUrl = '/about';
    } else if (view === 'blog') {
      setCurrentView('blog');
      setActiveSection('blog');
      if (articleSlug) {
        setSelectedArticleSlug(articleSlug);
        targetUrl = `/blog/${articleSlug}`;
      } else {
        setSelectedArticleSlug(null);
        targetUrl = '/blog';
      }
    } else if (view === 'faq') {
      setCurrentView('faq');
      setActiveSection('faq');
      targetUrl = '/faq';
    } else if (view === 'contact') {
      setCurrentView('contact');
      setActiveSection('contact');
      targetUrl = '/contact';
    } else if (view === 'privacy') {
      setCurrentView('privacy');
      setActiveSection('privacy');
      targetUrl = '/privacy';
    } else if (view === 'terms') {
      setCurrentView('terms');
      setActiveSection('terms');
      targetUrl = '/terms';
    } else if (view === 'warranty') {
      setCurrentView('warranty');
      setActiveSection('warranty');
      targetUrl = '/warranty';
    } else if (view === 'sitemap') {
      setCurrentView('sitemap');
      setActiveSection('sitemap');
      targetUrl = '/sitemap';
    } else if (view === 'instant-indexing') {
      setCurrentView('instant-indexing');
      setActiveSection('sitemap');
      targetUrl = '/instant-indexing';
    } else if (view === 'not-found') {
      setCurrentView('not-found');
      setActiveSection('not-found');
      targetUrl = '/404';
    } else {
      setCurrentView('home');
      setActiveSection('home');
      targetUrl = '/';
    }

    if (!skipHistoryPush) {
      pushSpaHistory(targetUrl, { view, serviceId });
    }

    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const isSameCartItem = (item: CartItem, productId: string, packageId?: string) => {
    const itemKey = (item.packageId || item.variantId || '').trim();
    const targetKey = (packageId || '').trim();
    return item.product.id === productId && itemKey === targetKey;
  };

  const handleAddToCart = (product: ServiceProduct, quantity: number, packageId?: string, packageName?: string) => {
    const pricing = calculateProductPricing(product, quantity, packageId, undefined, packageName);
    const resolvedPackageName = pricing.packageName || packageName;
    const resolvedPackageId = packageId || pricing.packageId;

    setCart((prev) => {
      const existingIndex = prev.findIndex((item) =>
        isSameCartItem(item, product.id, resolvedPackageId)
      );

      if (existingIndex > -1) {
        const updated = [...prev];
        const existingItem = updated[existingIndex];
        const isFixedSmtpPlan = pricing.isSmtp && !resolvedPackageId?.endsWith('-variant');

        if (isFixedSmtpPlan) {
          // Keep existing fixed SMTP monthly plan and show drawer
          return updated;
        }

        const newQty = existingItem.quantity + quantity;
        const newPricing = calculateProductPricing(
          existingItem.product,
          newQty,
          resolvedPackageId,
          undefined,
          existingItem.packageName || resolvedPackageName
        );

        updated[existingIndex] = {
          ...existingItem,
          quantity: newQty,
          totalPrice: newPricing.totalPrice,
          packageName: newPricing.packageName || existingItem.packageName || resolvedPackageName,
          packageId: resolvedPackageId,
          selectedVariant: newPricing.variantName || existingItem.selectedVariant || pricing.variantName,
          variantId: existingItem.variantId || pricing.variantId
        };
        return updated;
      } else {
        return [
          ...prev, 
          { 
            product, 
            quantity, 
            totalPrice: pricing.totalPrice,
            packageName: resolvedPackageName,
            packageId: resolvedPackageId,
            selectedVariant: pricing.variantName,
            variantId: pricing.variantId
          }
        ];
      }
    });

    const label = resolvedPackageName ? `${product.name} (${resolvedPackageName})` : `${quantity}x ${product.name}`;
    showToast(`Added ${label} to cart!`);
    setIsCartOpen(true);

    // GA4 Enhanced E-commerce track add to cart
    trackAddToCart({
      id: product.id,
      name: product.name,
      price: pricing.unitPrice,
      quantity,
      category: product.category === 'smtp' ? 'SMTP Sending Accounts' : 'PVA Gmail Accounts'
    });
  };

  const handleQuickBuy = (product: ServiceProduct, quantity: number, packageId?: string) => {
    setIsCartCheckout(false);
    setOrderModalProduct(product);
    setOrderModalQuantity(quantity);
    setOrderModalPackageId(packageId);
    setOrderModalInitialStep(2);
    setIsOrderModalOpen(true);

    // GA4 Enhanced E-commerce track intent
    trackAddToCart({
      id: product.id,
      name: product.name,
      price: product.unitPrice,
      quantity,
      category: product.category === 'smtp' ? 'SMTP Sending Accounts' : 'PVA Gmail Accounts'
    });
  };

  const handleUpdateCartQuantity = (productId: string, qty: number, packageId?: string) => {
    if (qty <= 0) {
      handleRemoveCartItem(productId, packageId);
      return;
    }
    setCart((prev) => {
      return prev.map((item) => {
        if (isSameCartItem(item, productId, packageId)) {
          const newPricing = calculateProductPricing(
            item.product,
            qty,
            item.packageId || item.variantId,
            undefined,
            item.packageName || item.selectedVariant
          );
          return {
            ...item,
            quantity: qty,
            totalPrice: newPricing.totalPrice
          };
        }
        return item;
      });
    });
  };

  const handleRemoveCartItem = (productId: string, packageId?: string) => {
    const itemToRemove = cart.find((i) => isSameCartItem(i, productId, packageId));
    setCart((prev) => prev.filter((item) => !isSameCartItem(item, productId, packageId)));
    if (itemToRemove) {
      const removedLabel = itemToRemove.packageName
        ? itemToRemove.packageName
        : itemToRemove.product.name;
      showToast(`Removed ${removedLabel} from cart`);
      trackRemoveFromCart(itemToRemove.product.id, removedLabel);
    }
  };

  const handleClearCart = () => {
    setCart([]);
    showToast('Shopping cart cleared');
  };

  const handleOpenOrderModal = (productId?: string) => {
    setIsCartCheckout(false);
    setOrderModalInitialStep(1);
    if (productId) {
      const found = servicesData.find((p) => p.id === productId);
      if (found) {
        setOrderModalProduct(found);
        setOrderModalQuantity(found.baseQuantity);
        setOrderModalPackageId(found.packages?.[0]?.id);
      }
    } else {
      setOrderModalQuantity(orderModalProduct.baseQuantity || 1);
      setOrderModalPackageId(orderModalProduct.packages?.[0]?.id);
    }
    setIsOrderModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans antialiased selection:bg-blue-600 selection:text-white">
      
      {/* Stylish Zero-Lag Desktop Custom Cursor (deferred after first paint) */}
      {enhancementsReady && (
        <Suspense fallback={null}>
          <CustomCursor />
        </Suspense>
      )}

      {/* GPU-Accelerated Scroll Progress & Reveal Motion Engine */}
      <ScrollMotionEngine viewKey={currentView} />

      {/* Sticky Top Header */}
      <Header
        cart={cart}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenOrderModal={() => handleOpenOrderModal()}
        onOpenCheckerModal={() => setIsCheckerModalOpen(true)}
        onOpenTrackingModal={() => setIsTrackingModalOpen(true)}
        onOpenSeoAnalytics={() => setIsSeoAnalyticsOpen(true)}
        activeSection={activeSection}
        setActiveSection={setActiveSection}
        onNavigateToPage={(page, serviceId) => {
          navigateToPage(page as AppView, serviceId);
        }}
      />

      {/* Dynamic Page Router */}
      <main>
        <Suspense fallback={<div className="min-h-[60vh]" />}>
        {currentView === 'services-catalog' && (
          <ServicesCatalogPage
            onSelectServicePage={(id) => navigateToPage('service-detail', id)}
            onQuickBuy={handleQuickBuy}
            onAddToCart={handleAddToCart}
            onNavigateHome={() => navigateToPage('home')}
            onNavigateToSmtp={() => navigateToPage('smtp')}
          />
        )}

        {currentView === 'smtp' && (
          <SmtpCategoryPage
            onSelectServicePage={(id) => navigateToPage('service-detail', id)}
            onQuickBuy={handleQuickBuy}
            onAddToCart={handleAddToCart}
            onNavigateHome={() => navigateToPage('home')}
            onNavigateToPricing={() => navigateToPage('pricing')}
            onNavigateToContact={() => navigateToPage('contact')}
          />
        )}

        {currentView === 'review' && (
          <ReviewCategoryPage
            onSelectServicePage={(id) => navigateToPage('service-detail', id)}
            onQuickBuy={handleQuickBuy}
            onAddToCart={handleAddToCart}
            onNavigateHome={() => navigateToPage('home')}
            onNavigateToPricing={() => navigateToPage('pricing')}
            onNavigateToContact={() => navigateToPage('contact')}
          />
        )}

        {currentView === 'smm' && (
          <SmmCategoryPage
            onSelectServicePage={(id) => navigateToPage('service-detail', id)}
            onQuickBuy={handleQuickBuy}
            onAddToCart={handleAddToCart}
            onNavigateHome={() => navigateToPage('home')}
            onNavigateToPricing={() => navigateToPage('pricing')}
            onNavigateToContact={() => navigateToPage('contact')}
          />
        )}

        {currentView === 'account' && (
          <AccountCategoryPage
            onSelectServicePage={(id) => navigateToPage('service-detail', id)}
            onQuickBuy={handleQuickBuy}
            onAddToCart={handleAddToCart}
            onNavigateHome={() => navigateToPage('home')}
            onNavigateToPricing={() => navigateToPage('pricing')}
            onNavigateToContact={() => navigateToPage('contact')}
          />
        )}

        {currentView === 'service-detail' && (
          <ServiceDetailPage
            key={selectedServiceId}
            serviceId={selectedServiceId}
            onBackToCatalog={() => navigateToPage('services-catalog')}
            onSelectOtherService={(id) => navigateToPage('service-detail', id)}
            onQuickBuy={handleQuickBuy}
            onAddToCart={handleAddToCart}
            onNavigateHome={() => navigateToPage('home')}
          />
        )}

        {currentView === 'pricing' && (
          <PricingPage
            onQuickBuy={handleQuickBuy}
            onAddToCart={handleAddToCart}
            onSelectServicePage={(id) => navigateToPage('service-detail', id)}
            onNavigateHome={() => navigateToPage('home')}
          />
        )}

        {currentView === 'about' && (
          <AboutUsPage
            onNavigateToServices={() => navigateToPage('services-catalog')}
            onNavigateToContact={() => navigateToPage('contact')}
            onNavigateHome={() => navigateToPage('home')}
          />
        )}

        {currentView === 'blog' && (
          <BlogPage 
            initialArticleSlug={selectedArticleSlug}
            onSelectArticleSlug={(slug) => setSelectedArticleSlug(slug)}
            onSelectProduct={(productId) => navigateToPage('service-detail', productId)}
            onNavigateHome={() => navigateToPage('home')}
          />
        )}

        {currentView === 'faq' && (
          <FaqPage
            onNavigateToContact={() => navigateToPage('contact')}
            onNavigateHome={() => navigateToPage('home')}
          />
        )}

        {currentView === 'contact' && (
          <ContactPage 
            onNavigateHome={() => navigateToPage('home')}
          />
        )}

        {currentView === 'privacy' && (
          <PrivacyPolicyPage 
            onNavigateHome={() => navigateToPage('home')}
            onNavigateToContact={() => navigateToPage('contact')}
          />
        )}

        {currentView === 'terms' && (
          <TermsOfServicePage 
            onNavigateHome={() => navigateToPage('home')}
            onNavigateToContact={() => navigateToPage('contact')}
            onNavigateToWarranty={() => navigateToPage('warranty')}
          />
        )}

        {currentView === 'warranty' && (
          <WarrantyGuidelinesPage 
            onNavigateHome={() => navigateToPage('home')}
            onNavigateToContact={() => navigateToPage('contact')}
            onNavigateToTerms={() => navigateToPage('terms')}
          />
        )}

        {currentView === 'sitemap' && (
          <SitemapPage 
            onNavigateHome={() => navigateToPage('home')}
            onNavigateToPage={(page) => navigateToPage(page)}
            onNavigateToServiceDetail={(serviceId) => navigateToPage('service-detail', serviceId)}
          />
        )}

        {currentView === 'instant-indexing' && (
          <InstantIndexingPage 
            onNavigateHome={() => navigateToPage('home')}
            onNavigateToPage={(page) => navigateToPage(page)}
            onNavigateToServiceDetail={(serviceId) => navigateToPage('service-detail', serviceId)}
          />
        )}

        {currentView === 'not-found' && (
          <NotFoundPage 
            onNavigateHome={() => navigateToPage('home')}
            onNavigateToPage={(page) => navigateToPage(page)}
            onNavigateToServiceDetail={(serviceId) => navigateToPage('service-detail', serviceId)}
            invalidPath={invalidPath}
          />
        )}

        {currentView === 'home' && (
          <>
            {/* Hero Banner */}
            <Hero
              onOrderClick={() => handleOpenOrderModal()}
              onExplorePricing={() => navigateToPage('pricing')}
              onOpenChecker={() => setIsCheckerModalOpen(true)}
            />

            {/* 6 Services Grid with Tier Calculators */}
            <ServicesSection
              onAddToCart={handleAddToCart}
              onQuickBuy={handleQuickBuy}
              onExploreServicePage={(serviceId) => navigateToPage('service-detail', serviceId)}
            />

            {/* Below-the-fold sections lazy-loaded & skipped until near viewport */}
            <Suspense fallback={null}>
              <div className="bpg-cv-auto">
                <WhyChooseUs />
              </div>

              <div className="bpg-cv-auto">
                <ComparisonSection
                  onOrderClick={() => handleOpenOrderModal()}
                />
              </div>

              <div className="bpg-cv-auto">
                <TieredPricing
                  onOrderBatch={(product, qty) => {
                    const detailed = detailedServicesData.find((p) => p.id === product.id) || product;
                    const matched = detailed.packages?.find((p) => p.quantity === qty);
                    handleQuickBuy(product, qty, matched?.id);
                  }}
                />
              </div>

              <div className="bpg-cv-auto">
                <ReviewsSection />
              </div>

              <div className="bpg-cv-auto">
                <GuidesSection />
              </div>

              <div className="bpg-cv-auto">
                <FaqSection />
              </div>

              <div className="bpg-cv-auto">
                <ContactSection />
              </div>
            </Suspense>
          </>
        )}
        </Suspense>
      </main>

      {/* Footer */}
      <div className="bpg-cv-auto">
        <Footer
          onOpenOrderModal={handleOpenOrderModal}
          onOpenCheckerModal={() => setIsCheckerModalOpen(true)}
          onOpenTrackingModal={() => setIsTrackingModalOpen(true)}
          onOpenSeoAnalytics={() => setIsSeoAnalyticsOpen(true)}
          onNavigateToPage={(page, serviceId, skipHistoryPush, articleSlug) => {
            navigateToPage(page as AppView, serviceId, skipHistoryPush, articleSlug);
          }}
        />
      </div>

      {/* Lazy-Loaded Modals (mounted only when opened for maximum page speed) */}
      <Suspense fallback={null}>
        {isCartOpen && (
          <CartDrawer
            isOpen={isCartOpen}
            onClose={() => setIsCartOpen(false)}
            cart={cart}
            onUpdateQuantity={handleUpdateCartQuantity}
            onRemoveItem={handleRemoveCartItem}
            onClearCart={handleClearCart}
            onProceedToCheckout={(discountPercent, couponCode) => {
              setIsCartOpen(false);
              setIsCartCheckout(true);
              setOrderModalInitialStep(1);
              setCartDiscountPercent(discountPercent || 0);
              setCartCouponCode(couponCode || '');
              setIsOrderModalOpen(true);
            }}
          />
        )}

        {isOrderModalOpen && (
          <OrderModal
            isOpen={isOrderModalOpen}
            onClose={() => {
              setIsOrderModalOpen(false);
              setIsCartCheckout(false);
              setOrderModalInitialStep(1);
            }}
            initialProduct={orderModalProduct}
            initialQuantity={orderModalQuantity}
            initialPackageId={orderModalPackageId}
            initialStep={orderModalInitialStep}
            cartItems={cart.length > 0 ? cart : []}
            isCartCheckout={isCartCheckout}
            cartDiscountPercent={cartDiscountPercent}
            cartCouponCode={cartCouponCode}
            onUpdateCartQuantity={handleUpdateCartQuantity}
            onRemoveCartItem={handleRemoveCartItem}
            onOrderSuccess={(order) => {
              setCart([]);
              setIsCartCheckout(false);
              try {
                localStorage.setItem('buypvagmail_last_order', JSON.stringify(order));
                // GA4 Enhanced E-commerce track conversion
                trackPurchase(
                  order.orderId || 'ORD-NEW', 
                  order.items || [{ id: order.productId, name: order.productName, price: order.unitPrice, quantity: order.quantity }], 
                  order.totalAmount || 0, 
                  order.paymentMethod || 'Cryptocurrency'
                );
              } catch (e) {
                // ignore
              }
            }}
          />
        )}

        {isTrackingModalOpen && (
          <OrderTrackingModal
            isOpen={isTrackingModalOpen}
            onClose={() => setIsTrackingModalOpen(false)}
            onOpenChecker={() => {
              setIsTrackingModalOpen(false);
              setIsCheckerModalOpen(true);
            }}
          />
        )}

        {isCheckerModalOpen && (
          <AccountCheckerModal
            isOpen={isCheckerModalOpen}
            onClose={() => setIsCheckerModalOpen(false)}
          />
        )}

        {isSeoAnalyticsOpen && (
          <SeoAnalyticsModal
            isOpen={isSeoAnalyticsOpen}
            onClose={() => setIsSeoAnalyticsOpen(false)}
            onNavigateToPage={(page) => navigateToPage(page)}
          />
        )}
      </Suspense>

      {/* 24/7 Live Support Bubble (Left, deferred after first paint) */}
      {enhancementsReady && (
        <Suspense fallback={null}>
          <LiveSupportWidget />
        </Suspense>
      )}

      {/* Floating Telegram & WhatsApp Buttons (Right) */}
      <FloatingSocialButtons />

      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 bg-slate-900 text-white px-4 py-3 rounded-2xl shadow-2xl border border-slate-700 flex items-center gap-3 animate-in slide-in-from-bottom-4 duration-200">
          <div className="w-7 h-7 rounded-full bg-emerald-500 text-white flex items-center justify-center shrink-0">
            <Check className="w-4 h-4 stroke-[3]" />
          </div>
          <span className="text-xs font-bold">{toastMessage}</span>
        </div>
      )}

    </div>
  );
}
