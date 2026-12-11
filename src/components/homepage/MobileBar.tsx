'use client';

import { Icon } from './IconSprite';
import { CONFIG } from './data';

export default function MobileBar() {
  return (
    <div className="mobilebar" aria-hidden="true">
      <a className="btn btn--blue" href={CONFIG.links.app} tabIndex={-1}>
        Get the app
      </a>
      <a className="btn btn--primary btn--icon" href={CONFIG.links.proposal} tabIndex={-1}>
        Get a proposal <span className="btn__dot"><Icon id="i-arrow-ur" /></span>
      </a>
    </div>
  );
}
