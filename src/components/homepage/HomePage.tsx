import Hero from './Hero';
import Doors from './Doors';
import Business from './Business';
import Setup from './Setup';
import Youth from './Youth';
import Homes from './Homes';
import Services from './Services';
import HowItWorks from './HowItWorks';
import Reviews from './Reviews';
import Cities from './Cities';
import Workers from './Workers';
import FAQ from './FAQ';
import Proposal from './Proposal';

// Business-first order: businesses and office setup lead, the youth
// story sits in the middle, home services and workers follow.
export default function HomePage() {
  return (
    <div className="kl-home">
      <main id="main">
        <Hero />
        <Doors />
        <Business />
        <Setup />
        <Youth />
        <Homes />
        <Services />
        <Reviews />
        <HowItWorks />
        <Cities />
        <Workers />
        <FAQ />
        <Proposal />
      </main>
    </div>
  );
}
