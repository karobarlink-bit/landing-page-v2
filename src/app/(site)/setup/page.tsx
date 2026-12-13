import type { Metadata } from 'next';
import '@/styles/homepage.css';
import '@/styles/v4.css';
import SetupPage from '@/components/homepage/SetupPage';

export const metadata: Metadata = {
  title: 'Office setup & market entry in Islamabad and Rawalpindi — Karobar Link',
  description:
    'Office fit-outs, IT and power infrastructure and facility maintenance on one fixed timeline, for growing teams and international companies opening in Islamabad and Rawalpindi.',
  alternates: { canonical: '/setup' },
};

export default function Page() {
  return <SetupPage />;
}
