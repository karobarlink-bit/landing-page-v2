import type { Metadata } from 'next';
import { stegaClean } from 'next-sanity';
import { notFound } from 'next/navigation';
import ProfileView from '@/components/experts/profile/ProfileView';
import { getExpert, getExperts } from '@/lib/experts';

interface ExpertPageProps {
  params: Promise<{ slug: string }>;
}

// Published profiles are pre-rendered at build time. Other slugs still
// reach the page (so profiles published later work without a rebuild)
// and fall through to notFound() → ./not-found.tsx.
export async function generateStaticParams() {
  const experts = await getExperts();
  return experts.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: ExpertPageProps): Promise<Metadata> {
  const { slug } = await params;
  const expert = await getExpert(slug);
  if (!expert) return {};

  const name = stegaClean(expert.name);
  const title = `${name} | KarobarLink Experts`;
  const description = stegaClean(expert.summary ?? expert.headline) ?? `${name}, ${expert.domain}.`;

  return {
    title,
    description,
    openGraph: { title, description, type: 'profile', locale: 'en_PK' },
    // Images come from ./opengraph-image.tsx (generated for every profile).
    twitter: { card: 'summary_large_image', title, description },
    alternates: { canonical: `/experts/${slug}` },
  };
}

export default async function ExpertPage({ params }: ExpertPageProps) {
  const { slug } = await params;
  const [expert, everyone] = await Promise.all([getExpert(slug), getExperts()]);
  if (!expert) notFound();

  const position = everyone.findIndex((e) => e.slug === expert.slug);
  const others = everyone.filter((e) => e.slug !== expert.slug);
  // Same field first, then whoever follows in the directory.
  const related = [
    ...others.filter((e) => e.domain === expert.domain),
    ...others.filter((e) => e.domain !== expert.domain),
  ].slice(0, 3);

  // Previous and next wrap around, so you can keep browsing.
  const at = (offset: number) =>
    position >= 0 && everyone.length > 1 ? everyone[(position + offset + everyone.length) % everyone.length] : null;

  return (
    <ProfileView
      expert={expert}
      related={related}
      previous={at(-1)}
      next={at(1)}
    />
  );
}
