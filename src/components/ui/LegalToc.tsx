'use client';

import { useScrollSpy } from '@/hooks/useScrollSpy';

export interface LegalTocItem {
  id: string;
  label: string;
}

interface LegalTocProps {
  items: LegalTocItem[];
  ariaLabel: string;
}

export default function LegalToc({ items, ariaLabel }: LegalTocProps) {
  const activeId = useScrollSpy(items.map(({ id }) => id));

  return (
    <nav className="legal-toc" aria-label={ariaLabel}>
      <div className="legal-toc-label">On this page</div>
      {items.map(({ id, label }) => (
        <a
          key={id}
          href={`#${id}`}
          className={id === activeId ? 'is-active' : ''}
          aria-current={id === activeId ? 'true' : undefined}
        >
          {label}
        </a>
      ))}
    </nav>
  );
}
