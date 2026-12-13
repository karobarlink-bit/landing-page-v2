'use client';

import { Icon } from './IconSprite';
import { usePathname } from 'next/navigation';
import { CONFIG } from './data';

export default function MobileBar() {
  const isSetup = usePathname() === '/setup';
  return (
    <div className="mobilebar" aria-hidden="true">
      {!isSetup && (
        <a className="btn btn--blue" href={CONFIG.links.webApp} target="_blank" rel="noopener" tabIndex={-1}>
          Open Web App
        </a>
      )}
      <a className="btn btn--primary btn--icon" href={isSetup ? '#proposal' : CONFIG.links.proposal} tabIndex={-1}>
        Get a Proposal <span className="btn__dot"><Icon id="i-arrow-ur" /></span>
      </a>
    </div>
  );
}
