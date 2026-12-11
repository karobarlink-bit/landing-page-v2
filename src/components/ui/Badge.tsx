import type { HTMLAttributes } from 'react';
import type { BadgeVariant } from '@/lib/types';

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
  /** Shows a pulsing live-indicator dot before the text */
  live?: boolean;
}

export default function Badge({
  variant = 'blue',
  live = false,
  children,
  className = '',
  ...rest
}: BadgeProps) {
  return (
    <span className={`badge badge-${variant} ${className}`.trim()} {...rest}>
      {live && <span className="live-dot" aria-hidden="true" />}
      {children}
    </span>
  );
}
