// YouTube helpers. Editors paste any normal YouTube link; Studio
// validation and the Sanity adapter derive the 11-char video id from it.

import type { MediaImage } from './types';

const ID = /^[A-Za-z0-9_-]{11}$/;

/** A video's own thumbnail — the poster for video cards and the Watch rail. */
export function youtubeThumbnail(id: string, alt: string): MediaImage {
  return {
    src: `https://i.ytimg.com/vi/${id}/maxresdefault.jpg`,
    alt,
    width: 1280,
    height: 720,
    credit: { name: 'YouTube', href: `https://www.youtube.com/watch?v=${id}` },
  };
}

export function youtubeIdFromUrl(input: string | undefined): string | null {
  if (!input) return null;
  const value = input.trim();
  if (ID.test(value)) return value;

  let url: URL;
  try {
    url = new URL(value);
  } catch {
    return null;
  }

  const host = url.hostname.replace(/^www\.|^m\./, '');
  let id: string | null = null;

  if (host === 'youtu.be') id = url.pathname.slice(1);
  else if (host === 'youtube.com' || host === 'youtube-nocookie.com') {
    if (url.pathname === '/watch') id = url.searchParams.get('v');
    else {
      const match = url.pathname.match(/^\/(?:embed|shorts|live|v)\/([^/?#]+)/);
      id = match?.[1] ?? null;
    }
  }

  return id && ID.test(id) ? id : null;
}
