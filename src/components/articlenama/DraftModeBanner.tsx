'use client';

import { usePathname } from 'next/navigation';
import { useIsPresentationTool } from 'next-sanity/hooks';
import { Eye } from 'lucide-react';

/**
 * Shown when draft mode is on but the page is open outside the Studio's
 * preview pane (e.g. a leftover tab), so nobody mistakes drafts for the
 * live site. Inside the Studio it stays hidden.
 */
export default function DraftModeBanner() {
  const isPresentationTool = useIsPresentationTool();
  const pathname = usePathname();

  if (isPresentationTool !== false) return null; // null = still detecting

  return (
    <div className="an-draft-banner" role="status">
      <Eye size={16} aria-hidden="true" />
      <span>Previewing drafts</span>
      <a href={`/api/draft-mode/disable?redirect=${encodeURIComponent(pathname)}`}>Exit preview</a>
    </div>
  );
}
