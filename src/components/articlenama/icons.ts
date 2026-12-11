import {
  Banknote, BookOpen, Briefcase, Building2, Droplets, GraduationCap, Hammer, HardHat,
  HeartHandshake, Home, Lightbulb, MapPin, Megaphone, Newspaper, ShieldCheck, Snowflake,
  Sparkles, Sun, TrendingUp, Users, Wrench, Zap,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import type { IconPreset } from '@/lib/articles/presets';

// Resolves Category.icon (a string, so it can come from the CMS) to a
// component — same pattern as TradeCategoriesSection. Typed against the
// presets, so adding a preset without an icon here fails the type check.
const CATEGORY_ICON_MAP: Record<IconPreset, LucideIcon> = {
  Banknote, BookOpen, Briefcase, Building2, Droplets, GraduationCap, Hammer, HardHat,
  HeartHandshake, Home, Lightbulb, MapPin, Megaphone, Newspaper, ShieldCheck, Snowflake,
  Sparkles, Sun, TrendingUp, Users, Wrench, Zap,
};

export function getCategoryIcon(name: string): LucideIcon {
  return CATEGORY_ICON_MAP[name as IconPreset] ?? Sparkles;
}
