import { draftMode } from 'next/headers';
import { VisualEditing } from 'next-sanity/visual-editing';
import MotionProvider from '@/components/articlenama/MotionProvider';
import DraftModeBanner from '@/components/articlenama/DraftModeBanner';
import { SanityLive } from '@/sanity/lib/live';
import '@/styles/experts.css';
import '@/styles/experts-flair.css';
import '@/styles/experts-profile.css';

export default async function ExpertsLayout({ children }: { children: React.ReactNode }) {
  // Draft mode is only ever on for editors previewing from the Studio.
  const { isEnabled: isDraftMode } = await draftMode();

  return (
    <div className="landing-shell">
      <main id="main" className="ex-shell">
        <MotionProvider>{children}</MotionProvider>
      </main>
      {/* Renders nothing; refreshes profiles when they change in Sanity. */}
      <SanityLive />
      {isDraftMode && (
        <>
          {/* Click-to-edit overlays for the Studio's Presentation tool */}
          <VisualEditing />
          <DraftModeBanner />
        </>
      )}
    </div>
  );
}
