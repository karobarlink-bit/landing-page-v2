'use client';

import { useState } from 'react';
import { Icon } from '@/components/homepage/IconSprite';
import { useT } from '@/components/homepage/i18n';
import type { Bi } from '@/components/homepage/i18n';

type Tab = 'commercial' | 'residential';

const TRADES: { icon: string; name: Bi; commercial: Bi; residential: Bi }[] = [
  { icon: 'i-bolt', name: { en: 'Electrical & power backup', ur: 'Bijli aur power backup' },
    commercial: { en: 'DB panels, load balancing, UPS, generator and solar tie-ins.', ur: 'DB panels, load balancing, UPS, generator aur solar.' },
    residential: { en: 'Wiring faults, fans and lights, switchboards, UPS setup.', ur: 'Wiring ke masle, pankhe aur lights, switchboards, UPS.' } },
  { icon: 'i-snow', name: { en: 'HVAC & climate control', ur: 'HVAC aur AC' },
    commercial: { en: 'Ducted and VRF systems, split units, scheduled servicing.', ur: 'Ducted aur VRF systems, split units, scheduled servicing.' },
    residential: { en: 'AC installation, servicing, gas top-up and shifting.', ur: 'AC lagwana, service, gas aur shifting.' } },
  { icon: 'i-roller', name: { en: 'Civil, gypsum & paint', ur: 'Civil, gypsum aur paint' },
    commercial: { en: 'Partitions, false ceilings, flooring and full repaints.', ur: 'Partitions, false ceiling, farsh aur poora paint.' },
    residential: { en: 'Room painting, seepage treatment, minor civil repairs.', ur: 'Kamron ka paint, seepage ka ilaaj, choti civil repair.' } },
  { icon: 'i-drop', name: { en: 'Plumbing & sanitary', ur: 'Plumbing aur sanitary' },
    commercial: { en: 'Washroom blocks, pantry lines, pumps and tanks.', ur: 'Washroom blocks, pantry lines, pumps aur tankiyan.' },
    residential: { en: 'Leaks, blockages, taps, geysers and motors.', ur: 'Leakage, blockage, nalkay, geyser aur motor.' } },
  { icon: 'i-cctv', name: { en: 'IT networking & CCTV', ur: 'IT networking aur CCTV' },
    commercial: { en: 'Structured cabling, racks, Wi-Fi, CCTV and access control.', ur: 'Structured cabling, racks, Wi-Fi, CCTV aur access control.' },
    residential: { en: 'Home CCTV, Wi-Fi coverage and phone viewing setup.', ur: 'Ghar ka CCTV, Wi-Fi aur mobile par dekhne ka setup.' } },
  { icon: 'i-hammer', name: { en: 'Carpentry & custom fixtures', ur: 'Carpentry aur custom fixtures' },
    commercial: { en: 'Workstations, reception counters, storage and doors.', ur: 'Workstations, reception counter, storage aur darwaze.' },
    residential: { en: 'Doors and locks, cabinets, wardrobes and repairs.', ur: 'Darwaze aur taale, cabinets, almariyan aur repair.' } },
];

export default function Services() {
  const t = useT();
  const [tab, setTab] = useState<Tab>('commercial');

  return (
    <section className="v4-section v4-section--slate" id="services" aria-labelledby="services-title">
      <div className="wrap">
        <div className="v4-head v4-head--row">
          <div>
            <p className="v4-eyebrow">{t({ en: 'Services', ur: 'Services' })}</p>
            <h2 id="services-title">{t({ en: 'Six core trades. Every one vetted.', ur: 'Chhe bunyadi kaam. Har aik verified.' })}</h2>
          </div>
          <div className="v4-tabs" role="tablist" aria-label={t({ en: 'Service type', ur: 'Service ki qisam' })}>
            {(['commercial', 'residential'] as const).map((k) => (
              <button key={k} type="button" role="tab" aria-selected={tab === k} onClick={() => setTab(k)}>
                {k === 'commercial' ? t({ en: 'Commercial & Offices', ur: 'Commercial aur offices' }) : t({ en: 'Residential & Homes', ur: 'Ghar aur residential' })}
              </button>
            ))}
          </div>
        </div>
        <ul className="v4-matrix" role="tabpanel">
          {TRADES.map((tr) => (
            <li key={tr.name.en}>
              <span className="v4-icon"><Icon id={tr.icon} /></span>
              <h3>{t(tr.name)}</h3>
              <p>{t(tr[tab])}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
