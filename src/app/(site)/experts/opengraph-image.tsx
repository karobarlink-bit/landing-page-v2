import { Users } from 'lucide-react';
import { SITE_URL } from '@/lib/site';
import { OG_SIZE, renderOgCard } from '../articlenama/_og/renderOgImage';

export const size = OG_SIZE;
export const contentType = 'image/png';
export const alt = 'Our Vetted Experts — the KarobarLink Expert Network';

export default async function ExpertsOgImage() {
  return renderOgCard({
    section: 'Experts',
    kicker: 'Expert Network',
    title: 'Our Vetted Experts',
    footer: `${new URL(SITE_URL).host}/experts`,
    gradient: { from: '#082C63', to: '#0D47A1' },
    Icon: Users,
  });
}
