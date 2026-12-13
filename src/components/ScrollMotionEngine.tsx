import React, { useEffect, useRef } from 'react';

interface ScrollMotionEngineProps {
  viewKey: string;
}

/**
 * Lightweight, GPU-composited scroll animation & progress engine:
 * 1. Drives a sleek top reading/scroll progress bar via scaleX (compositor-only).
 * 2. Updates --bpg-scroll-y for smooth decorative Hero/section parallax on scroll.
 * 3. Automatically discovers sections, cards, headings, and feature tiles across all pages
 *    using IntersectionObserver + MutationObserver and reveals them with smooth staggered motion.
 * 4. Guarantees zero invisible traps (above-the-fold elements show immediately, reduced-motion is honored).
 */
export const ScrollMotionEngine: React.FC<ScrollMotionEngineProps> = ({ viewKey }) => {
  const progressBarRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    let rafId = 0;

    const updateScrollVisuals = () => {
      rafId = 0;
      const scrollTop = window.scrollY || document.documentElement.scrollTop || 0;
      const docHeight =
        Math.max(
          document.documentElement.scrollHeight,
          document.body.scrollHeight
        ) - window.innerHeight;

      const progress = docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;

      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${progress.toFixed(4)})`;
        progressBarRef.current.style.opacity = scrollTop > 12 ? '1' : '0';
      }

      if (!reducedMotion) {
        const clampedParallax = Math.min(scrollTop, 900);
        document.documentElement.style.setProperty('--bpg-scroll-y', `${clampedParallax}px`);
      }
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateScrollVisuals);
      }
    };

    updateScrollVisuals();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    if (reducedMotion || typeof IntersectionObserver === 'undefined') {
      return () => {
        if (rafId) window.cancelAnimationFrame(rafId);
        window.removeEventListener('scroll', onScroll);
        window.removeEventListener('resize', onScroll);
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
        rootMargin: '0px 0px -6% 0px',
        threshold: 0.06
      }
    );

    const hasStickyDescendantOrSelf = (el: HTMLElement): boolean => {
      const cls = typeof el.className === 'string' ? el.className : '';
      if (cls.includes('sticky')) return true;
      return Boolean(el.querySelector('[class*="sticky"]'));
    };

    const registerTarget = (
      el: HTMLElement,
      delayMs: number,
      variant: 'up' | 'left' | 'right' | 'zoom' = 'up'
    ) => {
      if (observed.has(el)) return;
      if (el.closest('[role="dialog"], .fixed, #home')) return;
      if (hasStickyDescendantOrSelf(el)) return;

      observed.add(el);

      const rect = el.getBoundingClientRect();
      // Above-the-fold or already passed elements reveal instantly with zero flash
      if (rect.top < window.innerHeight * 0.92) {
        return;
      }

      el.style.setProperty('--bpg-delay', `${Math.min(delayMs, 360)}ms`);
      el.classList.add('bpg-reveal');
      if (variant === 'left') el.classList.add('bpg-reveal-left');
      else if (variant === 'right') el.classList.add('bpg-reveal-right');
      else if (variant === 'zoom') el.classList.add('bpg-reveal-zoom');

      pendingElements.add(el);
      observer.observe(el);
    };

    const scanPage = () => {
      const main = document.querySelector('main');
      const footer = document.querySelector('footer');
      const roots: Element[] = [];
      if (main) roots.push(main);
      if (footer) roots.push(footer);

      for (const root of roots) {
        // 1. Section headers (titles & intros)
        const headers = root.querySelectorAll<HTMLElement>(
          'section > div > div.text-center, section > div > div.mb-12, section > div > div.mb-14'
        );
        headers.forEach((header) => {
          registerTarget(header, 0, 'up');
        });

        // 2. Grid cards & tiles with smooth staggered cascade
        const grids = root.querySelectorAll<HTMLElement>('.grid');
        grids.forEach((grid) => {
          if (grid.closest('#home, [role="dialog"], .fixed')) return;
          const children = Array.from(grid.children).filter(
            (child): child is HTMLElement => child instanceof HTMLElement
          );
          if (children.length < 2 || children.length > 24) return;

          children.forEach((child, idx) => {
            const colDelay = (idx % 4) * 75;
            const variant =
              children.length === 2
                ? idx === 0
                  ? 'left'
                  : 'right'
                : 'up';
            registerTarget(child, colDelay, variant);
          });
        });

        // 3. Large showcase containers (calculators, CTA banners, FAQ accordion lists)
        const showcaseBlocks = root.querySelectorAll<HTMLElement>(
          'section .rounded-3xl, section details, section article'
        );
        showcaseBlocks.forEach((block, idx) => {
          registerTarget(block, (idx % 3) * 65, 'zoom');
        });
      }
    };

    // Initial scan after first paint
    const scanTimer = window.setTimeout(scanPage, 40);

    // Watch for lazy-loaded pages or dynamic filter updates inside <main>
    let mutationTimer = 0;
    const mainEl = document.querySelector('main');
    const mutationObserver = new MutationObserver(() => {
      if (mutationTimer) window.clearTimeout(mutationTimer);
      mutationTimer = window.setTimeout(() => {
        scanPage();
        // Safety sweep: ensure anything currently visible is revealed
        pendingElements.forEach((el) => {
          const rect = el.getBoundingClientRect();
          if (rect.top < window.innerHeight * 0.95) {
            revealElement(el);
            observer.unobserve(el);
          }
        });
      }, 60);
    });

    if (mainEl) {
      mutationObserver.observe(mainEl, { childList: true, subtree: true });
    }

    return () => {
      window.clearTimeout(scanTimer);
      if (mutationTimer) window.clearTimeout(mutationTimer);
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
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
