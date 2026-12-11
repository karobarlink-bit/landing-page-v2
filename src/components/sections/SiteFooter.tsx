'use client';

import KLMark from '@/components/ui/KLMark';
import { useLanguage } from '@/components/providers/LanguageProvider';
import { FOOTER_COPY } from '@/lib/data';

// ── Social icon SVGs (not in lucide-react) ────────────────────
function SocialX({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path fill="currentColor" d="M17.7 3h3.2l-7 8 8.2 10h-6.4l-5-6.2L5 21H1.8l7.5-8.6L1.4 3h6.6l4.5 5.7L17.7 3Zm-1.1 16.2h1.8L7 4.7H5.1l11.5 14.5Z" />
    </svg>
  );
}

function SocialLinkedIn({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path fill="currentColor" d="M6.5 8.8H3.3V21h3.2V8.8ZM4.9 3C3.8 3 3 3.8 3 4.8s.8 1.8 1.9 1.8 1.9-.8 1.9-1.8S6 3 4.9 3Zm16 11.2c0-3.6-1.9-5.3-4.5-5.3-2.1 0-3 1.1-3.5 1.9v-1.6H9.7V21h3.2v-6.5c0-1.7.3-3.4 2.4-3.4s2.2 1.9 2.2 3.5V21h3.2v-6.8Z" />
    </svg>
  );
}

function SocialInstagram({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path fill="currentColor" d="M7.8 2h8.4A5.8 5.8 0 0 1 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8A5.8 5.8 0 0 1 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2Zm0 2A3.8 3.8 0 0 0 4 7.8v8.4A3.8 3.8 0 0 0 7.8 20h8.4a3.8 3.8 0 0 0 3.8-3.8V7.8A3.8 3.8 0 0 0 16.2 4H7.8Zm8.7 2.8a.8.8 0 1 1 0 1.6.8.8 0 0 1 0-1.6ZM12 7.2a4.8 4.8 0 1 1 0 9.6 4.8 4.8 0 0 1 0-9.6Zm0 2a2.8 2.8 0 1 0 0 5.6 2.8 2.8 0 0 0 0-5.6Z" />
    </svg>
  );
}

// ── Component ─────────────────────────────────────────────────
export default function SiteFooter() {
  const { language, setLanguage } = useLanguage();
  const copy = FOOTER_COPY[language];

  return (
    <footer id="about" className="footer">
      <div className="container-wide">
        <div className="footer__grid">

          {/* Brand column */}
          <div className="footer__brand">
            <div className="footer__logo">
              <KLMark size={36} />
            </div>
            <p>{copy.paragraph}</p>
            <div className="social-row" aria-label="Social links">
              <a href="#" aria-label="X / Twitter"><SocialX /></a>
              <a href="#" aria-label="Instagram"><SocialInstagram /></a>
              <a href="#" aria-label="LinkedIn"><SocialLinkedIn /></a>
            </div>
          </div>

          {/* Link columns */}
          {copy.columns.map(({ title, links }) => (
            <div className="footer-column" key={title}>
              <h3>{title}</h3>
              {links.map(({ label, href }) => (
                <a key={label} href={href}>{label}</a>
              ))}
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="footer__bottom">
          <span>{copy.built}</span>
          <span className="language-toggle" aria-label="Language toggle">
            <button
              type="button"
              className={language === 'en' ? 'is-active' : ''}
              onClick={() => setLanguage('en')}
              aria-pressed={language === 'en'}
            >
              EN
            </button>
            <button
              type="button"
              className={language === 'ur' ? 'is-active' : ''}
              onClick={() => setLanguage('ur')}
              aria-pressed={language === 'ur'}
            >
              Urdu
            </button>
          </span>
        </div>
      </div>
    </footer>
  );
}
