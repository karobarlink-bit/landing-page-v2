import Hero from '@/components/v4/Hero';
import B2BCore from '@/components/v4/B2BCore';
import HowItWorks from '@/components/v4/HowItWorks';
import Proof from '@/components/v4/Proof';
import CoverageFaq from '@/components/v4/CoverageFaq';
import ProposalForm from '@/components/v4/ProposalForm';

// /setup: landing page for B2B ad traffic. No homes or worker sections,
// every CTA leads to the proposal form on this page.
export default function SetupPage() {
  return (
    <div className="kl-home kl-v4">
      <main id="main">
        <Hero variant="setup" />
        <B2BCore />
        <HowItWorks variant="setup" />
        <Proof variant="setup" />
        <CoverageFaq variant="setup" />
        <ProposalForm />
      </main>
    </div>
  );
}
