import type { InlineText } from './types';

/**
 * Removes zero-width characters. In CMS preview, text carries invisible
 * click-to-edit markers, and one of them (U+FEFF) counts as whitespace in
 * JS regexes — so strip them before splitting text into words.
 */
export function stripInvisible(text: string): string {
  return text.replace(/[​-‍⁠-⁤﻿]/g, '');
}

/** The words a reader sees, without formatting — for reading time. */
export function inlineToPlainText(text: InlineText): string {
  return text.map((span) => span.text).join('');
}
