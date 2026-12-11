'use client';

import { useState } from 'react';
import { motion } from 'motion/react';
import { Maximize2 } from 'lucide-react';
import Image from '@/components/ui/RemoteImage';
import type { MediaImage } from '@/lib/articles/types';
import Lightbox from './Lightbox';
import { mediaImageProps } from '../mediaProps';
import type { LightboxLabels } from './Lightbox';

type ImageLayout = 'inset' | 'wide' | 'full';

const IMAGE_SIZES: Record<ImageLayout, string> = {
  inset: '(min-width: 768px) 700px, 100vw',
  wide:  '(min-width: 1024px) 900px, 100vw',
  full:  '100vw',
};

// Images unmask from a rounded inset as they scroll into view.
const reveal = {
  hidden: { clipPath: 'inset(12% 8% 12% 8% round 28px)', scale: 1.08 },
  show: {
    clipPath: 'inset(0% 0% 0% 0% round 20px)',
    scale: 1,
    transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] as const },
  },
};

function Credit({ image }: { image: MediaImage }) {
  if (!image.credit) return null;
  const { name, href } = image.credit;
  return (
    <span className="an-figure__credit">
      {href ? <a href={href} target="_blank" rel="noopener noreferrer">{name}</a> : name}
    </span>
  );
}

interface MediaLabels extends LightboxLabels {
  open: string;
}

export function ImageBlock({
  image,
  caption,
  layout = 'inset',
  labels,
}: {
  image: MediaImage;
  caption?: string;
  layout?: ImageLayout;
  labels: MediaLabels;
}) {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <figure className={`an-figure an-figure--${layout}`}>
      <motion.button
        type="button"
        className="an-figure__frame an-zoomable"
        onClick={() => setOpen(0)}
        aria-label={labels.open}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: '-60px' }}
        variants={reveal}
      >
        <Image
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
          sizes={IMAGE_SIZES[layout]}
          className="an-figure__img"
          {...mediaImageProps(image)}
        />
        <span className="an-zoomable__hint" aria-hidden="true">
          <Maximize2 size={16} />
        </span>
      </motion.button>
      {(caption || image.credit) && (
        <figcaption>
          {caption}
          <Credit image={image} />
        </figcaption>
      )}
      <Lightbox
        images={[image]}
        index={open}
        caption={caption}
        labels={labels}
        onIndexChange={setOpen}
        onClose={() => setOpen(null)}
      />
    </figure>
  );
}

export function GalleryBlock({
  images,
  caption,
  labels,
}: {
  images: MediaImage[];
  caption?: string;
  labels: MediaLabels;
}) {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <figure className={`an-figure an-figure--wide an-gallery an-gallery--${Math.min(images.length, 4)}`}>
      <motion.div
        className="an-gallery__grid"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: '-60px' }}
        variants={{ show: { transition: { staggerChildren: 0.15 } } }}
      >
        {images.map((image, i) => (
          <motion.button
            key={image.src}
            type="button"
            className="an-gallery__item an-zoomable"
            onClick={() => setOpen(i)}
            aria-label={`${labels.open}: ${image.alt}`}
            variants={{
              hidden: { opacity: 0, y: 40, rotate: i % 2 ? 3 : -3 },
              show: { opacity: 1, y: 0, rotate: 0, transition: { type: 'spring', stiffness: 120, damping: 16 } },
            }}
            whileHover={{ y: -4 }}
          >
            <Image
              src={image.src}
              alt={image.alt}
              fill
              sizes="(min-width: 1024px) 450px, 50vw"
              className="an-gallery__img"
              {...mediaImageProps(image)}
            />
            <span className="an-zoomable__hint" aria-hidden="true">
              <Maximize2 size={16} />
            </span>
          </motion.button>
        ))}
      </motion.div>
      {caption && (
        <figcaption>
          {caption}
          <Credit image={images[0]} />
        </figcaption>
      )}
      <Lightbox
        images={images}
        index={open}
        caption={caption}
        labels={labels}
        onIndexChange={setOpen}
        onClose={() => setOpen(null)}
      />
    </figure>
  );
}
