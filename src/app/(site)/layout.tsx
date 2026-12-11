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
  title: 'KarobarLink — Pakistan\'s Skill-to-Income Platform',
  description:
    'Verified workers, fixed prices, no haggling. Connect with skilled tradespeople in Karachi, Lahore, Islamabad and Rawalpindi.',
  keywords: [
    'KarobarLink', 'skilled workers Pakistan', 'electrician Karachi',
    'plumber Lahore', 'home services Pakistan', 'verified workers',
  ],
  openGraph: {
    title: 'KarobarLink — Pakistan\'s Skill-to-Income Platform',
    description:
      'Connect with verified, skilled workers at fair fixed prices. No haggling.',
    type: 'website',
    locale: 'en_PK',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'KarobarLink — Pakistan\'s Skill-to-Income Platform',
    description: 'Verified workers, fixed prices, no haggling.',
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
