'use client';

import { MotionConfig } from 'motion/react';

// Shared motion defaults for Articlenama. `reducedMotion="user"` turns
// transform/layout animations off for visitors who ask for less motion.
export const EASE_OUT = [0.22, 1, 0.36, 1] as const;

export default function MotionProvider({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig reducedMotion="user" transition={{ duration: 0.52, ease: EASE_OUT }}>
      {children}
    </MotionConfig>
  );
}
