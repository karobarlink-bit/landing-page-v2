'use client';

import { useEffect, useState } from 'react';

/**
 * Tracks a CSS media query. Returns `initial` during SSR and the first
 * client render (avoids hydration mismatches), then the live value —
 * so use it for behaviour, and CSS for anything that affects layout.
 */
export function useMediaQuery(query: string, initial = false): boolean {
  const [matches, setMatches] = useState(initial);

  useEffect(() => {
    const list = window.matchMedia(query);
    const update = () => setMatches(list.matches);
    update();
    list.addEventListener('change', update);
    return () => list.removeEventListener('change', update);
  }, [query]);

  return matches;
}
