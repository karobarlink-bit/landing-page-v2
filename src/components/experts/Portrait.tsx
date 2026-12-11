import { stegaClean } from 'next-sanity';
import RemoteImage from '@/components/ui/RemoteImage';
import { domainStyle } from '@/lib/experts/domains';
import type { ExpertSummary } from '@/lib/experts/types';

export function initials(name: string): string {
  const parts = stegaClean(name).trim().split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

interface PortraitProps {
  expert: Pick<ExpertSummary, 'name' | 'domain' | 'photoUrl'>;
  /** next/image `sizes` for the slot */
  sizes: string;
  className?: string;
}

/**
 * The expert's photo, or an initials artwork in their domain's colours.
 * Decorative: every use sits next to the person's name.
 */
export default function Portrait({ expert, sizes, className = '' }: PortraitProps) {
  const { from, to } = domainStyle(expert.domain);

  return (
    <span
      className={`ex-portrait ${className}`}
      style={{ '--d-from': from, '--d-to': to } as React.CSSProperties}
      aria-hidden="true"
    >
      {expert.photoUrl ? (
        <RemoteImage src={expert.photoUrl} alt="" fill sizes={sizes} className="ex-portrait__img" />
      ) : (
        <span className="ex-portrait__initials">{initials(expert.name)}</span>
      )}
    </span>
  );
}
