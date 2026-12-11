import type { HTMLAttributes } from 'react';
import type { AvatarSize, AvatarTone } from '@/lib/types';

interface AvatarProps extends HTMLAttributes<HTMLSpanElement> {
  /** Display name — first two initials are extracted */
  name?: string;
  size?: AvatarSize;
  tone?: AvatarTone;
}

function toInitials(name: string): string {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

const TONE_CLASS: Record<AvatarTone, string> = {
  blue:  '',
  gold:  'avatar-gold',
  green: 'avatar-green',
  navy:  'avatar-navy',
};

export default function Avatar({
  name = 'KL',
  size = 'md',
  tone = 'blue',
  className = '',
  ...rest
}: AvatarProps) {
  const classes = [
    'avatar',
    `avatar-${size}`,
    TONE_CLASS[tone],
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <span className={classes} aria-label={name} {...rest}>
      {toInitials(name)}
    </span>
  );
}
