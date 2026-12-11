import Hero from './Hero';
import Reviews from './Reviews';
import Services from './Services';
import Why from './Why';
import HowItWorks from './HowItWorks';
import Cities from './Cities';
import Workers from './Workers';
import Business from './Business';
import FAQ from './FAQ';
import FinalCTA from './FinalCTA';

export default function HomePage() {
  return (
    <div className="kl-home">
      <main id="main">
        <Hero />
        <Reviews />
        <Services />
        <Why />
        <HowItWorks />
        <Cities />
        <Workers />
        <Business />
        <FAQ />
        <FinalCTA />
      </main>
    </div>
  );
}
