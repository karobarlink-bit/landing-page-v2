import { notFound } from 'next/navigation';
import { stegaClean } from 'next-sanity';
import { initials } from '@/components/experts/Portrait';
import { getExpert, getExperts } from '@/lib/experts';
import { domainStyle } from '@/lib/experts/domains';
import { OG_SIZE, renderOgCard } from '../../articlenama/_og/renderOgImage';

export const size = OG_SIZE;
export const contentType = 'image/png';
export const alt = 'A KarobarLink expert profile';

export async function generateStaticParams() {
  const experts = await getExperts();
  return experts.map(({ slug }) => ({ slug }));
}

export default async function ExpertOgImage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const expert = await getExpert(slug);
  if (!expert) notFound();

  const { short, from, to } = domainStyle(expert.domain);
  const name = stegaClean(expert.name);
  return renderOgCard({
    section: 'Experts',
    kicker: short,
    title: name,
    footer: stegaClean(expert.headline)?.split('|')[0].trim() || expert.domain,
    gradient: { from, to },
    monogram: initials(name),
  });
}
