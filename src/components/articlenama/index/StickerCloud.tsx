'use client';

import Link from 'next/link';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { useMediaQuery } from '@/hooks/useMediaQuery';
import { pickLocale } from '@/lib/articles/locale';
import type { ArticleSummary, Category, CategoryId, Locale } from '@/lib/articles/types';
import ArticleCover from '../ArticleCover';
import { getCategoryIcon } from '../icons';

// Hand-placed sticker spots around the centre card. `depth` sets how
// fast each sticker drifts on scroll (parallax) — bigger is closer.
// Below 640px CSS turns the collage into a wrapped row of stickers.
const SPOTS = [
  { top: '4%',  left: '2%',   rotate: -8, depth: 1.2, float: 5.5 },
  { top: '0%',  right: '6%',  rotate: 6,  depth: 0.7, float: 6.5 },
  { top: '38%', left: '0%',   rotate: 5,  depth: 0.9, float: 7   },
  { top: '42%', right: '0%',  rotate: -6, depth: 1.4, float: 6   },
  { bottom: '2%', left: '0%', rotate: -4, depth: 0.6, float: 7.5 },
  { bottom: '2%', right: '10%', rotate: 7, depth: 1.1, float: 5   },
] as const;

interface StickerCloudProps {
  categories: Category[];
  latest: ArticleSummary | null;
  locale: Locale;
  onSelectTopic: (id: CategoryId) => void;
}

function Sticker({
  category,
  spot,
  index,
  locale,
  onSelect,
}: {
  category: Category;
  spot: (typeof SPOTS)[number];
  index: number;
  locale: Locale;
  onSelect: (id: CategoryId) => void;
}) {
  const reduceMotion = useReducedMotion();
  // In the wrapped phone layout, scroll drift would push stickers into the copy above.
  const isCollage = useMediaQuery('(min-width: 640px)');
  const { scrollY } = useScroll();
  const parallaxY = useTransform(scrollY, [0, 700], [0, -70 * spot.depth]);
  const Icon = getCategoryIcon(category.icon);
  const { rotate, depth: _depth, float, ...position } = spot;

  return (
    <motion.div
      className="an-sticker-slot"
      style={{ ...position, y: reduceMotion || !isCollage ? 0 : parallaxY }}
    >
      <motion.button
        type="button"
        className="an-sticker"
        style={{ '--cat-from': category.gradient.from, '--cat-to': category.gradient.to } as React.CSSProperties}
        onClick={() => onSelect(category.id)}
        initial={{ opacity: 0, scale: 0.6, rotate: rotate * 2 }}
        animate={{
          opacity: 1,
          scale: 1,
          rotate,
          y: reduceMotion ? 0 : [0, -10, 0],
        }}
        transition={{
          opacity: { delay: 0.35 + index * 0.08, duration: 0.4 },
          scale:   { delay: 0.35 + index * 0.08, type: 'spring', stiffness: 260, damping: 16 },
          rotate:  { delay: 0.35 + index * 0.08, type: 'spring', stiffness: 200, damping: 14 },
          y:       { duration: float, repeat: Infinity, ease: 'easeInOut', delay: index * 0.4 },
        }}
        whileHover={{ scale: 1.08, rotate: 0 }}
        whileTap={{ scale: 0.95 }}
      >
        <span className="an-sticker__icon" aria-hidden="true">
          <Icon size={16} />
        </span>
        {pickLocale(category.label, locale)}
      </motion.button>
    </motion.div>
  );
}

export default function StickerCloud({ categories, latest, locale, onSelectTopic }: StickerCloudProps) {
  return (
    <div className="an-hero__art">
      {latest && (
        // Centred by a grid wrapper — motion owns the card's transform.
        <div className="an-hero__center">
          <motion.div
            className="an-hero__card-slot"
            initial={{ opacity: 0, y: 30, rotate: 0 }}
            animate={{ opacity: 1, y: 0, rotate: -3 }}
            transition={{ delay: 0.2, type: 'spring', stiffness: 120, damping: 16 }}
            whileHover={{ rotate: 0, y: -6 }}
          >
            <Link href={`/articlenama/${latest.slug}`} className="an-hero__card">
              <div className="an-hero__card-media">
                <ArticleCover
                  cover={latest.cover}
                  category={latest.category}
                  sizes="300px"
                  priority
                />
              </div>
              <div className="an-hero__card-body">
                <span className="an-hero__card-kicker">{pickLocale(latest.category.label, locale)}</span>
                <span className="an-hero__card-title">{pickLocale(latest.title, locale)}</span>
                <span className="an-hero__card-arrow" aria-hidden="true">
                  <ArrowUpRight size={18} />
                </span>
              </div>
            </Link>
          </motion.div>
        </div>
      )}

      {categories.slice(0, SPOTS.length).map((category, i) => (
        <Sticker
          key={category.id}
          category={category}
          spot={SPOTS[i]}
          index={i}
          locale={locale}
          onSelect={onSelectTopic}
        />
      ))}
    </div>
  );
}
