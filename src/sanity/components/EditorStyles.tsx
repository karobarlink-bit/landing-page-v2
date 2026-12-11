'use client';

// How custom text styles look *inside* the Studio editor, so writers get
// a feel for the page while typing (the site has its own real styles).

import type { BlockStyleProps } from 'sanity';

export function LeadStyle(props: BlockStyleProps) {
  return <span style={{ display: 'block', fontSize: '1.2em', lineHeight: 1.55, fontWeight: 500 }}>{props.children}</span>;
}
