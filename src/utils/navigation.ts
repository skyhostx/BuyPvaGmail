import type { MouseEvent } from 'react';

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
 * Navigates to a validated internal path using a full browser reload.
 * If already on the exact same URL, forces a full page reload.
 */
export function navigateWithFullReload(targetUrl: string): void {
  if (!isSafeInternalPath(targetUrl)) {
    return;
  }
  const currentFull = `${window.location.pathname}${window.location.search}${window.location.hash}`;
  if (currentFull === targetUrl) {
    window.location.reload();
  } else {
    window.location.assign(targetUrl);
  }
}

/**
 * Link click handler that allows Ctrl+Click, Cmd+Click, Shift+Click, and middle-click
 * to open in a new tab/window natively, while performing a full browser page reload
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
