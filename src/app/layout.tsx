import type { Metadata } from 'next';
import { SITE_URL } from '@/lib/site';

// Bare root layout shared by the public site — app/(site) — and the
// embedded Sanity Studio — app/studio. Site styles, fonts and providers
// live in (site)/layout.tsx so they never leak into the Studio UI.

export const metadata: Metadata = {
  // Resolves relative metadata URLs (Open Graph images etc.) to absolute ones.
  metadataBase: new URL(SITE_URL),
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    // Tells Next the smooth scrolling is intentional, so it can switch it
    // off during route transitions (keeps page changes instant).
    <html lang="en" data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  );
}
