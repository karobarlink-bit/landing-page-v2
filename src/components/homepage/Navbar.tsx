'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { Icon } from './IconSprite';
import { CONFIG } from './data';
import { useT } from './i18n';

// Section anchors on this page, then the site's other pages.
const SECTION_LINKS = [
  { label: { en: 'Businesses', ur: 'Businesses' }, href: '/#business' },
  { label: { en: 'Services', ur: 'Services' }, href: '/#services' },
  { label: { en: 'Homes', ur: 'Ghar' }, href: '/#homes' },
  { label: { en: 'Workers', ur: 'Workers' }, href: '/#workers' },
] as const;

const PAGE_LINKS = [
  { label: { en: 'Office setup', ur: 'Office setup' }, href: '/setup' },
  { label: { en: 'Articlenama', ur: 'Articlenama' }, href: '/articlenama' },
] as const;

// /setup is a paid-ad landing page for businesses: only B2B links there.
const SETUP_LINKS = [
  { label: { en: 'What is covered', ur: 'Kya shamil hai' }, href: '#business' },
  { label: { en: 'How it works', ur: 'Kaise hota hai' }, href: '#how' },
  { label: { en: 'FAQ', ur: 'Sawal jawab' }, href: '#faq' },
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
  const t = useT();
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
          {sectionLinks.map((l) => <a key={l.href} href={l.href}>{t(l.label)}</a>)}
          {pageLinks.map((l) => <Link key={l.href} href={l.href}>{t(l.label)}</Link>)}
        </nav>
        <div className="nav__cta">
          {!isSetup && <a className="nav__signin hide-sm" href={CONFIG.links.login}>{t({ en: 'Sign in', ur: 'Sign in karein' })}</a>}
          {!isSetup && (
            <a className="btn btn--blue btn--sm hide-sm" href={CONFIG.links.webApp} target="_blank" rel="noopener">
              {t({ en: 'Open Web App', ur: 'Web App kholein' })}
            </a>
          )}
          <a className="btn btn--primary btn--sm btn--icon" href={isSetup ? '#proposal' : CONFIG.links.proposal}>
            {t({ en: 'Get a Proposal', ur: 'Proposal lein' })} <span className="btn__dot"><Icon id="i-arrow-ur" /></span>
          </a>
          <button
            className="nav__toggle"
            type="button"
            aria-label={menuOpen ? t({ en: 'Close menu', ur: 'Menu band karein' }) : t({ en: 'Open menu', ur: 'Menu kholein' })}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((o) => !o)}
          >
            <Icon id="i-menu" />
          </button>
        </div>
      </div>
      <div className="nav__mobile" id="mobile-menu" hidden={!menuOpen}>
        {sectionLinks.map((l) => <a key={l.href} href={l.href} onClick={closeMenu}>{t(l.label)}</a>)}
        {!isSetup && <a href="/#faq" onClick={closeMenu}>{t({ en: 'FAQ', ur: 'Sawal jawab' })}</a>}
        {pageLinks.map((l) => (
          <Link key={l.href} href={l.href} onClick={closeMenu}>{t(l.label)}</Link>
        ))}
        {!isSetup && <a href={CONFIG.links.login} onClick={closeMenu}>{t({ en: 'Sign in', ur: 'Sign in karein' })}</a>}
        {isSetup ? (
          <a className="btn btn--blue" href="#proposal" onClick={closeMenu}>{t({ en: 'Get a Proposal', ur: 'Proposal lein' })}</a>
        ) : (
          <a className="btn btn--blue" href={CONFIG.links.webApp} target="_blank" rel="noopener" onClick={closeMenu}>
            {t({ en: 'Open Web App', ur: 'Web App kholein' })}
          </a>
        )}
      </div>
    </header>
  );
}
