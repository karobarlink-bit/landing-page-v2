// ── KarobarLink App — Cross-domain route map ──────────────────
// The landing page and the product app live on different (sub)domains,
// so every in-app destination needs an absolute URL rather than a
// same-origin relative path.
export const APP_URL =
  process.env.NEXT_PUBLIC_APP_URL ?? 'https://app.karobarlink.com';

export const APP_ROUTES = {
  home:  `${APP_URL}/`,
  login: `${APP_URL}/login`,

  // Candidate (worker)
  registerCandidate:   `${APP_URL}/register/candidate`,
  onboardingCandidate: `${APP_URL}/onboarding/candidate`,
  dashboardCandidate:  `${APP_URL}/dashboard/candidate`,

  // Client (house owner)
  registerClient:   `${APP_URL}/register/client`,
  onboardingClient: `${APP_URL}/onboarding/client`,
  dashboardClient:  `${APP_URL}/dashboard/client`,
  clientJobs:       `${APP_URL}/dashboard/client/jobs`,
  createJob:        `${APP_URL}/dashboard/client/create-job`,
  aiAssistant:      `${APP_URL}/dashboard/client/ai-assistant`,

  // Business
  registerBusiness: `${APP_URL}/register/business`,
} as const;
