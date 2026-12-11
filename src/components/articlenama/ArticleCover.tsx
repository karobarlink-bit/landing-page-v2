import Image from '@/components/ui/RemoteImage';
import type { Category, MediaImage } from '@/lib/articles/types';
import { getCategoryIcon } from './icons';
import { mediaImageProps } from './mediaProps';

interface ArticleCoverProps {
  cover?: MediaImage;
  category: Category;
  /** next/image `sizes` hint for the slot this cover fills */
  sizes: string;
  priority?: boolean;
  className?: string;
}

/**
 * Fills its (positioned) parent. Renders the cover photo, or — when an
 * article has none — branded artwork built from the category gradient.
 */
export default function ArticleCover({
  cover,
  category,
  sizes,
  priority = false,
  className = '',
}: ArticleCoverProps) {
  const style = {
    '--cover-from': category.gradient.from,
    '--cover-to':   category.gradient.to,
  } as React.CSSProperties;

  if (cover) {
    return (
      <div className={`an-cover ${className}`.trim()} style={style}>
        <Image
          src={cover.src}
          alt={cover.alt}
          fill
          sizes={sizes}
          priority={priority}
          className="an-cover__img"
          {...mediaImageProps(cover)}
        />
      </div>
    );
  }

  const Icon = getCategoryIcon(category.icon);

  return (
    <div className={`an-cover an-cover--art ${className}`.trim()} style={style} aria-hidden="true">
      <span className="an-cover__ring an-cover__ring--lg" />
      <span className="an-cover__ring an-cover__ring--sm" />
      <span className="an-cover__icon">
        <Icon size={44} strokeWidth={1.75} />
      </span>
    </div>
  );
}
