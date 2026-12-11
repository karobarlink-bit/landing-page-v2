import { BookOpen } from 'lucide-react';
import { SITE_URL } from '@/lib/site';
import { OG_SIZE, renderOgCard } from './_og/renderOgImage';

export const size = OG_SIZE;
export const contentType = 'image/png';
export const alt = 'Articlenama — stories, guides and insights by KarobarLink';

export default async function ArticlenamaOgImage() {
  return renderOgCard({
    kicker: 'Stories · Guides · Insights',
    title: "Real skills, real work — guides and stories from Pakistan's service economy",
    footer: `${new URL(SITE_URL).host}/articlenama`,
    gradient: { from: '#082C63', to: '#0D47A1' },
    Icon: BookOpen,
  });
}
