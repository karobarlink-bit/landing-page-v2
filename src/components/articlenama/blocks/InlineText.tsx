import Link from 'next/link';
import { Fragment } from 'react';
import type { ReactNode } from 'react';
import type { InlineSpan, InlineText as InlineTextValue } from '@/lib/articles/types';

// Renders inline text spans as plain text, <strong>, <em> and links.
// Text is never parsed as HTML, so content can't inject markup.

function renderSpan(span: InlineSpan, key: number): ReactNode {
  let node: ReactNode = span.text;
  if (span.italic) node = <em>{node}</em>;
  if (span.bold) node = <strong>{node}</strong>;

  if (span.href) {
    return span.href.startsWith('/') ? (
      <Link key={key} href={span.href}>{node}</Link>
    ) : (
      <a key={key} href={span.href} target="_blank" rel="noopener noreferrer">
        {node}
      </a>
    );
  }

  // Keyed fragment: no wrapper element, so the DOM is just the text/marks.
  return <Fragment key={key}>{node}</Fragment>;
}

export default function InlineText({ text }: { text: InlineTextValue }) {
  return <>{text.map(renderSpan)}</>;
}
