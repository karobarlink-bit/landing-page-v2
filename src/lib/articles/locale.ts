// Pure locale helpers. Kept apart from the data layer so client
// components can import them without pulling the posts into the bundle.

import type { Locale, Localized } from './types';

/** Picks the requested locale, falling back to English. */
export function pickLocale<T>(value: Localized<T>, locale: Locale): T {
  return value[locale] ?? value.en;
}

export function hasLocale<T>(value: Localized<T>, locale: Locale): boolean {
  return value[locale] !== undefined;
}

const DATE_LOCALE: Record<Locale, string> = { en: 'en-GB', ur: 'en-GB' };

/** "2 Oct 2026" — the same format for both locales, since Roman Urdu uses Latin script. */
export function formatArticleDate(iso: string, locale: Locale): string {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString(DATE_LOCALE[locale], {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  });
}
