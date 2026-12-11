'use client';

import { useState } from 'react';
import { Icon } from './IconSprite';
import { useBooking } from './BookingContext';
import ThemedSelect from './ThemedSelect';
import { useReveal, useSectionScale } from './useReveal';
import { useT } from './i18n';
import type { Bi } from './i18n';
import { CONFIG, CITIES } from './data';

const SERVICE_OPTIONS: { value: string; name: string; price: Bi }[] = [
  { value: 'electrician', name: 'Electrician', price: { en: 'from PKR 800', ur: 'PKR 800 se' } },
  { value: 'plumber', name: 'Plumber', price: { en: 'from PKR 700', ur: 'PKR 700 se' } },
  { value: 'ac', name: 'AC Technician', price: { en: 'from PKR 2,500', ur: 'PKR 2,500 se' } },
  { value: 'cctv', name: 'CCTV', price: { en: 'from PKR 3,500', ur: 'PKR 3,500 se' } },
  { value: 'carpenter', name: 'Carpenter', price: { en: 'from PKR 1,000', ur: 'PKR 1,000 se' } },
  { value: 'painter', name: 'Painter', price: { en: 'from PKR 4,500', ur: 'PKR 4,500 se' } },
];

export default function Homes() {
  const scaleRef = useSectionScale<HTMLDivElement>();
  const ref = useReveal<HTMLDivElement>(0);
  const { openBooking } = useBooking();
  const t = useT();
  const [service, setService] = useState('electrician');
  const [city, setCity] = useState('islamabad');

  return (
    <section className="section section--compact" id="homes" aria-labelledby="homes-title">
      <div className="wrap" ref={scaleRef}>
        <div className="homes" data-reveal ref={ref}>
          <div className="homes__copy">
            <p className="eyebrow">{t({ en: 'For homes', ur: 'Gharon ke liye' })}</p>
            <h2 id="homes-title">{t({ en: 'The same standard, ', ur: 'Wohi miyar, ' })}<span className="hl">{t({ en: 'at your front door.', ur: 'aap ke darwaze par.' })}</span></h2>
            <p className="lead">{t({ en: 'Book one verified expert in about two minutes. The rate is fixed before booking, payment comes after the job, and the work is covered for 30 days.', ur: 'Do minute mein aik verified kaarigar book karein. Rate pehle fix, payment kaam ke baad, aur 30 din ki warranty.' })}</p>
          </div>

          <form className="quickbook quickbook--light" aria-label="Quick booking" onSubmit={(e) => { e.preventDefault(); openBooking({ service, city }); }}>
            <div className="quickbook__field">
              <span>{t({ en: 'Service', ur: 'Service' })}</span>
              <ThemedSelect
                ariaLabel="Choose a service"
                value={service}
                onChange={setService}
                options={SERVICE_OPTIONS.map((o) => ({
                  value: o.value,
                  label: <>{o.name} · <span className="themed-select__price">{t(o.price)}</span></>,
                }))}
              />
            </div>
            <div className="quickbook__field">
              <span>{t({ en: 'City', ur: 'Shehar' })}</span>
              <ThemedSelect
                ariaLabel="Choose your city"
                value={city}
                onChange={setCity}
                options={Object.entries(CITIES).filter(([, c]) => c.live).map(([key, c]) => ({ value: key, label: c.name }))}
              />
            </div>
            <button className="btn btn--primary btn--icon quickbook__go" type="submit">
              {t({ en: 'Book now', ur: 'Abhi book karein' })} <span className="btn__dot"><Icon id="i-arrow" /></span>
            </button>
          </form>

          <a className="homes__app" href={CONFIG.links.app}>
            <Icon id="i-qr" />
            <span><b>{t({ en: 'Get the app', ur: 'App hasil karein' })}</b>{t({ en: 'Track the worker, pay and claim warranty in one place', ur: 'Worker track karein, payment aur warranty aik jagah' })}</span>
            <Icon id="i-arrow" />
          </a>
        </div>
      </div>
    </section>
  );
}
