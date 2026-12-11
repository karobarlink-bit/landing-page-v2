import { Wrench } from 'lucide-react';
import { SITE_URL } from '@/lib/site';
import { OG_SIZE, renderOgCard } from './articlenama/_og/renderOgImage';

export const size = OG_SIZE;
export const contentType = 'image/png';
export const alt = "KarobarLink — Pakistan's Skill-to-Income Platform";

export default async function HomeOgImage() {
  return renderOgCard({
    section: 'KarobarLink',
    kicker: 'Home Services, Verified',
    title: "Pakistan's Skill-to-Income Platform",
    footer: new URL(SITE_URL).host,
    gradient: { from: '#082C63', to: '#0D47A1' },
    Icon: Wrench,
  });
}
