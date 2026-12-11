import Card from '@/components/ui/Card';
import { HOW_IT_WORKS_CARDS } from '@/lib/data';

export default function HowItWorksSection() {
  return (
    <section id="how-it-works" className="landing-section">
      <div className="container">
        <div className="section-overline">The system</div>
        <h2 className="section-title">How KarobarLink works</h2>

        <div className="how-grid stagger">
          {HOW_IT_WORKS_CARDS.map((card, index) => (
            <Card
              key={card.number}
              className={`how-card${index === 1 ? ' how-card--featured' : ''}`}
            >
              <div className="how-number" aria-hidden="true">
                {card.number}
              </div>
              <h3>{card.title}</h3>
              <p>{card.body}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
