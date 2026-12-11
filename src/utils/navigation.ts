import type { MouseEvent } from 'react';

const prefetchedUrls = new Set<string>();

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
 * Prefetches an internal route's HTML document on hover/touch/focus
 * so clicking opens the page almost instantaneously even on full page reload.
 */
export function prefetchInternalRoute(href: string | null | undefined): void {
  if (typeof document === 'undefined' || !isSafeInternalPath(href)) return;
  const currentFull = `${window.location.pathname}${window.location.search}${window.location.hash}`;
  if (href === currentFull || prefetchedUrls.has(href)) return;

  prefetchedUrls.add(href);

  const link = document.createElement('link');
  link.rel = 'prefetch';
  link.as = 'document';
  link.href = href;
  document.head.appendChild(link);
}

/**
 * Initializes global passive hover/focus/touchstart prefetching for all internal links.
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

function showTopNavigationProgress(): void {
  if (typeof document === 'undefined') return;
  let bar = document.getElementById('bpg-top-nav-bar');
  if (!bar) {
    bar = document.createElement('div');
    bar.id = 'bpg-top-nav-bar';
    document.body.appendChild(bar);
  }
  // Force reflow so transition kicks off immediately on click
  void bar.offsetWidth;
  bar.classList.add('active');
}

/**
 * Navigates to a validated internal path using an immediate full browser reload.
 * If already on the exact same URL, forces a full page reload.
 */
export function navigateWithFullReload(targetUrl: string): void {
  if (!isSafeInternalPath(targetUrl)) {
    return;
  }
  showTopNavigationProgress();
  const currentFull = `${window.location.pathname}${window.location.search}${window.location.hash}`;
  if (currentFull === targetUrl) {
    window.location.reload();
  } else {
    window.location.assign(targetUrl);
  }
}

/**
 * Link click handler that allows Ctrl+Click, Cmd+Click, Shift+Click, and middle-click
 * to open in a new tab/window natively, while performing an instant full browser reload
 * for standard left clicks on internal page links and logos.
 */
export function handleLinkClick(
  e: MouseEvent<HTMLElement>,
  onNavigate: () => void
): void {
  if (isModifiedEvent(e)) {
    // Let the browser perform its native default action (e.g. open in new tab)
    return;
  }

  const href = e.currentTarget.getAttribute('href');
  if (isSafeInternalPath(href)) {
    e.preventDefault();
    navigateWithFullReload(href);
    return;
  }

  e.preventDefault();
  onNavigate();
}
