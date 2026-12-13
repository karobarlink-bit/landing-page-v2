import { APP_ROUTES, APP_URL } from '@/lib/appRoutes';

// Single place to change where every CTA on the homepage hands off to.
// Routes come from the shared map so NEXT_PUBLIC_APP_URL still applies.
export const CONFIG = {
  links: {
    book: APP_ROUTES.registerClient,
    worker: APP_ROUTES.registerCandidate,
    business: APP_ROUTES.registerBusiness,
    login: APP_ROUTES.login,
    // Web app first: every "Open Web App" / "Get the App" CTA goes to the web
    // app (NEXT_PUBLIC_APP_URL), not the stores.
    webApp: APP_URL,
    app: APP_ROUTES.registerClient,
    proposal: '/#proposal',
    setup: '/setup',
    site: 'https://www.karobarlink.com',
  },
  // Project desk WhatsApp number, international format without "+" or spaces,
  // e.g. 923001234567. Set NEXT_PUBLIC_WHATSAPP_NUMBER on the host. When it is
  // empty, WhatsApp links still work: they open WhatsApp with the message
  // ready and let the visitor pick the chat.
  whatsapp: (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? '').replace(/\D/g, ''),
  // Where the "Get a proposal" form sends its email (opens the visitor's mail app).
  proposalEmail: 'hello@karobarlink.com',
};

export interface ServiceInfo {
  name: string;
  from: number | null;
  time: string | null;
}

export const SERVICES: Record<string, ServiceInfo> = {
  electrician: { name: 'Electrician', from: 800, time: '30–90 min' },
  plumber: { name: 'Plumber', from: 700, time: '30–120 min' },
  ac: { name: 'AC Technician', from: 2500, time: '1–2 hours' },
  cctv: { name: 'CCTV Installation', from: 3500, time: '2–4 hours' },
  carpenter: { name: 'Carpenter', from: 1000, time: '1–3 hours' },
  painter: { name: 'Painter', from: 4500, time: '1–2 days' },
  geyser: { name: 'Geyser', from: null, time: null },
  solar: { name: 'Solar', from: null, time: null },
  ups: { name: 'UPS & Inverter', from: null, time: null },
  mason: { name: 'Mason', from: null, time: null },
  welder: { name: 'Welder', from: null, time: null },
  tiles: { name: 'Tiles', from: null, time: null },
  washing: { name: 'Washing Machine', from: null, time: null },
  fridge: { name: 'Fridge', from: null, time: null },
};

export interface CityInfo {
  name: string;
  live: boolean;
  wave?: string;
}

export const CITIES: Record<string, CityInfo> = {
  islamabad: { name: 'Islamabad', live: true },
  rawalpindi: { name: 'Rawalpindi', live: true },
  lahore: { name: 'Lahore', live: false, wave: 'Launching next' },
  karachi: { name: 'Karachi', live: false, wave: 'Launching next' },
  faisalabad: { name: 'Faisalabad', live: false, wave: 'Coming soon' },
  peshawar: { name: 'Peshawar', live: false, wave: 'Coming soon' },
  multan: { name: 'Multan', live: false, wave: 'Coming soon' },
  sialkot: { name: 'Sialkot', live: false, wave: 'Coming soon' },
};

// Areas where verified workers are active today.
export const LIVE_AREAS: Record<string, string[]> = {
  islamabad: ['E-11', 'F-10', 'F-11', 'G-9', 'G-10', 'G-11', 'G-12', 'G-13', 'G-14', 'G-15', 'H-13', 'I-8', 'I-10'],
  rawalpindi: ['DHA', 'Bahria Town', 'Saddar', 'Satellite Town', 'Chaklala', 'Westridge', 'Gulraiz'],
};

export function pkr(n: number): string {
  return 'PKR ' + n.toLocaleString('en-PK');
}

/** WhatsApp deep link with a pre-filled message (falls back to the chat picker when no number is set). */
export function waLink(text: string): string {
  return `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(text)}`;
}
