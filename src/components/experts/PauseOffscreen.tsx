'use client';

import { useEffect } from 'react';

/**
 * Stops the looping animations in any [data-motion] block while it's off
 * screen, so the page only pays for movement somebody can see.
 */
export default function PauseOffscreen() {
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries) target.classList.toggle('is-offscreen', !isIntersecting);
    });
    document.querySelectorAll('[data-motion]').forEach((block) => observer.observe(block));
    return () => observer.disconnect();
  }, []);

  return null;
}
