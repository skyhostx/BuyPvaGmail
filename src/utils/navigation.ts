import type { MouseEvent } from 'react';

type RoutePreloader = () => Promise<unknown>;

const preloadedChunks = new Set<string>();
const routePreloaders = new Map<string, RoutePreloader>();

/**
 * Registers lazy JS chunk preloaders so hovering or focusing any internal link
 * warms the target page chunk in memory before the click even finishes.
 */
export function registerRoutePreloaders(map: Record<string, RoutePreloader>): void {
  Object.entries(map).forEach(([key, loader]) => {
    routePreloaders.set(key, loader);
  });
}

function resolveRouteKeyFromPath(href: string): string | null {
  const clean = href.split('?')[0].split('#')[0].replace(/\/+$/, '') || '/';
  if (clean === '/') return 'home';
  if (
    clean.startsWith('/gmail/') ||
    clean.startsWith('/smtp/') ||
    clean.startsWith('/review/') ||
    clean.startsWith('/reviews/') ||
    clean.startsWith('/smm/') ||
    clean.startsWith('/account/') ||
    clean.startsWith('/accounts/') ||
    clean.startsWith('/services/') ||
    clean.startsWith('/service/')
  ) {
    return 'service-detail';
  }
  if (clean === '/gmail' || clean === '/services' || clean === '/products' || clean === '/shop') {
    return 'services-catalog';
  }
  if (clean === '/smtp' || clean === '/smtp-accounts' || clean === '/smtp-services') return 'smtp';
  if (clean === '/review' || clean === '/reviews') return 'review';
  if (clean === '/smm' || clean === '/smm-services') return 'smm';
  if (clean === '/account' || clean === '/accounts') return 'account';
  if (clean === '/pricing') return 'pricing';
  if (clean === '/about' || clean === '/about-us') return 'about';
  if (clean === '/blog' || clean.startsWith('/blog/') || clean === '/guides' || clean.startsWith('/guides/')) {
    return 'blog';
  }
  if (clean === '/faq') return 'faq';
  if (clean === '/contact') return 'contact';
  if (clean === '/privacy' || clean === '/privacy-policy') return 'privacy';
  if (clean === '/terms' || clean === '/terms-of-service') return 'terms';
  if (clean === '/warranty' || clean === '/warranty-guidelines') return 'warranty';
  if (clean === '/sitemap' || clean === '/html-sitemap') return 'sitemap';
  if (clean === '/instant-indexing') return 'instant-indexing';
  return null;
}

/**
 * Checks whether a mouse click event is modified by keyboard modifier keys
 * (Ctrl, Meta/Command, Shift, Alt) or is not a primary left click (e.g. middle click).
 * When true, callers MUST NOT call e.preventDefault() so the browser can natively
 * open the link in a new tab, new window, or handle native behavior.
 */
export function isModifiedEvent(e: MouseEvent<HTMLElement>): boolean {
  return Boolean(
    e.metaKey ||
    e.altKey ||
    e.ctrlKey ||
    e.shiftKey ||
    (e.button !== undefined && e.button !== 0)
  );
}

/**
 * Validates that a navigation URL is a safe relative internal path
 * (blocks protocol-relative //, javascript:, data:, or external redirects).
 */
export function isSafeInternalPath(href: string | null | undefined): href is string {
  if (!href) return false;
  const trimmed = href.trim();
  return trimmed.startsWith('/') && !trimmed.startsWith('//') && !trimmed.startsWith('/\\');
}

/**
 * Preloads the target route's lazy JS chunk on hover/touch/focus
 * for instantaneous zero-reload SPA transitions.
 */
export function prefetchInternalRoute(href: string | null | undefined): void {
  if (typeof window === 'undefined' || !isSafeInternalPath(href)) return;
  const routeKey = resolveRouteKeyFromPath(href);
  if (!routeKey || preloadedChunks.has(routeKey)) return;

  const loader = routePreloaders.get(routeKey);
  if (!loader) return;

  preloadedChunks.add(routeKey);
  void loader().catch(() => {
    preloadedChunks.delete(routeKey);
  });
}

/**
 * Initializes global passive hover/focus/touchstart chunk preloading for all internal links.
 */
export function initInstantLinkPrefetch(): () => void {
  if (typeof document === 'undefined') return () => {};

  const handleIntent = (event: Event) => {
    const target = event.target;
    if (!(target instanceof Element)) return;
    const anchor = target.closest('a[href]');
    if (!anchor) return;
    const href = anchor.getAttribute('href');
    if (isSafeInternalPath(href)) {
      prefetchInternalRoute(href);
    }
  };

  document.addEventListener('pointerover', handleIntent, { passive: true });
  document.addEventListener('touchstart', handleIntent, { passive: true });
  document.addEventListener('focusin', handleIntent, { passive: true });

  return () => {
    document.removeEventListener('pointerover', handleIntent);
    document.removeEventListener('touchstart', handleIntent);
    document.removeEventListener('focusin', handleIntent);
  };
}

/**
 * Updates browser URL instantaneously via History API (no slow full-page reload).
 */
export function pushSpaHistory(targetUrl: string, state?: Record<string, unknown>): void {
  if (typeof window === 'undefined' || !isSafeInternalPath(targetUrl)) return;
  const currentFull = `${window.location.pathname}${window.location.search}${window.location.hash}`;
  if (currentFull !== targetUrl) {
    window.history.pushState(state || {}, '', targetUrl);
  }
}

/**
 * Kept for backwards compatibility; delegates to instant SPA navigation where possible.
 */
export function navigateWithFullReload(targetUrl: string): void {
  if (!isSafeInternalPath(targetUrl)) {
    return;
  }
  pushSpaHistory(targetUrl);
  window.dispatchEvent(new PopStateEvent('popstate'));
}

/**
 * Instant SPA link click handler:
 * - Allows Ctrl+Click, Cmd+Click, Shift+Click, and middle-click to open natively in a new tab.
 * - Uses zero-reload React SPA navigation on normal left clicks for 0ms page transitions.
 */
export function handleLinkClick(
  e: MouseEvent<HTMLElement>,
  onNavigate: () => void
): void {
  if (isModifiedEvent(e)) {
    return;
  }

  e.preventDefault();
  onNavigate();
}
