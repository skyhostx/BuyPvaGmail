import React, { useEffect, useRef } from 'react';

interface ScrollMotionEngineProps {
  viewKey: string;
}

/**
 * Lightweight, zero-thrash GPU-composited scroll animation & progress engine:
 * 1. Caches document height (recomputed on resize/DOM mutation, never on every scroll frame).
 * 2. Updates parallax directly on .bpg-parallax-layer elements instead of documentElement
 *    to avoid full-DOM style recalculation on every scroll frame.
 * 3. Batches all getBoundingClientRect() reads BEFORE DOM class/style writes to avoid layout thrashing.
 */
export const ScrollMotionEngine: React.FC<ScrollMotionEngineProps> = ({ viewKey }) => {
  const progressBarRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    let rafId = 0;
    let cachedDocHeight = 0;
    let cachedParallaxLayers: HTMLElement[] = [];

    const refreshMetrics = () => {
      cachedDocHeight = Math.max(
        0,
        Math.max(document.documentElement.scrollHeight, document.body.scrollHeight) -
          window.innerHeight
      );
      cachedParallaxLayers = reducedMotion
        ? []
        : Array.from(document.querySelectorAll<HTMLElement>('.bpg-parallax-layer'));
    };

    const updateScrollVisuals = () => {
      rafId = 0;
      const scrollTop = window.scrollY || document.documentElement.scrollTop || 0;
      const progress =
        cachedDocHeight > 0 ? Math.min(1, Math.max(0, scrollTop / cachedDocHeight)) : 0;

      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${progress.toFixed(4)})`;
        progressBarRef.current.style.opacity = scrollTop > 12 ? '1' : '0';
      }

      if (!reducedMotion && cachedParallaxLayers.length > 0) {
        const offset = Math.min(scrollTop, 900) * 0.14;
        for (let i = 0; i < cachedParallaxLayers.length; i++) {
          cachedParallaxLayers[i].style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0)`;
        }
      }
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateScrollVisuals);
      }
    };

    const onResize = () => {
      refreshMetrics();
      onScroll();
    };

    refreshMetrics();
    updateScrollVisuals();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });

    if (reducedMotion || typeof IntersectionObserver === 'undefined') {
      return () => {
        if (rafId) window.cancelAnimationFrame(rafId);
        window.removeEventListener('scroll', onScroll);
        window.removeEventListener('resize', onResize);
      };
    }

    const observed = new WeakSet<Element>();
    const pendingElements = new Set<HTMLElement>();

    const revealElement = (el: HTMLElement) => {
      el.classList.add('bpg-revealed');
      pendingElements.delete(el);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight * 0.96) {
            revealElement(entry.target as HTMLElement);
            observer.unobserve(entry.target);
          }
        }
      },
      {
        rootMargin: '0px 0px -4% 0px',
        threshold: 0.05,
      }
    );

    const hasStickyDescendantOrSelf = (el: HTMLElement): boolean => {
      const cls = typeof el.className === 'string' ? el.className : '';
      if (cls.includes('sticky')) return true;
      return Boolean(el.querySelector('[class*="sticky"]'));
    };

    interface CandidateTarget {
      el: HTMLElement;
      delayMs: number;
      variant: 'up' | 'left' | 'right' | 'zoom';
    }

    const scanPage = () => {
      refreshMetrics();

      const main = document.querySelector('main');
      const footer = document.querySelector('footer');
      const roots: Element[] = [];
      if (main) roots.push(main);
      if (footer) roots.push(footer);

      const candidates: CandidateTarget[] = [];
      const seenInBatch = new Set<HTMLElement>();

      const queueCandidate = (
        el: HTMLElement,
        delayMs: number,
        variant: 'up' | 'left' | 'right' | 'zoom' = 'up'
      ) => {
        if (observed.has(el) || seenInBatch.has(el)) return;
        if (el.closest('[role="dialog"], .fixed, #home')) return;
        if (hasStickyDescendantOrSelf(el)) return;
        seenInBatch.add(el);
        candidates.push({ el, delayMs, variant });
      };

      for (const root of roots) {
        const headers = root.querySelectorAll<HTMLElement>(
          'section > div > div.text-center, section > div > div.mb-12, section > div > div.mb-14'
        );
        headers.forEach((header) => queueCandidate(header, 0, 'up'));

        const grids = root.querySelectorAll<HTMLElement>('.grid');
        grids.forEach((grid) => {
          if (grid.closest('#home, [role="dialog"], .fixed')) return;
          const children = Array.from(grid.children).filter(
            (child): child is HTMLElement => child instanceof HTMLElement
          );
          if (children.length < 2 || children.length > 24) return;

          children.forEach((child, idx) => {
            const colDelay = (idx % 4) * 55;
            const variant = children.length === 2 ? (idx === 0 ? 'left' : 'right') : 'up';
            queueCandidate(child, colDelay, variant);
          });
        });

        const showcaseBlocks = root.querySelectorAll<HTMLElement>(
          'section .rounded-3xl, section details, section article'
        );
        showcaseBlocks.forEach((block, idx) => {
          queueCandidate(block, (idx % 3) * 50, 'zoom');
        });
      }

      if (candidates.length === 0) return;

      // Batch ALL geometric reads first (zero layout thrashing)
      const viewportCutoff = window.innerHeight * 0.92;
      const toAnimate: CandidateTarget[] = [];
      for (let i = 0; i < candidates.length; i++) {
        const item = candidates[i];
        observed.add(item.el);
        if (item.el.getBoundingClientRect().top >= viewportCutoff) {
          toAnimate.push(item);
        }
      }

      // Batch ALL DOM class/style writes afterward
      for (let i = 0; i < toAnimate.length; i++) {
        const { el, delayMs, variant } = toAnimate[i];
        el.style.setProperty('--bpg-delay', `${Math.min(delayMs, 260)}ms`);
        el.classList.add('bpg-reveal');
        if (variant === 'left') el.classList.add('bpg-reveal-left');
        else if (variant === 'right') el.classList.add('bpg-reveal-right');
        else if (variant === 'zoom') el.classList.add('bpg-reveal-zoom');
        pendingElements.add(el);
        observer.observe(el);
      }
    };

    const scanTimer = window.setTimeout(scanPage, 60);

    let mutationTimer = 0;
    const mainEl = document.querySelector('main');
    const mutationObserver = new MutationObserver(() => {
      if (mutationTimer) window.clearTimeout(mutationTimer);
      mutationTimer = window.setTimeout(() => {
        scanPage();
        // Batch reads then writes for safety sweep
        const cutoff = window.innerHeight * 0.95;
        const readyToReveal: HTMLElement[] = [];
        pendingElements.forEach((el) => {
          if (el.getBoundingClientRect().top < cutoff) {
            readyToReveal.push(el);
          }
        });
        readyToReveal.forEach((el) => {
          revealElement(el);
          observer.unobserve(el);
        });
      }, 80);
    });

    if (mainEl) {
      mutationObserver.observe(mainEl, { childList: true, subtree: true });
    }

    return () => {
      window.clearTimeout(scanTimer);
      if (mutationTimer) window.clearTimeout(mutationTimer);
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      observer.disconnect();
      mutationObserver.disconnect();
    };
  }, [viewKey]);

  return (
    <div
      ref={progressBarRef}
      aria-hidden="true"
      className="bpg-scroll-progress"
      style={{ opacity: 0, transition: 'opacity 180ms ease' }}
    />
  );
};
