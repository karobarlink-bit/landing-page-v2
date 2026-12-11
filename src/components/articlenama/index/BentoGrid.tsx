'use client';

import { forwardRef, useRef } from 'react';
import { AnimatePresence, motion, useInView, useMotionValue, useReducedMotion, useSpring } from 'motion/react';
import { SearchX } from 'lucide-react';
import { ARTICLENAMA_COPY } from '@/lib/articles/i18n';
import type { ArticleSummary, Locale } from '@/lib/articles/types';
import ArticleCard from '../ArticleCard';
import TipTile from './TipTile';

const MAX_TILT = 4; // degrees
const TIP_POSITION = 4;

type Variant = 'wide' | 'standard';

/**
 * Picks which cards span two columns. On the 3-column desktop grid a
 * row is either wide + standard or three standards, so the layout has
 * no holes when standards ≥ wides and the leftover standards divide by
 * three. We aim for roughly one wide card in five (the bento rhythm),
 * take the most wides that satisfy that, and spread them evenly.
 */
function variantsFor(articleCount: number, extraCells: number): Variant[] {
  const cells = articleCount + extraCells; // extra cells (the tip) are standard
  const fits = (wides: number) => {
    const standards = cells - wides;
    return standards >= wides && (standards - wides) % 3 === 0;
  };

  const preferred = Math.ceil(articleCount / 5);
  let wides = 0;
  for (let w = Math.min(preferred + 2, articleCount); w >= 0; w--) {
    if (fits(w)) { wides = w; break; }
  }
  // Nothing fits (e.g. a single result) — one wide card still looks best.
  if (!fits(wides) && articleCount > 0) wides = Math.min(1, articleCount);

  const variants: Variant[] = Array.from({ length: articleCount }, () => 'standard');
  for (let k = 0; k < wides; k++) {
    variants[Math.floor((k * articleCount) / wides)] = 'wide';
  }
  return variants;
}

const itemMotion = {
  initial: { opacity: 0, y: 28, scale: 0.97 },
  animate: { opacity: 1, y: 0, scale: 1 },
  exit: { opacity: 0, scale: 0.94, transition: { duration: 0.2 } },
};

/** Grid cell that tilts slightly toward the pointer. */
const TiltCell = forwardRef<HTMLDivElement, { className: string; index: number; visible: boolean; children: React.ReactNode }>(
  function TiltCell({ className, index, visible, children }, ref) {
    const reduceMotion = useReducedMotion();
    const rotateX = useSpring(useMotionValue(0), { stiffness: 220, damping: 20 });
    const rotateY = useSpring(useMotionValue(0), { stiffness: 220, damping: 20 });

    function handleMove(e: React.PointerEvent<HTMLDivElement>) {
      if (reduceMotion || e.pointerType !== 'mouse') return;
      const rect = e.currentTarget.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      rotateY.set(x * MAX_TILT * 2);
      rotateX.set(-y * MAX_TILT * 2);
    }

    function handleLeave() {
      rotateX.set(0);
      rotateY.set(0);
    }

    return (
      <motion.div
        ref={ref}
        layout
        className={className}
        variants={itemMotion}
        initial="initial"
        animate={visible ? 'animate' : 'initial'}
        exit="exit"
        transition={{
          layout: { type: 'spring', stiffness: 260, damping: 30 },
          default: { delay: Math.min(index, 8) * 0.05, type: 'spring', stiffness: 160, damping: 20 },
        }}
        style={{ rotateX, rotateY, transformPerspective: 1000 }}
        onPointerMove={handleMove}
        onPointerLeave={handleLeave}
      >
        {children}
      </motion.div>
    );
  },
);

interface BentoGridProps {
  articles: ArticleSummary[];
  locale: Locale;
  showTip: boolean;
  onReset: () => void;
}

export default function BentoGrid({ articles, locale, showTip, onReset }: BentoGridProps) {
  const copy = ARTICLENAMA_COPY[locale];
  // Cards wait until the grid scrolls into view, then stagger in.
  const gridRef = useRef<HTMLDivElement>(null);
  const inView = useInView(gridRef, { once: true, margin: '-80px' });

  if (articles.length === 0) {
    return (
      // Same ref as the grid, so the in-view trigger survives an empty start.
      <div ref={gridRef}>
        <motion.div
          className="an-noresults"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <span className="an-noresults__icon" aria-hidden="true">
            <SearchX size={30} />
          </span>
          <p className="an-noresults__title">{copy.index.noResultsTitle}</p>
          <p className="an-noresults__text">{copy.index.noResultsText}</p>
          <button type="button" className="btn-secondary btn-sm" onClick={onReset}>
            {copy.index.resetFilters}
          </button>
        </motion.div>
      </div>
    );
  }

  const tipShown = showTip && articles.length > TIP_POSITION;
  const variants = variantsFor(articles.length, tipShown ? 1 : 0);

  const cells: React.ReactNode[] = [];
  articles.forEach((article, i) => {
    if (tipShown && i === TIP_POSITION) {
      cells.push(
        <TiltCell key="tip" className="an-bento__cell" index={i} visible={inView}>
          <TipTile label={copy.index.tipLabel} tips={copy.index.tips} />
        </TiltCell>,
      );
    }
    const variant = variants[i];
    cells.push(
      <TiltCell key={article.slug} className={`an-bento__cell an-bento__cell--${variant}`} index={i} visible={inView}>
        <ArticleCard article={article} variant={variant} priority={i < 2} />
      </TiltCell>,
    );
  });

  return (
    <div ref={gridRef} className="an-bento">
      <AnimatePresence mode="popLayout">
        {cells}
      </AnimatePresence>
    </div>
  );
}
