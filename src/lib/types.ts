// ── KarobarLink — Shared Type Definitions ────────────────────

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'success' | 'accent';
export type ButtonSize = 'md' | 'sm';

export type BadgeVariant = 'blue' | 'green' | 'yellow' | 'gold' | 'silver';

export type AvatarSize = 'sm' | 'md' | 'lg' | 'xl';
export type AvatarTone = 'blue' | 'gold' | 'green' | 'navy';

// ── Data Structures ───────────────────────────────────────────

export interface Service {
  id: string;
  label: string;
  icon: string; // lucide-react icon name key
}

export interface TradeGradient {
  from: string;
  to: string;
}

export interface HowItWorksCard {
  number: string;
  title: string;
  body: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface StatItem {
  value: number;
  suffix: string;
  label: string;
}

export interface MarqueeItem {
  label: string;
  soon?: boolean;
}

export interface FooterLink {
  label: string;
  href: string;
}

export interface FooterColumn {
  title: string;
  links: FooterLink[];
}

export interface FooterLocale {
  paragraph: string;
  built: string;
  columns: FooterColumn[];
}

export type FooterCopy = Record<'en' | 'ur', FooterLocale>;

export type Language = 'en' | 'ur';
