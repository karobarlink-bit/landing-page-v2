'use client';

import { useEffect, useRef, useState } from 'react';

interface StatsCounterResult {
  ref: React.RefObject<HTMLElement | null>;
  values: number[];
}

/** Decimal places in a target value, so 4.8 counts as 0.0 → 4.8, not 0 → 5. */
export function decimalsOf(value: number): number {
  const [, fraction = ''] = String(value).split('.');
  return fraction.length;
}

/**
 * Animates numeric counters from 0 to their target values using a
 * cubic ease-out curve. Animation fires once when the observed element
 * enters the viewport (threshold: 35%). Keeps each target's decimals.
 */
export function useStatsCounter(stats: { value: number }[]): StatsCounterResult {
  const ref = useRef<HTMLElement | null>(null);
  const [state, setState] = useState<{ visible: boolean; values: number[] }>({
    visible: false,
    values:  stats.map(() => 0),
  });

  // Trigger visibility once element enters viewport
  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setState((current) =>
            current.visible ? current : { ...current, visible: true }
          );
        }
      },
      { threshold: 0.35 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  // Run the count animation when visible
  useEffect(() => {
    if (!state.visible) return;

    const startedAt = performance.now();
    const DURATION  = 1100;
    let frameId: number;

    const tick = (now: number) => {
      const progress = Math.min((now - startedAt) / DURATION, 1);
      // Cubic ease-out: fast start, slow landing
      const eased    = 1 - Math.pow(1 - progress, 3);

      setState((current) => ({
        ...current,
        values: stats.map((stat) => {
          const factor = 10 ** decimalsOf(stat.value);
          return Math.round(stat.value * eased * factor) / factor;
        }),
      }));

      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state.visible]);

  return { ref, values: state.values };
}
