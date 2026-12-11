// Design presets editors choose from in the Studio. Shared by the Studio
// schema (src/sanity) and the site, so a topic can only ever use colours
// and icons the design was built for. Add new presets here — never let
// editors type raw hex codes or icon names.

import type { AvatarTone } from '@/lib/types';

/** Icon keys must match components exported by lucide-react (see components/articlenama/icons.ts). */
export const ICON_PRESETS = [
  { value: 'Home',           title: 'Home' },
  { value: 'Wrench',         title: 'Wrench' },
  { value: 'Building2',      title: 'Building' },
  { value: 'ShieldCheck',    title: 'Shield' },
  { value: 'Sparkles',       title: 'Sparkles' },
  { value: 'TrendingUp',     title: 'Trend line' },
  { value: 'BookOpen',       title: 'Book' },
  { value: 'Zap',            title: 'Lightning' },
  { value: 'Droplets',       title: 'Water' },
  { value: 'Snowflake',      title: 'Snowflake' },
  { value: 'Sun',            title: 'Sun' },
  { value: 'HardHat',        title: 'Hard hat' },
  { value: 'Hammer',         title: 'Hammer' },
  { value: 'Lightbulb',      title: 'Light bulb' },
  { value: 'Users',          title: 'People' },
  { value: 'Briefcase',      title: 'Briefcase' },
  { value: 'GraduationCap',  title: 'Training' },
  { value: 'Banknote',       title: 'Money' },
  { value: 'MapPin',         title: 'Location' },
  { value: 'Megaphone',      title: 'Announcement' },
  { value: 'HeartHandshake', title: 'Community' },
  { value: 'Newspaper',      title: 'News' },
] as const;

export type IconPreset = (typeof ICON_PRESETS)[number]['value'];

/** Brand gradients (the first six are the original Articlenama topics). */
export const GRADIENT_PRESETS = [
  { value: 'royal',    title: 'Royal blue → sky',    from: '#0D47A1', to: '#38BDF8' },
  { value: 'sunset',   title: 'Yellow → rust',       from: '#F8BA04', to: '#C2410C' },
  { value: 'indigo',   title: 'Navy → violet',       from: '#082C63', to: '#7C3AED' },
  { value: 'forest',   title: 'Green → teal',        from: '#2E7D32', to: '#0F766E' },
  { value: 'navy',     title: 'Blue → navy',         from: '#0D47A1', to: '#082C63' },
  { value: 'berry',    title: 'Berry → yellow',      from: '#9D174D', to: '#F8BA04' },
  { value: 'teal',     title: 'Teal → deep cyan',    from: '#0F766E', to: '#155E75' },
  { value: 'cyan',     title: 'Cyan → royal blue',   from: '#06B6D4', to: '#0D47A1' },
  { value: 'violet',   title: 'Violet → royal blue', from: '#7C3AED', to: '#0D47A1' },
  { value: 'solar',    title: 'Amber → royal blue',  from: '#F59E0B', to: '#0D47A1' },
  { value: 'charcoal', title: 'Charcoal',            from: '#374151', to: '#111827' },
] as const;

const GRADIENT_BY_VALUE = new Map<string, { from: string; to: string }>(
  GRADIENT_PRESETS.map((g) => [g.value, { from: g.from, to: g.to }]),
);

/** Unknown/missing presets fall back to the brand blue so nothing renders broken. */
export function gradientFor(preset: string | undefined): { from: string; to: string } {
  return GRADIENT_BY_VALUE.get(preset ?? '') ?? { from: '#0D47A1', to: '#082C63' };
}

export const AVATAR_TONE_PRESETS: { value: AvatarTone; title: string }[] = [
  { value: 'blue',  title: 'Blue' },
  { value: 'navy',  title: 'Navy' },
  { value: 'green', title: 'Green' },
  { value: 'gold',  title: 'Gold' },
];
