'use client';

import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import Image from '@/components/ui/RemoteImage';
import type { MediaImage } from '@/lib/articles/types';
import { useFocusTrap } from '@/hooks/useFocusTrap';

export interface LightboxLabels {
  close: string;
  previous: string;
  next: string;
  count: (current: number, total: number) => string;
}

interface LightboxProps {
  images: MediaImage[];
  /** Open image index, or null when closed */
  index: number | null;
  caption?: string;
  labels: LightboxLabels;
  onIndexChange: (index: number) => void;
  onClose: () => void;
}

/**
 * Full-screen image viewer: Esc closes, arrow keys / buttons / swipe
 * move between images. Rendered in a portal so ancestor transforms
 * (block reveal animations) can't trap the fixed overlay.
 */
export default function Lightbox({ images, index, caption, labels, onIndexChange, onClose }: LightboxProps) {
  const [mounted, setMounted] = useState(false);
  const [direction, setDirection] = useState(0);
  const dialogRef = useRef<HTMLDivElement>(null);
  const isOpen = index !== null;
  const total = images.length;

  useEffect(() => setMounted(true), []);
  useFocusTrap(dialogRef, isOpen);

  const go = (step: 1 | -1) => {
    if (index === null || total < 2) return;
    setDirection(step);
    onIndexChange((index + step + total) % total);
  };

  // Keyboard and scroll lock while open (focus is handled by useFocusTrap).
  useEffect(() => {
    if (!isOpen) return;
    document.body.classList.add('no-scroll');

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') go(1);
      if (e.key === 'ArrowLeft') go(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.classList.remove('no-scroll');
    };
    // `go` closes over index; re-bind when it changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen, index]);

  if (!mounted) return null;

  const image = index !== null ? images[index] : null;

  return createPortal(
    <AnimatePresence>
      {isOpen && image && (
        <motion.div
          ref={dialogRef}
          className="an-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={image.alt}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
        >
          <div className="an-lightbox__bar" onClick={(e) => e.stopPropagation()}>
            {total > 1 && <span className="an-lightbox__count tabular">{labels.count(index + 1, total)}</span>}
            <button type="button" className="an-lightbox__btn" onClick={onClose} aria-label={labels.close}>
              <X size={22} aria-hidden="true" />
            </button>
          </div>

          <div className="an-lightbox__stage">
            <AnimatePresence initial={false} custom={direction} mode="popLayout">
              <motion.div
                key={image.src}
                className="an-lightbox__frame"
                custom={direction}
                initial={{ opacity: 0, x: direction * 80, scale: direction ? 1 : 0.92 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: direction * -80 }}
                transition={{ type: 'spring', stiffness: 260, damping: 30 }}
                drag={total > 1 ? 'x' : false}
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.4}
                onDragEnd={(_, info) => {
                  if (info.offset.x < -80) go(1);
                  else if (info.offset.x > 80) go(-1);
                }}
                onClick={(e) => e.stopPropagation()}
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes="100vw"
                  className="an-lightbox__img"
                  draggable={false}
                />
              </motion.div>
            </AnimatePresence>

            {total > 1 && (
              <>
                <button
                  type="button"
                  className="an-lightbox__btn an-lightbox__nav an-lightbox__nav--prev"
                  onClick={(e) => { e.stopPropagation(); go(-1); }}
                  aria-label={labels.previous}
                >
                  <ChevronLeft size={26} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  className="an-lightbox__btn an-lightbox__nav an-lightbox__nav--next"
                  onClick={(e) => { e.stopPropagation(); go(1); }}
                  aria-label={labels.next}
                >
                  <ChevronRight size={26} aria-hidden="true" />
                </button>
              </>
            )}
          </div>

          {(caption || image.credit) && (
            <p className="an-lightbox__caption" onClick={(e) => e.stopPropagation()}>
              {caption}
              {image.credit && <span> · {image.credit.name}</span>}
            </p>
          )}
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
