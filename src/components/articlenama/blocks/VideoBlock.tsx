'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Play } from 'lucide-react';
import type { VideoSource } from '@/lib/articles/types';

interface VideoBlockProps {
  source: VideoSource;
  title: string;
  caption?: string;
  duration?: string;
  playLabel: string;
}

/**
 * YouTube videos render as a lightweight poster until clicked, so no
 * third-party iframe loads (or tracks) until the reader opts in.
 */
export default function VideoBlock({ source, title, caption, duration, playLabel }: VideoBlockProps) {
  const [playing, setPlaying] = useState(false);

  return (
    <figure className="an-figure an-figure--wide an-video">
      <div className="an-video__frame">
        {source.kind === 'file' ? (
          <video controls preload="metadata" poster={source.poster} title={title}>
            <source src={source.src} />
          </video>
        ) : playing ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${source.id}?autoplay=1&rel=0`}
            title={title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <button
            type="button"
            className="an-video__poster"
            onClick={() => setPlaying(true)}
            aria-label={playLabel}
          >
            <Image
              src={`https://i.ytimg.com/vi/${source.id}/maxresdefault.jpg`}
              alt=""
              fill
              sizes="(min-width: 1024px) 900px, 100vw"
              className="an-video__img"
            />
            <span className="an-video__shade" />
            <span className="an-video__play">
              <Play size={28} fill="currentColor" aria-hidden="true" />
            </span>
            <span className="an-video__meta">
              <span className="an-video__title">{title}</span>
              {duration && <span className="an-video__duration tabular">{duration}</span>}
            </span>
          </button>
        )}
      </div>
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}
