'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { Icon } from './IconSprite';
import { CONFIG } from './data';

// Section anchors on this page, then the site's other pages.
const SECTION_LINKS = [
  { label: 'Businesses', href: '/#business' },
  { label: 'Services', href: '/#services' },
  { label: 'Homes', href: '/#homes' },
  { label: 'Workers', href: '/#workers' },
] as const;

const PAGE_LINKS = [
  { label: 'Office setup', href: '/setup' },
  { label: 'Articlenama', href: '/articlenama' },
] as const;

// /setup is a paid-ad landing page for businesses: only B2B links there.
const SETUP_LINKS = [
  { label: 'What is covered', href: '#business' },
  { label: 'How it works', href: '#how' },
  { label: 'FAQ', href: '#faq' },
] as const;

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      document.body.classList.toggle('show-mobilebar', window.scrollY > window.innerHeight * 0.8);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const closeMenu = () => setMenuOpen(false);
  const isSetup = usePathname() === '/setup';
  const sectionLinks = isSetup ? SETUP_LINKS : SECTION_LINKS;
  const pageLinks = isSetup ? [] : PAGE_LINKS;

  return (
    <header className={`nav${scrolled ? ' is-scrolled' : ''}${menuOpen ? ' is-open' : ''}`} id="top">
      <div className="nav__bar">
        <Link className="brand" href="/" aria-label="KarobarLink home">
          <Image src="/kl-logo.png" alt="" width={36} height={31} />
          <span>Karobar<b>Link</b></span>
        </Link>
        <nav className="nav__links" aria-label="Primary">
          {sectionLinks.map((l) => <a key={l.href} href={l.href}>{l.label}</a>)}
          {pageLinks.map((l) => <Link key={l.href} href={l.href}>{l.label}</Link>)}
        </nav>
        <div className="nav__cta">
          {!isSetup && <a className="nav__signin hide-sm" href={CONFIG.links.login}>Sign in</a>}
          {!isSetup && (
            <a className="btn btn--blue btn--sm hide-sm" href={CONFIG.links.webApp} target="_blank" rel="noopener">
              Open Web App
            </a>
          )}
          <a className="btn btn--primary btn--sm btn--icon" href={isSetup ? '#proposal' : CONFIG.links.proposal}>
            Get a Proposal <span className="btn__dot"><Icon id="i-arrow-ur" /></span>
          </a>
          <button
            className="nav__toggle"
            type="button"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((o) => !o)}
          >
            <Icon id="i-menu" />
          </button>
        </div>
      </div>
      <div className="nav__mobile" id="mobile-menu" hidden={!menuOpen}>
        {sectionLinks.map((l) => <a key={l.href} href={l.href} onClick={closeMenu}>{l.label}</a>)}
        <a href="/#faq" onClick={closeMenu}>FAQ</a>
        {pageLinks.map((l) => (
          <Link key={l.href} href={l.href} onClick={closeMenu}>{l.label}</Link>
        ))}
        {!isSetup && <a href={CONFIG.links.login} onClick={closeMenu}>Sign in</a>}
        {isSetup ? (
          <a className="btn btn--blue" href="#proposal" onClick={closeMenu}>Get a Proposal</a>
        ) : (
          <a className="btn btn--blue" href={CONFIG.links.webApp} target="_blank" rel="noopener" onClick={closeMenu}>
            Open Web App
          </a>
        )}
      </div>
    </header>
  );
}
