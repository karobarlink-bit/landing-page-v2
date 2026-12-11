'use client';

import { useEffect, useState } from 'react';

/**
 * Returns the id of the section currently being read. A section counts
 * as active once its top passes ~100px below the viewport top (under
 * the sticky header) and stays active until the next one does.
 */
export function useScrollSpy(ids: string[], version = ''): string {
  const [activeId, setActiveId] = useState(ids[0] ?? '');
  // `version` forces re-observing when the same ids are re-rendered as new elements.
  const key = `${ids.join('|')}#${version}`;

  useEffect(() => {
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveId(entry.target.id);
        });
      },
      { rootMargin: '-100px 0px -70% 0px', threshold: 0 }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
    // `key` captures the id list; the array itself is often recreated.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  return activeId;
}
