import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { ImageResponse } from 'next/og';
import type { LucideIcon } from 'lucide-react';
import type { MediaImage } from '@/lib/articles/types';

// Shared Open Graph card for Articlenama (1200×630). Brand gradient,
// logo, title in Plus Jakarta Sans, and either the cover photo or a
// big category icon on the right. Private folder (_og) — not a route.

export const OG_SIZE = { width: 1200, height: 630 };

interface OgCardOptions {
  /** Label beside the logo */
  section?: string;
  kicker: string;
  title: string;
  footer: string;
  gradient: { from: string; to: string };
  /** Remote photo shown tilted on the right */
  imageSrc?: string;
  /** Shown instead of a photo */
  Icon?: LucideIcon;
  /** Large letters, shown instead of an icon */
  monogram?: string;
}

const FONT_DIR = join(process.cwd(), 'node_modules/@fontsource/plus-jakarta-sans/files');

async function loadAssets() {
  const [bold, extraBold, logo] = await Promise.all([
    readFile(join(FONT_DIR, 'plus-jakarta-sans-latin-700-normal.woff')),
    readFile(join(FONT_DIR, 'plus-jakarta-sans-latin-800-normal.woff')),
    readFile(join(process.cwd(), 'public/logo.png')),
  ]);
  return { bold, extraBold, logoSrc: `data:image/png;base64,${logo.toString('base64')}` };
}

/** Size the title down as it gets longer so it never overflows. */
function titleSize(title: string): number {
  if (title.length > 90) return 46;
  if (title.length > 64) return 54;
  return 64;
}

export async function renderOgCard({ section = 'Articlenama', kicker, title, footer, gradient, imageSrc, Icon, monogram }: OgCardOptions) {
  const { bold, extraBold, logoSrc } = await loadAssets();

  return new ImageResponse(
    (
      <div
        style={{
          display: 'flex',
          width: '100%',
          height: '100%',
          padding: 56,
          gap: 48,
          background: `linear-gradient(135deg, ${gradient.from}, ${gradient.to})`,
          fontFamily: 'Plus Jakarta Sans',
          color: '#ffffff',
        }}
      >
        {/* Copy */}
        <div style={{ display: 'flex', flexDirection: 'column', flex: 1, justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <div style={{ display: 'flex', padding: '12px 20px', borderRadius: 20, background: '#ffffff' }}>
              <img src={logoSrc} height={44} width={108} alt="" />
            </div>
            <div style={{ display: 'flex', fontSize: 26, fontWeight: 700, opacity: 0.85 }}>{section}</div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
            <div
              style={{
                display: 'flex',
                alignSelf: 'flex-start',
                padding: '8px 18px',
                borderRadius: 999,
                background: 'rgba(255,255,255,0.2)',
                border: '1px solid rgba(255,255,255,0.35)',
                fontSize: 22,
                fontWeight: 800,
                textTransform: 'uppercase',
                letterSpacing: 2,
              }}
            >
              {kicker}
            </div>
            <div
              style={{
                display: 'flex',
                fontSize: titleSize(title),
                fontWeight: 800,
                lineHeight: 1.08,
                letterSpacing: -1.5,
                textShadow: '0 2px 12px rgba(0,0,0,0.18)',
              }}
            >
              {title}
            </div>
          </div>

          <div style={{ display: 'flex', fontSize: 24, fontWeight: 700, opacity: 0.8 }}>{footer}</div>
        </div>

        {/* Visual */}
        {imageSrc ? (
          <div
            style={{
              display: 'flex',
              width: 400,
              height: 518,
              borderRadius: 36,
              border: '10px solid #ffffff',
              overflow: 'hidden',
              transform: 'rotate(3deg)',
              boxShadow: '0 30px 60px rgba(0,0,0,0.35)',
            }}
          >
            <img src={imageSrc} width={400} height={518} style={{ objectFit: 'cover' }} alt="" />
          </div>
        ) : Icon || monogram ? (
          <div
            style={{
              display: 'flex',
              alignSelf: 'center',
              width: 340,
              height: 340,
              alignItems: 'center',
              justifyContent: 'center',
              borderRadius: 80,
              background: 'rgba(255,255,255,0.16)',
              border: '2px solid rgba(255,255,255,0.3)',
              transform: 'rotate(-6deg)',
            }}
          >
            {monogram ? (
              <div style={{ display: 'flex', fontSize: 140, fontWeight: 800 }}>{monogram}</div>
            ) : Icon ? (
              <Icon size={170} color="#ffffff" strokeWidth={1.6} />
            ) : null}
          </div>
        ) : null}
      </div>
    ),
    {
      ...OG_SIZE,
      fonts: [
        { name: 'Plus Jakarta Sans', data: bold, weight: 700, style: 'normal' },
        { name: 'Plus Jakarta Sans', data: extraBold, weight: 800, style: 'normal' },
      ],
    },
  );
}

/**
 * A crop of the cover sized for the card. Sanity's CDN resizes on request
 * and crops around the editor's focal point.
 */
export function ogImageSrc(image: MediaImage): string {
  if (!image.src.startsWith('https://cdn.sanity.io/images/')) return image.src;

  const url = new URL(image.src); // keeps Sanity's crop `rect`, if any
  for (const [key, value] of Object.entries({ w: '800', h: '1036', fit: 'crop', q: '70', fm: 'jpg' })) {
    url.searchParams.set(key, value);
  }
  if (image.hotspot) {
    url.searchParams.set('crop', 'focalpoint');
    url.searchParams.set('fp-x', image.hotspot.x.toFixed(3));
    url.searchParams.set('fp-y', image.hotspot.y.toFixed(3));
  }
  return url.toString();
}
