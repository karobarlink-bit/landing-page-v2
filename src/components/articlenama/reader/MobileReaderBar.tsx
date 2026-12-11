'use client';

import { useEffect, useRef, useState } from 'react';
import type { RefObject } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useSpring } from 'motion/react';
import { List, Share2, X } from 'lucide-react';
import { useFocusTrap } from '@/hooks/useFocusTrap';
import ArticleToc from './ArticleToc';
import type { TocItem } from './ArticleToc';
import ShareButtons, { useShareUrl } from './ShareButtons';
import type { ShareLabels } from './ShareButtons';

interface MobileReaderBarProps {
  target: RefObject<HTMLElement | null>;
  title: string;
  toc: TocItem[];
  activeId: string;
  labels: ShareLabels & {
    contents: string;
    share: string;
    shareArticle: string;
    close: string;
    progress: (percent: number) => string;
  };
}

const RING = 2 * Math.PI * 16; // circumference for r=16

/**
 * Floating bar for screens without side rails (<1200px): progress ring,
 * contents sheet and share — native share sheet when the device has one.
 */
export default function MobileReaderBar({ target, title, toc, activeId, labels }: MobileReaderBarProps) {
  const [mounted, setMounted] = useState(false);
  const [visible, setVisible] = useState(false);
  const [sheet, setSheet] = useState<'toc' | 'share' | null>(null);
  const [percent, setPercent] = useState(0);
  const url = useShareUrl();
  const sheetRef = useRef<HTMLDivElement>(null);
  useFocusTrap(sheetRef, sheet !== null);

  const { scrollYProgress } = useScroll({ target, offset: ['start 72px', 'end end'] });
  const ring = useSpring(scrollYProgress, { stiffness: 140, damping: 30 });

  useEffect(() => setMounted(true), []);

  // Show once reading has started; hide again at the very end.
  useMotionValueEvent(scrollYProgress, 'change', (p) => {
    setVisible(p > 0.02 && p < 0.995);
    setPercent(Math.round(p * 100));
  });

  useEffect(() => {
    if (!sheet) return;
    document.body.classList.add('no-scroll');
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setSheet(null);
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.classList.remove('no-scroll');
      window.removeEventListener('keydown', onKey);
    };
  }, [sheet]);

  async function share() {
    if (typeof navigator.share === 'function') {
      try {
        await navigator.share({ title, url });
        return;
      } catch {
        // Dismissed or unsupported payload — fall through to our sheet.
      }
    }
    setSheet('share');
  }

  if (!mounted) return null;

  return createPortal(
    <>
      <AnimatePresence>
        {visible && !sheet && (
          <motion.div
            className="an-mbar"
            initial={{ y: 90, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 90, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          >
            <span className="an-mbar__ring" role="img" aria-label={labels.progress(percent)}>
              <svg viewBox="0 0 40 40" aria-hidden="true">
                <circle cx="20" cy="20" r="16" className="an-mbar__track" />
                <motion.circle
                  cx="20"
                  cy="20"
                  r="16"
                  className="an-mbar__fill"
                  style={{ pathLength: ring }}
                />
              </svg>
              <span className="an-mbar__pct tabular">{percent}</span>
            </span>

            {toc.length > 0 && (
              <button type="button" className="an-mbar__btn" onClick={() => setSheet('toc')}>
                <List size={18} aria-hidden="true" />
                {labels.contents}
              </button>
            )}
            <button type="button" className="an-mbar__btn an-mbar__btn--accent" onClick={share}>
              <Share2 size={18} aria-hidden="true" />
              {labels.share}
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {sheet && (
          <motion.div
            className="an-sheet-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSheet(null)}
          >
            <motion.div
              ref={sheetRef}
              className="an-sheet"
              role="dialog"
              aria-modal="true"
              aria-label={sheet === 'toc' ? labels.contents : labels.shareArticle}
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', stiffness: 320, damping: 34 }}
              drag="y"
              dragConstraints={{ top: 0, bottom: 0 }}
              dragElastic={{ top: 0, bottom: 0.6 }}
              onDragEnd={(_, info) => info.offset.y > 100 && setSheet(null)}
              onClick={(e) => e.stopPropagation()}
            >
              <span className="an-sheet__grip" aria-hidden="true" />
              <button type="button" className="an-sheet__close" onClick={() => setSheet(null)} aria-label={labels.close}>
                <X size={20} aria-hidden="true" />
              </button>

              {sheet === 'toc' ? (
                <ArticleToc
                  items={toc}
                  activeId={activeId}
                  title={labels.contents}
                  layoutKey="sheet"
                  onNavigate={() => setSheet(null)}
                />
              ) : (
                <div className="an-sheet__share">
                  <p className="an-toc__title">{labels.shareArticle}</p>
                  <ShareButtons title={title} labels={labels} layout="row" />
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>,
    document.body,
  );
}
