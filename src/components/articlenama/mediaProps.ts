import type { CSSProperties } from 'react';
import type { MediaImage } from '@/lib/articles/types';

/**
 * Extra next/image props for a CMS image: the editor's focal point (so
 * object-fit: cover crops around the subject) and a blurred placeholder
 * while the photo loads. Both are no-ops for images without them.
 */
export function mediaImageProps(image: MediaImage): {
  style?: CSSProperties;
  placeholder?: 'blur';
  blurDataURL?: string;
} {
  return {
    ...(image.hotspot
      ? { style: { objectPosition: `${(image.hotspot.x * 100).toFixed(1)}% ${(image.hotspot.y * 100).toFixed(1)}%` } }
      : {}),
    ...(image.lqip ? { placeholder: 'blur' as const, blurDataURL: image.lqip } : {}),
  };
}
