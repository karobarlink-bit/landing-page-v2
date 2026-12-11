// Embedded Sanity Studio — the Articlenama editing dashboard at /studio.
// Outside the (site) group, so no site styles, header or footer apply.

import { NextStudio } from 'next-sanity/studio';
import config from '../../../../sanity.config';

export const dynamic = 'force-static';

export { metadata, viewport } from 'next-sanity/studio';

export default function StudioPage() {
  return <NextStudio config={config} />;
}
