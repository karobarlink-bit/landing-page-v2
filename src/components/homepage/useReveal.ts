'use client';

import { useEffect, useRef } from 'react';

/**
 * Ports the reference site's `[data-reveal]` + IntersectionObserver fade-in:
 * adds `.is-in` once the element enters the viewport, then stops observing.
 * Respects prefers-reduced-motion (reveals immediately, no animation).
 */
export function useReveal<T extends HTMLElement = HTMLElement>(index = 0) {
  const ref = useRef<T>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    el.style.setProperty('--d', `${(index % 3) * 70}ms`);

    if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) {
      el.classList.add('is-in');
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in');
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [index]);

  return ref;
}

/**
 * JS fallback for the section scale-in-on-scroll effect (homepage.css:
 * .kl-home .section > .wrap), for browsers without CSS scroll-driven
 * animations (animation-timeline: view()) — Safari and Firefox, as of
 * this writing; only Chromium supports it natively there.
 *
 * On a browser that *does* support it, this hook does nothing at all: no
 * IntersectionObserver is even created, so there's no added cost on the
 * platform where the CSS-only version already runs for free. Where it's
 * needed, it's the same one-shot IntersectionObserver technique as
 * useReveal above — not a scroll handler — so the cost stays minimal.
 */
export function useSectionScale<T extends HTMLElement = HTMLElement>() {
  const ref = useRef<T>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof CSS !== 'undefined' && CSS.supports?.('animation-timeline', 'view()')) return;
    if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in-scale');
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -15% 0px', threshold: 0.15 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return ref;
}
