import type { Metadata } from 'next';
import '@/styles/variables.css';
import '@/styles/navbar.css';
import LanguageProvider from '@/components/providers/LanguageProvider';
import IconSprite from '@/components/homepage/IconSprite';
import BookingProvider from '@/components/homepage/BookingContext';
import Navbar from '@/components/homepage/Navbar';
import MobileBar from '@/components/homepage/MobileBar';
import SiteFooter from '@/components/sections/SiteFooter';

// Layout for the public site. Lives in the (site) route group so the
// global stylesheet never loads inside the embedded Sanity Studio
// (/studio), whose UI it would restyle. The URL paths are unchanged.

export const metadata: Metadata = {
  title: 'KarobarLink — Managed work crews for offices, sites and homes',
  description:
    'Office setup, fit-out, installation and upkeep by managed crews of verified tradespeople in Islamabad and Rawalpindi. One team lead, digital sign-off, one monthly invoice.',
  keywords: [
    'KarobarLink', 'skilled workers Pakistan', 'electrician Karachi',
    'office setup Islamabad', 'office fit-out Pakistan', 'facility maintenance Islamabad',
    'home services Pakistan', 'verified workers', 'skilled jobs for youth Pakistan',
  ],
  openGraph: {
    title: 'KarobarLink — Managed work crews for offices, sites and homes',
    description:
      'Built, fitted and kept running by one accountable team. Verified crews, digital sign-off, one invoice.',
    type: 'website',
    locale: 'en_PK',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'KarobarLink — Managed work crews for offices, sites and homes',
    description: 'Built, fitted and kept running by one accountable team.',
  },
};

export default function SiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // The navbar, icon sprite and booking sheet are site chrome: every page
  // in this group gets the same ones.
  return (
    <LanguageProvider>
      <IconSprite />
      <a className="skip" href="#main">Skip to content</a>
      <BookingProvider>
        <Navbar />
        {children}
        <SiteFooter />
        <MobileBar />
      </BookingProvider>
    </LanguageProvider>
  );
}
