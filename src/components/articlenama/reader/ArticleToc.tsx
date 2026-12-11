'use client';

import { motion } from 'motion/react';

export interface TocItem {
  id: string;
  label: string;
}

interface ArticleTocProps {
  items: TocItem[];
  activeId: string;
  title: string;
  /** Called after a link is chosen (closes the mobile sheet) */
  onNavigate?: () => void;
  /** Distinguishes the rail and sheet indicators so they animate independently */
  layoutKey: string;
}

/** Contents list with a sliding marker on the section being read. */
export default function ArticleToc({ items, activeId, title, onNavigate, layoutKey }: ArticleTocProps) {
  return (
    <nav className="an-toc" aria-label={title}>
      <p className="an-toc__title">{title}</p>
      <ol className="an-toc__list">
        {items.map(({ id, label }, i) => {
          const isActive = id === activeId;
          return (
            <li key={id}>
              <a
                href={`#${id}`}
                className={`an-toc__link${isActive ? ' is-active' : ''}`}
                aria-current={isActive ? 'location' : undefined}
                onClick={onNavigate}
              >
                {isActive && (
                  <motion.span
                    layoutId={`an-toc-marker-${layoutKey}`}
                    className="an-toc__marker"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  />
                )}
                <span className="an-toc__num tabular">{String(i + 1).padStart(2, '0')}</span>
                <span>{label}</span>
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
