import { useLanguage } from '@/components/providers/LanguageProvider';

export interface Bi {
  en: string;
  ur: string;
}

/** Picks the string for the site's current language (EN or Roman Urdu). */
export function useT() {
  const { language } = useLanguage();
  return (bi: Bi) => bi[language];
}
