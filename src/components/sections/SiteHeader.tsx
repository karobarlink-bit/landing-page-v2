'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowRight, Menu, X } from 'lucide-react';
import KLMark from '@/components/ui/KLMark';
import { APP_ROUTES } from '@/lib/appRoutes';

// Hash links point at the landing page so they also work from
// /experts, /articlenama and the legal pages.
const NAV_LINKS = [
  { label: 'How it works', href: '/#how-it-works' },
  { label: 'Trades',       href: '/#trades'       },
  { label: 'Cities',       href: '/#cities'       },
  { label: 'Experts',      href: '/experts'       },
  { label: 'Articlenama',  href: '/articlenama'   },
] as const;

export default function SiteHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);

  // Close the menu on navigation, Escape, or a tap outside the header.
  useEffect(() => setMenuOpen(false), [pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setMenuOpen(false);
    const onPointer = (e: PointerEvent) => {
      if (!headerRef.current?.contains(e.target as Node)) setMenuOpen(false);
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onPointer);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onPointer);
    };
  }, [menuOpen]);

  const isActive = (href: string) => !href.includes('#') && pathname.startsWith(href);

  return (
    <header ref={headerRef} className="landing-header">
      <div className="container-wide landing-header__inner">
        {/* Brand */}
        <Link href="/" className="landing-brand" aria-label="KarobarLink home">
          <KLMark size={52} />
        </Link>

        {/* Navigation actions */}
        <nav className="landing-header__actions" aria-label="Landing navigation">
          {NAV_LINKS.map(({ label, href }) => (
            <Link
              key={href}
              href={href}
              className={`landing-ghost${href.includes('#') ? ' landing-ghost--section' : ''}${isActive(href) ? ' is-active' : ''}`}
              aria-current={isActive(href) ? 'page' : undefined}
            >
              {label}
            </Link>
          ))}

          <a href={APP_ROUTES.registerBusiness} className="landing-ghost landing-ghost--section">
            For business
          </a>

          <a href={APP_ROUTES.login} className="landing-signin">
            Sign in
          </a>

          <a href={APP_ROUTES.home} className="landing-ghost">
            Get started
          </a>

          <Link href="/app" className="landing-start">
            <span>Download app</span>
            <ArrowRight size={18} aria-hidden="true" />
          </Link>

          <button
            type="button"
            className="landing-menu-btn"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="landing-menu"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          >
            {menuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </nav>
      </div>

      {/* Compact-screen menu (<1024px), where some or all links are hidden */}
      <div
        id="landing-menu"
        className={`landing-menu${menuOpen ? ' is-open' : ''}`}
        inert={!menuOpen}
      >
        <div className="container-wide">
          <nav className="landing-menu__panel" aria-label="Menu">
            {NAV_LINKS.map(({ label, href }) => (
              <Link
                key={href}
                href={href}
                className={`landing-menu__link${isActive(href) ? ' is-active' : ''}`}
                aria-current={isActive(href) ? 'page' : undefined}
                onClick={() => setMenuOpen(false)}
              >
                {label}
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            ))}
            <a href={APP_ROUTES.registerBusiness} className="landing-menu__link">
              For business
              <ArrowRight size={16} aria-hidden="true" />
            </a>
            <a href={APP_ROUTES.login} className="landing-menu__link landing-menu__link--signin">
              Sign in
            </a>
          </nav>
        </div>
      </div>
    </header>
  );
}
