'use client';

import { useLanguage } from '@/components/providers/LanguageProvider';
import type { Language } from '@/lib/types';

const OPTIONS: { value: Language; label: string }[] = [
  { value: 'en', label: 'EN' },
  { value: 'ur', label: 'Roman Urdu' },
];

/** Same control (and styles) as the footer toggle — both drive one shared setting. */
export default function LanguageSwitch({ className = '' }: { className?: string }) {
  const { language, setLanguage } = useLanguage();

  return (
    <span className={`language-toggle ${className}`.trim()} role="group" aria-label="Article language">
      {OPTIONS.map(({ value, label }) => (
        <button
          key={value}
          type="button"
          className={language === value ? 'is-active' : ''}
          onClick={() => setLanguage(value)}
          aria-pressed={language === value}
        >
          {label}
        </button>
      ))}
    </span>
  );
}
