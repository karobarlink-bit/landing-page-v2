'use client';

import Image from 'next/image';
import type { ImageLoader, ImageProps } from 'next/image';

// next/image with a CDN-aware loader. Sanity's image CDN resizes on
// request, so we ask it for the exact width each slot needs instead of
// running the built-in optimizer (which would download multi-MB
// originals in full first). Other sources fall through to the default
// optimizer. (A client component because loaders are functions, which
// can't be passed as props from server components.)

const RESIZING_CDNS = ['https://cdn.sanity.io/images/'];

const cdnLoader: ImageLoader = ({ src, width, quality }) => {
  const url = new URL(src); // keeps existing params, e.g. Sanity crop `rect`
  url.searchParams.set('w', String(width));
  url.searchParams.set('q', String(quality ?? 75));
  url.searchParams.set('auto', 'format');
  url.searchParams.set('fit', 'max');
  return url.toString();
};

function loaderFor(src: ImageProps['src']): ImageLoader | undefined {
  if (typeof src === 'string' && RESIZING_CDNS.some((cdn) => src.startsWith(cdn))) {
    return cdnLoader;
  }
  return undefined;
}

export default function RemoteImage(props: ImageProps) {
  // `alt` comes through props, so next/image still enforces it.
  return <Image loader={loaderFor(props.src)} {...props} />;
}
