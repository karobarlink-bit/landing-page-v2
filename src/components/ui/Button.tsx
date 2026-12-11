import React from 'react';
import type { ButtonHTMLAttributes } from 'react';
import type { ButtonVariant, ButtonSize } from '@/lib/types';
import type { LucideIcon } from 'lucide-react';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  /** A lucide-react icon component */
  icon?: LucideIcon;
  fullWidth?: boolean;
}

const VARIANT_CLASS: Record<ButtonVariant, string> = {
  primary:   'btn-primary',
  secondary: 'btn-secondary',
  ghost:     'btn-ghost',
  success:   'btn-success',
  accent:    'btn-accent',
};

export default function Button({
  variant = 'primary',
  size = 'md',
  icon: Icon,
  fullWidth = false,
  disabled = false,
  children,
  className = '',
  onClick,
  type = 'button',
  ...rest
}: ButtonProps) {
  const classes = [
    VARIANT_CLASS[variant],
    size === 'sm'  ? 'btn-sm'   : '',
    fullWidth      ? 'btn-full' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (disabled) return;
    onClick?.(e);
  };

  return (
    <button
      className={classes}
      type={type}
      disabled={disabled}
      onClick={handleClick}
      {...rest}
    >
      {Icon && <Icon size={18} aria-hidden="true" />}
      {children}
    </button>
  );
}
