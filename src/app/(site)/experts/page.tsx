import type { Metadata } from 'next';
import ExpertsIndex from '@/components/experts/ExpertsIndex';
import { getExperts } from '@/lib/experts';

const description =
  'Meet the KarobarLink Expert Network: specialists in software, data centres, networks, telecom, architecture and project delivery.';

export const metadata: Metadata = {
  title: 'Our Vetted Experts | KarobarLink',
  description,
  openGraph: { title: 'Our Vetted Experts — KarobarLink', description, type: 'website', locale: 'en_PK' },
  twitter: { card: 'summary_large_image' },
  alternates: { canonical: '/experts' },
};

export default async function ExpertsPage() {
  const experts = await getExperts();
  return <ExpertsIndex experts={experts} />;
}
