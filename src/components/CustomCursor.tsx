import React, { useEffect, useRef } from 'react';

const INTERACTIVE_SELECTOR =
  'a, button, [role="button"], summary, label[for], .cursor-pointer, input[type="submit"], input[type="button"], input[type="checkbox"], input[type="radio"]';

const TEXT_INPUT_SELECTOR =
  'input[type="text"], input[type="email"], input[type="search"], input[type="tel"], input[type="url"], input[type="password"], input[type="number"], textarea, select, [contenteditable="true"]';

/**
 * High-performance GPU-accelerated custom cursor for desktop fine-pointer devices.
 * - Zero React re-renders on mouse move (direct DOM ref transforms).
 * - Precision pointer updates synchronously (0ms lag) so clicks feel instant.
 * - Luminous halo ring glides smoothly and expands on interactive links & buttons.
 * - Click ripple burst gives immediate tactile feedback.
 * - Automatically pauses RAF loop when idle and disables on touch/reduced-motion devices.
 */
export const CustomCursor: React.FC = () => {
  const pointerRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const rippleContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!finePointer.matches || reducedMotion.matches) return;

    const pointerEl = pointerRef.current;
    const ringEl = ringRef.current;
    const rippleContainer = rippleContainerRef.current;
    if (!pointerEl || !ringEl || !rippleContainer) return;

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let isVisible = false;
    let isHoveringInteractive = false;
    let isHoveringText = false;
    let isPressed = false;
    let rafId: number | null = null;

    const applyVisualState = () => {
      if (!isVisible) {
        pointerEl.style.opacity = '0';
        ringEl.style.opacity = '0';
        return;
      }

      if (isHoveringText) {
        pointerEl.style.opacity = '0';
        ringEl.style.opacity = '0';
        return;
      }

      pointerEl.style.opacity = '1';
      ringEl.style.opacity = '1';

      pointerEl.dataset.state = isPressed
        ? 'pressed'
        : isHoveringInteractive
          ? 'interactive'
          : 'default';

      ringEl.dataset.state = isPressed
        ? 'pressed'
        : isHoveringInteractive
          ? 'interactive'
          : 'default';
    };

    const animateRing = () => {
      const dx = mouseX - ringX;
      const dy = mouseY - ringY;

      ringX += dx * 0.24;
      ringY += dy * 0.24;

      ringEl.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;

      if (Math.abs(dx) > 0.15 || Math.abs(dy) > 0.15) {
        rafId = window.requestAnimationFrame(animateRing);
      } else {
        ringX = mouseX;
        ringY = mouseY;
        ringEl.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
        rafId = null;
      }
    };

    const scheduleRing = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(animateRing);
      }
    };

    const updateTargetState = (target: EventTarget | null) => {
      if (!(target instanceof Element)) return;
      const nextText = Boolean(target.closest(TEXT_INPUT_SELECTOR));
      const nextInteractive = !nextText && Boolean(target.closest(INTERACTIVE_SELECTOR));

      if (nextText !== isHoveringText || nextInteractive !== isHoveringInteractive) {
        isHoveringText = nextText;
        isHoveringInteractive = nextInteractive;
        applyVisualState();
      }
    };

    const spawnClickRipple = (x: number, y: number, interactive: boolean) => {
      const ripple = document.createElement('span');
      ripple.className = interactive
        ? 'bpg-cursor-ripple bpg-cursor-ripple-interactive'
        : 'bpg-cursor-ripple';
      ripple.style.left = `${x}px`;
      ripple.style.top = `${y}px`;
      rippleContainer.appendChild(ripple);
      window.setTimeout(() => {
        ripple.remove();
      }, 320);
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType && e.pointerType !== 'mouse' && e.pointerType !== 'pen') return;

      mouseX = e.clientX;
      mouseY = e.clientY;

      if (!isVisible) {
        isVisible = true;
        ringX = mouseX;
        ringY = mouseY;
        ringEl.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
        document.body.classList.add('bpg-cursor-enabled');
      }

      // 0ms hardware-sync update for precision pointer
      pointerEl.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
      updateTargetState(e.target);
      applyVisualState();
      scheduleRing();
    };

    const handlePointerDown = (e: PointerEvent) => {
      if (e.pointerType && e.pointerType !== 'mouse' && e.pointerType !== 'pen') return;
      isPressed = true;
      updateTargetState(e.target);
      applyVisualState();
      if (!isHoveringText) {
        spawnClickRipple(e.clientX, e.clientY, isHoveringInteractive);
      }
    };

    const handlePointerUp = () => {
      if (!isPressed) return;
      isPressed = false;
      applyVisualState();
    };

    const handleMouseLeave = () => {
      isVisible = false;
      applyVisualState();
    };

    const handleBlur = () => {
      isPressed = false;
      isVisible = false;
      applyVisualState();
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerdown', handlePointerDown, { passive: true });
    window.addEventListener('pointerup', handlePointerUp, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave, { passive: true });
    window.addEventListener('blur', handleBlur, { passive: true });

    return () => {
      document.body.classList.remove('bpg-cursor-enabled');
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('pointerup', handlePointerUp);
      document.removeEventListener('mouseleave', handleMouseLeave);
      window.removeEventListener('blur', handleBlur);
    };
  }, []);

  return (
    <>
      {/* Click Ripple Layer */}
      <div
        ref={rippleContainerRef}
        aria-hidden="true"
        className="bpg-cursor-layer fixed inset-0 pointer-events-none z-[99997] overflow-hidden"
      />

      {/* Smooth Trailing Luminous Ring */}
      <div
        ref={ringRef}
        aria-hidden="true"
        data-state="default"
        className="bpg-cursor-ring fixed top-0 left-0 pointer-events-none z-[99998]"
      >
        <div className="bpg-cursor-ring-inner" />
      </div>

      {/* Zero-Lag Precision Pointer Core */}
      <div
        ref={pointerRef}
        aria-hidden="true"
        data-state="default"
        className="bpg-cursor-pointer fixed top-0 left-0 pointer-events-none z-[99999]"
      >
        {/* Sleek Branded Arrow Pointer (Default) */}
        <svg
          className="bpg-cursor-arrow"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="bpgCursorGrad" x1="2" y1="2" x2="18" y2="20" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#2563eb" />
              <stop offset="55%" stopColor="#4f46e5" />
              <stop offset="100%" stopColor="#ef4444" />
            </linearGradient>
          </defs>
          <path
            d="M3.5 2.5L19.5 11.2L12.1 13.1L8.9 20.2L3.5 2.5Z"
            fill="url(#bpgCursorGrad)"
            stroke="#ffffff"
            strokeWidth="1.75"
            strokeLinejoin="round"
          />
        </svg>

        {/* Interactive Precision Core Dot */}
        <span className="bpg-cursor-dot" />
      </div>
    </>
  );
};
