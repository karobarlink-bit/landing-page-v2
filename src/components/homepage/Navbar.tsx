'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Icon } from './IconSprite';
import { useBooking } from './BookingContext';
import { CONFIG } from './data';

// Section anchors on this page, then the site's other pages.
const SECTION_LINKS = [
  { label: 'Services', href: '/#services' },
  { label: 'How it works', href: '/#how' },
  { label: 'Cities', href: '/#areas' },
  { label: 'For workers', href: '/#workers' },
] as const;

const PAGE_LINKS = [
  { label: 'Experts', href: '/experts' },
  { label: 'Articlenama', href: '/articlenama' },
] as const;

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { openBooking } = useBooking();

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

  return (
    <header className={`nav${scrolled ? ' is-scrolled' : ''}${menuOpen ? ' is-open' : ''}`} id="top">
      <div className="nav__bar">
        <Link className="brand" href="/" aria-label="KarobarLink home">
          <Image src="/kl-logo.png" alt="" width={36} height={31} />
          <span>Karobar<b>Link</b></span>
        </Link>
        <nav className="nav__links" aria-label="Primary">
          {SECTION_LINKS.map((l) => <a key={l.href} href={l.href}>{l.label}</a>)}
          {PAGE_LINKS.map((l) => <Link key={l.href} href={l.href}>{l.label}</Link>)}
        </nav>
        <div className="nav__cta">
          <a className="nav__signin hide-sm" href={CONFIG.links.login}>Sign in</a>
          <a
            className="btn btn--blue btn--sm hide-sm"
            href={CONFIG.links.worker}
            target="_blank"
            rel="noopener"
          >
            Join as a worker
          </a>
          <a
            className="btn btn--primary btn--sm btn--icon"
            href={CONFIG.links.book}
            onClick={(e) => { e.preventDefault(); openBooking(); }}
          >
            Book a service <span className="btn__dot"><Icon id="i-arrow-ur" /></span>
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
        {SECTION_LINKS.map((l) => <a key={l.href} href={l.href} onClick={closeMenu}>{l.label}</a>)}
        <a href="/#business" onClick={closeMenu}>For business</a>
        <a href="/#faq" onClick={closeMenu}>FAQ</a>
        {PAGE_LINKS.map((l) => (
          <Link key={l.href} href={l.href} onClick={closeMenu}>{l.label}</Link>
        ))}
        <a href={CONFIG.links.login} onClick={closeMenu}>Sign in</a>
        <a
          className="btn btn--blue"
          href={CONFIG.links.worker}
          target="_blank"
          rel="noopener"
          onClick={closeMenu}
        >
          Join as a worker
        </a>
      </div>
    </header>
  );
}
