'use client';

import { useEffect, useRef, useState } from 'react';
import { LayoutGroup, motion } from 'motion/react';
import { Search, X } from 'lucide-react';
import { ARTICLENAMA_COPY } from '@/lib/articles/i18n';
import { pickLocale } from '@/lib/articles/locale';
import type { Category, Locale } from '@/lib/articles/types';
import type { TopicFilter } from './useArticleFilter';

interface FilterBarProps {
  locale: Locale;
  categories: Category[];
  topic: TopicFilter;
  query: string;
  counts: Record<string, number>;
  onTopicChange: (topic: TopicFilter) => void;
  onQueryChange: (query: string) => void;
}

const ALL_GRADIENT = { from: '#0D47A1', to: '#082C63' };

export default function FilterBar({
  locale,
  categories,
  topic,
  query,
  counts,
  onTopicChange,
  onQueryChange,
}: FilterBarProps) {
  const copy = ARTICLENAMA_COPY[locale];
  const sentinelRef = useRef<HTMLDivElement>(null);
  const pillsRef = useRef<HTMLDivElement>(null);
  const [isStuck, setIsStuck] = useState(false);
  const [edges, setEdges] = useState({ left: false, right: false });

  // Fade whichever edge of the pill row has more pills hidden behind it.
  useEffect(() => {
    const row = pillsRef.current;
    if (!row) return;
    const update = () => {
      const max = row.scrollWidth - row.clientWidth;
      setEdges({ left: row.scrollLeft > 4, right: row.scrollLeft < max - 4 });
    };
    update();
    row.addEventListener('scroll', update, { passive: true });
    const observer = new ResizeObserver(update);
    observer.observe(row);
    return () => {
      row.removeEventListener('scroll', update);
      observer.disconnect();
    };
  }, []);

  // Keep the active pill visible when it's chosen from elsewhere (stickers, tiles).
  // Scrolls only the row — scrollIntoView would also move the page.
  useEffect(() => {
    const row = pillsRef.current;
    const active = row?.querySelector<HTMLElement>('.an-pill.is-active');
    if (!row || !active) return;
    const target = active.offsetLeft - (row.clientWidth - active.offsetWidth) / 2;
    row.scrollTo({ left: Math.max(0, target), behavior: 'smooth' });
  }, [topic]);

  // A 1px sentinel above the bar tells us when it has become sticky.
  useEffect(() => {
    const node = sentinelRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => setIsStuck(!entry.isIntersecting),
      { rootMargin: '-73px 0px 0px 0px', threshold: 0 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const pills = [
    { id: 'all' as const, label: copy.all, gradient: ALL_GRADIENT },
    ...categories.map((c) => ({ id: c.id, label: pickLocale(c.label, locale), gradient: c.gradient })),
  ];

  return (
    <>
      <div ref={sentinelRef} className="an-filterbar__sentinel" aria-hidden="true" />
      <div className={`an-filterbar${isStuck ? ' is-stuck' : ''}`}>
        <div className="container-wide an-filterbar__inner">
          <LayoutGroup id="an-topic-pills">
            <div
              ref={pillsRef}
              className={`an-pills${edges.left ? ' fade-left' : ''}${edges.right ? ' fade-right' : ''}`}
              role="group"
              aria-label={copy.index.topicsLabel}
            >
              {pills.map((pill) => {
                const isActive = topic === pill.id;
                return (
                  <button
                    key={pill.id}
                    type="button"
                    className={`an-pill${isActive ? ' is-active' : ''}`}
                    onClick={() => onTopicChange(pill.id)}
                    aria-pressed={isActive}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="an-pill-active"
                        className="an-pill__bg"
                        style={{
                          background: `linear-gradient(135deg, ${pill.gradient.from}, ${pill.gradient.to})`,
                        }}
                        transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      />
                    )}
                    <span className="an-pill__label">{pill.label}</span>
                    <span className="an-pill__count tabular">{counts[pill.id] ?? 0}</span>
                  </button>
                );
              })}
            </div>
          </LayoutGroup>

          <label className="an-search">
            <Search size={18} className="an-search__icon" aria-hidden="true" />
            <span className="sr-only">{copy.index.searchLabel}</span>
            <input
              type="search"
              value={query}
              onChange={(e) => onQueryChange(e.target.value)}
              placeholder={copy.index.searchPlaceholder}
              className="an-search__input"
              autoComplete="off"
            />
            {query && (
              <button
                type="button"
                className="an-search__clear"
                onClick={() => onQueryChange('')}
                aria-label={copy.index.clearSearch}
              >
                <X size={16} aria-hidden="true" />
              </button>
            )}
          </label>
        </div>
      </div>
    </>
  );
}
