import type { Metadata } from 'next';
import '@/styles/homepage.css';
import SetupPage from '@/components/homepage/SetupPage';

export const metadata: Metadata = {
  title: 'Office setup in Islamabad & Rawalpindi — KarobarLink',
  description:
    'Space, fit-out, installation and upkeep for teams opening in Islamabad and Rawalpindi. One project lead, one contract, one invoice.',
  alternates: { canonical: '/setup' },
};

export default function Page() {
  return <SetupPage />;
}
