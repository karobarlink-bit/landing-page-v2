'use client';

import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import type { Language } from '@/lib/types';

// Site-wide EN / Roman Urdu preference. Shared by the footer toggle
// and Articlenama, and remembered in localStorage between visits.

const STORAGE_KEY = 'karobarlink:language';
const HTML_LANG: Record<Language, string> = { en: 'en', ur: 'ur-Latn' };

interface LanguageContextValue {
  language: Language;
  setLanguage: (language: Language) => void;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

function isLanguage(value: unknown): value is Language {
  return value === 'en' || value === 'ur';
}

export default function LanguageProvider({ children }: { children: React.ReactNode }) {
  // Always render English on the server and first client pass, then
  // switch to the stored preference — avoids a hydration mismatch.
  const [language, setLanguageState] = useState<Language>('en');

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY);
      if (isLanguage(stored)) setLanguageState(stored);
    } catch {
      // Storage can be unavailable (private mode, blocked cookies) — keep English.
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = HTML_LANG[language];
  }, [language]);

  const setLanguage = useCallback((next: Language) => {
    setLanguageState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Preference just won't persist.
    }
  }, []);

  return (
    <LanguageContext.Provider value={{ language, setLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  const context = useContext(LanguageContext);
  if (!context) throw new Error('useLanguage must be used inside <LanguageProvider>');
  return context;
}
