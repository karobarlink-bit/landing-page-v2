import Hero from '@/components/v4/Hero';
import Router from '@/components/v4/Router';
import B2BCore from '@/components/v4/B2BCore';
import Services from '@/components/v4/Services';
import HowItWorks from '@/components/v4/HowItWorks';
import Proof from '@/components/v4/Proof';
import SplitBand from '@/components/v4/SplitBand';
import CoverageFaq from '@/components/v4/CoverageFaq';
import ProposalForm from '@/components/v4/ProposalForm';

// V4 direct-response order: B2B leads, trust before the secondary
// audiences, and the proposal form closes the page.
export default function HomePage() {
  return (
    <div className="kl-home kl-v4">
      <main id="main">
        <Hero />
        <Router />
        <B2BCore />
        <Services />
        <HowItWorks />
        <Proof />
        <SplitBand />
        <CoverageFaq />
        <ProposalForm />
      </main>
    </div>
  );
}
