'use client';

import { Icon } from './IconSprite';
import { usePathname } from 'next/navigation';
import { CONFIG } from './data';
import { useT } from './i18n';

export default function MobileBar() {
  const isSetup = usePathname() === '/setup';
  const t = useT();
  return (
    <div className="mobilebar" aria-hidden="true">
      {!isSetup && (
        <a className="btn btn--blue" href={CONFIG.links.webApp} target="_blank" rel="noopener" tabIndex={-1}>
          {t({ en: 'Open Web App', ur: 'Web App kholein' })}
        </a>
      )}
      <a className="btn btn--primary btn--icon" href={isSetup ? '#proposal' : CONFIG.links.proposal} tabIndex={-1}>
        {t({ en: 'Get a Proposal', ur: 'Proposal lein' })} <span className="btn__dot"><Icon id="i-arrow-ur" /></span>
      </a>
    </div>
  );
}
