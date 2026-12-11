import 'server-only';
import { cookies, draftMode } from 'next/headers';
import { resolvePerspectiveFromCookies } from 'next-sanity/live';

/**
 * Published content normally; drafts with click-to-edit markers when an
 * editor previews from the Studio (draft mode). Outside a request — e.g.
 * generateStaticParams or the sitemap at build time — draftMode() isn't
 * available, which simply means "published".
 */
export async function fetchOptions() {
  let isDraftMode = false;
  try {
    isDraftMode = (await draftMode()).isEnabled;
  } catch {
    // No request scope (build-time static generation).
  }

  if (!isDraftMode) return { perspective: 'published' as const, stega: false };

  const perspective = await resolvePerspectiveFromCookies({ cookies: await cookies() });
  return { perspective: perspective ?? ('drafts' as const), stega: true };
}
