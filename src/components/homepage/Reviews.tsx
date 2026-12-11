'use client';

import { Icon } from './IconSprite';
import { useReveal, useSectionScale } from './useReveal';

const REVIEWS = [
  {
    job: 'AC service',
    quote: 'The technician arrived on time, scanned the QR code and sent before-and-after photos in the app. The rate was exactly what the app showed.',
    initials: 'AK', tone: '', name: 'Ayesha K.', loc: 'G-13/2, Islamabad',
  },
  {
    job: 'Plumbing',
    quote: 'Kitchen leak fixed in 40 minutes. I paid after the work was finished — no bargaining at the door.',
    initials: 'BA', tone: 'avatar--yellow', name: 'Bilal A.', loc: 'Bahria Town, Rawalpindi',
  },
  {
    job: 'Electrical',
    quote: "I was home alone, so seeing the worker's verified name and level before he arrived made all the difference.",
    initials: 'SR', tone: 'avatar--green', name: 'Sana R.', loc: 'F-10/3, Islamabad',
  },
  {
    job: 'CCTV',
    quote: 'Four cameras installed and mobile view set up. When one camera went down, it was fixed free under the warranty.',
    initials: 'UT', tone: '', name: 'Usman T.', loc: 'DHA II, Islamabad',
  },
  {
    job: 'Painting',
    quote: 'Two rooms painted in a single day. Clean work, and every piece of furniture was covered before they started.',
    initials: 'HS', tone: 'avatar--yellow', name: 'Hina S.', loc: 'Satellite Town, Rawalpindi',
  },
  {
    job: 'Office team',
    quote: 'A three-person team for the office. Every visit was recorded, and one invoice arrives at the end of the month.',
    initials: 'IQ', tone: 'avatar--green', name: 'Imran Q.', loc: 'Blue Area, Islamabad',
  },
] as const;

const STATS = [
  { label: 'Jobs completed', value: '2,300+' },
  { label: 'Verified workers', value: '350+' },
  { label: 'Arrive on time', value: '94%' },
  { label: 'Customers who rebook', value: '7 in 10' },
] as const;

function Review({ r, index }: { r: (typeof REVIEWS)[number]; index: number }) {
  const ref = useReveal<HTMLDivElement>(index);
  return (
    <figure className="review" data-reveal ref={ref}>
      <div className="review__head">
        <div className="stars stars--yellow stars--sm">
          {Array.from({ length: 5 }).map((_, i) => <Icon key={i} id="i-star" />)}
        </div>
        <span className="jobtag"><Icon id="i-check" /> Verified job · {r.job}</span>
      </div>
      <blockquote>“{r.quote}”</blockquote>
      <figcaption>
        <span className={`avatar ${r.tone}`.trim()}>{r.initials}</span>
        <span><b>{r.name}</b><small>{r.loc}</small></span>
      </figcaption>
    </figure>
  );
}

export default function Reviews() {
  const scaleRef = useSectionScale<HTMLDivElement>();
  const headRef = useReveal<HTMLDivElement>(0);
  const statsRef = useReveal<HTMLDListElement>(0);

  return (
    <section className="section" id="reviews" aria-labelledby="reviews-title">
      <div className="wrap" ref={scaleRef}>
        <div className="split-head" data-reveal ref={headRef}>
          <div>
            <p className="eyebrow">Customer reviews</p>
            <h2 id="reviews-title">Homes across Islamabad and Rawalpindi rate KarobarLink <span className="hl">4.8 out of 5.</span></h2>
          </div>
          <div className="ratingbox">
            <div className="ratingbox__num">4.8</div>
            <div>
              <div className="stars stars--yellow">
                {Array.from({ length: 5 }).map((_, i) => <Icon key={i} id="i-star" />)}
              </div>
              <p>640+ reviews, each tied to a completed, paid job</p>
            </div>
          </div>
        </div>

        <div className="reviews">
          {REVIEWS.map((r, i) => <Review key={r.name} r={r} index={i} />)}
        </div>

        <dl className="stats" data-reveal ref={statsRef}>
          {STATS.map((s) => (
            <div key={s.label}><dt>{s.label}</dt><dd>{s.value}</dd></div>
          ))}
        </dl>
      </div>
    </section>
  );
}
