'use client';

import { Icon } from './IconSprite';
import { useReveal, useSectionScale } from './useReveal';
import { useBooking } from './BookingContext';
import { CONFIG } from './data';

const SERVICES = [
  {
    key: 'electrician', icon: 'i-bolt', name: 'Electrician', from: 'PKR 800',
    img: 'electrician', alt: 'Electrician in a hard hat installing wiring in a wall panel', h: 668,
    desc: 'Fan installation, wiring faults, switchboards and DB box repairs.',
    ticks: ['Fan & light fitting', 'Wiring & short circuits'], time: '30–90 min', aria: 'Book an electrician',
  },
  {
    key: 'plumber', icon: 'i-drop', name: 'Plumber', from: 'PKR 700',
    img: 'plumber', alt: 'Plumber repairing pipework in a modern bathroom', h: 667,
    desc: 'Leak repairs, mixer and tap changes, water tanks and motors.',
    ticks: ['Leaks & blockages', 'Tanks, motors & geysers'], time: '30–120 min', aria: 'Book a plumber',
  },
  {
    key: 'ac', icon: 'i-snow', name: 'AC Technician', from: 'PKR 2,500',
    img: 'ac', alt: 'Split air-conditioner outdoor unit mounted on a wall bracket', h: 667,
    desc: 'AC service, gas refill, installation and shifting before summer.',
    ticks: ['Service & gas refill', 'Install & shifting'], time: '1–2 hours', aria: 'Book an AC technician',
  },
  {
    key: 'cctv', icon: 'i-cctv', name: 'CCTV', from: 'PKR 3,500',
    img: 'cctv', alt: 'Security camera mounted on the corner of a white brick wall', h: 667,
    desc: 'Camera installation, DVR and mobile-view setup, and repairs.',
    ticks: ['Homes & shops', 'Phone viewing set up'], time: '2–4 hours', aria: 'Book a CCTV installation',
  },
  {
    key: 'carpenter', icon: 'i-hammer', name: 'Carpenter', from: 'PKR 1,000',
    img: 'carpenter', alt: 'Carpenter marking a measurement on a wooden board', h: 667,
    desc: 'Door and lock repairs, cabinets, wardrobes and furniture fitting.',
    ticks: ['Doors, locks & hinges', 'Cabinets & wardrobes'], time: '1–3 hours', aria: 'Book a carpenter',
  },
  {
    key: 'painter', icon: 'i-roller', name: 'Painter', from: 'PKR 4,500',
    img: 'painter', alt: 'Paint roller applying fresh white paint to a wall', h: 750,
    desc: 'Room painting, damp and seepage treatment, and touch-ups.',
    ticks: ['Rooms & exteriors', 'Seepage treatment'], time: '1–2 days', aria: 'Book a painter',
  },
] as const;

const MORE_TRADES = [
  { key: 'geyser', label: 'Geyser' },
  { key: 'solar', label: 'Solar' },
  { key: 'ups', label: 'UPS & inverter' },
  { key: 'mason', label: 'Mason' },
  { key: 'tiles', label: 'Tiles' },
  { key: 'welder', label: 'Welder' },
  { key: 'washing', label: 'Washing machine' },
  { key: 'fridge', label: 'Fridge' },
] as const;

function ServiceCard({ s, index }: { s: (typeof SERVICES)[number]; index: number }) {
  const ref = useReveal<HTMLDivElement>(index);
  const { openBooking } = useBooking();
  return (
    <article className="svc" data-reveal ref={ref}>
      <div className="svc__media">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={`/images/svc-${s.img}-600.webp`}
          srcSet={`/images/svc-${s.img}-600.webp 600w, /images/svc-${s.img}-1000.webp 1000w`}
          sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 400px"
          alt={s.alt}
          width={1000}
          height={s.h}
          loading="lazy"
        />
        <span className="svc__icon"><Icon id={s.icon} /></span>
      </div>
      <div className="svc__body">
        <div className="svc__row"><h3>{s.name}</h3><span className="price">From <b>{s.from}</b></span></div>
        <p>{s.desc}</p>
        <ul className="ticks">
          {s.ticks.map((t) => <li key={t}><Icon id="i-check" />{t}</li>)}
        </ul>
        <div className="svc__foot">
          <span className="svc__time"><Icon id="i-clock" /> {s.time}</span>
          <a
            className="arrow-btn"
            href={CONFIG.links.book}
            aria-label={s.aria}
            onClick={(e) => { e.preventDefault(); openBooking({ service: s.key }); }}
          >
            <Icon id="i-arrow-ur" />
          </a>
        </div>
      </div>
    </article>
  );
}

export default function Services() {
  const scaleRef = useSectionScale<HTMLDivElement>();
  const headRef = useReveal<HTMLDivElement>(0);
  const moreRef = useReveal<HTMLDivElement>(0);
  const { openBooking } = useBooking();

  return (
    <section className="section section--tint" id="services" aria-labelledby="services-title">
      <div className="wrap" ref={scaleRef}>
        <div className="center-head" data-reveal ref={headRef}>
          <p className="eyebrow">Popular services</p>
          <h2 id="services-title">Every job at home, priced before you book.</h2>
          <p className="lead">Each trade shows its starting rate up front. If the job turns out bigger, the extra item and its price appear in the app — work continues only when you approve.</p>
        </div>

        <div className="services">
          {SERVICES.map((s, i) => <ServiceCard key={s.key} s={s} index={i} />)}
        </div>

        <div className="moretrades" data-reveal ref={moreRef}>
          <span>Also available:</span>
          {MORE_TRADES.map((t) => (
            <button key={t.key} type="button" className="chip" onClick={() => openBooking({ service: t.key })}>
              {t.label}
            </button>
          ))}
        </div>
        <p className="footnote">Rates shown are starting labour rates. Parts are charged separately and confirmed before work begins.</p>
      </div>
    </section>
  );
}
