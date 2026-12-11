import type { HTMLAttributes, ElementType } from 'react';

interface CardProps extends HTMLAttributes<HTMLElement> {
  /** Render as any HTML element or component. Defaults to 'div'. */
  as?: ElementType;
}

export default function Card({
  as: Element = 'div',
  children,
  className = '',
  ...rest
}: CardProps) {
  return (
    <Element className={`card ${className}`.trim()} {...rest}>
      {children}
    </Element>
  );
}
