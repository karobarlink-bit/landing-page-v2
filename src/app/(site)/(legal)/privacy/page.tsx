import Link from 'next/link';
import type { Metadata } from 'next';
import { ArrowLeft } from 'lucide-react';
import Badge from '@/components/ui/Badge';
import LegalToc from '@/components/ui/LegalToc';

export const metadata: Metadata = {
  title: 'Privacy Policy — KarobarLink',
  description:
    'How KarobarLink collects, uses, and protects the information of Trainees/Service Providers, Households, Companies, and Administrators on the Platform.',
};

const TOC_ITEMS = [
  { id: 'introduction',              label: '1. Introduction' },
  { id: 'information-we-collect',    label: '2. Information we collect' },
  { id: 'why-we-collect',            label: '3. Why we collect this' },
  { id: 'cnic-and-sensitive-data',   label: '4. CNIC & sensitive data' },
  { id: 'payments-and-escrow',       label: '5. Payments & escrow' },
  { id: 'who-we-share-with',         label: '6. Who we share with' },
  { id: 'storage-security-retention', label: '7. Storage & retention' },
  { id: 'your-rights-and-choices',   label: '8. Your rights' },
  { id: 'children',                  label: '9. Children' },
  { id: 'changes-to-this-policy',    label: '10. Changes' },
  { id: 'contact',                   label: '11. Contact' },
];

export default function PrivacyPolicyPage() {
  return (
    <article>
      <div className="legal-intro">
        <Link href="/" className="legal-back">
          <ArrowLeft size={16} aria-hidden="true" />
          Back to home
        </Link>

        <header className="legal-hero">
          <div className="section-overline">Legal</div>
          <h1 className="legal-title">Privacy Policy</h1>
          <p className="legal-subtitle">
            How KarobarLink collects, uses, and protects your information.
          </p>
          <div className="legal-badges">
            <Badge variant="blue">Effective Aug 17, 2026</Badge>
            <Badge variant="green">Last updated 17 August 2026</Badge>
          </div>
          <p className="legal-meta-line">
            Company: KarobarLink (SMC-Private) Limited — SECP Reg. No. I124452
          </p>
        </header>
      </div>

      <div className="legal-layout">
        <LegalToc items={TOC_ITEMS} ariaLabel="Sections in this policy" />

        <div className="legal-doc">
        <section className="legal-section" id="introduction">
          <span className="legal-section-number">01</span>
          <h2>Introduction</h2>
          <p>
            KarobarLink (SMC-Private) Limited (&ldquo;KarobarLink,&rdquo; &ldquo;we,&rdquo; &ldquo;our,&rdquo; or &ldquo;us&rdquo;)
            operates the KarobarLink mobile application and web platform (together, the &ldquo;Platform&rdquo;),
            connecting trained and verified service providers with households and companies across Pakistan,
            and providing vocational training, certification, and service-matching functionality. This
            Privacy Policy explains what information we collect, why we collect it, how we use and protect
            it, and the choices available to you.
          </p>
          <p>
            This Policy applies to all users of the Platform: Trainees/Service Providers, Households,
            Companies, and Administrators.
          </p>
        </section>

        <section className="legal-section" id="information-we-collect">
          <span className="legal-section-number">02</span>
          <h2>Information We Collect</h2>

          <h3>2.1 Information you provide directly</h3>
          <ul>
            <li>Identity information: full name, CNIC number and CNIC images (for identity verification and KYC), date of birth, gender</li>
            <li>Contact information: phone number, email address, home or business address</li>
            <li>Profile information: skill category, work history, certificates, training records, profile photo</li>
            <li>Verification media: selfie photo taken during onboarding, for identity matching against the CNIC</li>
            <li>Payment-related information: bank account or mobile wallet details needed to receive payouts (processed through our licensed payment partner, see Section 5)</li>
            <li>Service request details: description of the job, photos or short videos of the work site, budget, and scheduling preferences</li>
            <li>Communications: messages sent through in-app chat, support tickets, ratings, and reviews</li>
          </ul>

          <h3>2.2 Information collected automatically</h3>
          <ul>
            <li>Device information: device model, operating system version, unique device identifiers, app version</li>
            <li>Location data: precise GPS location during active service requests (for worker check-in/check-out, distance estimation, and matching nearby service providers); background location is only requested during an active, accepted job and is disclosed to you before activation</li>
            <li>Usage data: pages/screens viewed, features used, crash logs, session duration</li>
            <li>Camera and photo library access: only when you choose to upload a profile photo, a work-site photo, or a verification selfie</li>
          </ul>

          <h3>2.3 Information from third parties</h3>
          <ul>
            <li>Verification results from identity-verification service providers, where used</li>
            <li>Payment and transaction confirmations from our licensed payment partner</li>
            <li>Information from training institutes or partner organizations you were referred through, where applicable</li>
          </ul>
        </section>

        <section className="legal-section" id="why-we-collect">
          <span className="legal-section-number">03</span>
          <h2>Why We Collect This Information</h2>
          <div className="legal-table-wrap">
            <table className="legal-table">
              <thead>
                <tr>
                  <th>Purpose</th>
                  <th>What it relies on</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Verifying your identity before you can offer or request services</td>
                  <td>CNIC, selfie, phone number</td>
                </tr>
                <tr>
                  <td>Matching service requests with the nearest qualified, verified provider</td>
                  <td>Location, skill category, ratings</td>
                </tr>
                <tr>
                  <td>Issuing training certifications</td>
                  <td>Course progress, assessment results</td>
                </tr>
                <tr>
                  <td>Processing payments and escrow release between a Household/Company and a Service Provider</td>
                  <td>Payment details, transaction confirmations, via our licensed payment partner</td>
                </tr>
                <tr>
                  <td>Worker check-in / check-out and dispute resolution</td>
                  <td>GPS location during active jobs, work-site photos, timestamps</td>
                </tr>
                <tr>
                  <td>Customer support and safety investigations</td>
                  <td>Communications, account history</td>
                </tr>
                <tr>
                  <td>Improving the Platform and fixing issues</td>
                  <td>Usage data, crash logs</td>
                </tr>
                <tr>
                  <td>Complying with Pakistani law and responding to lawful government requests</td>
                  <td>Identity and transaction records</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section className="legal-section" id="cnic-and-sensitive-data">
          <span className="legal-section-number">04</span>
          <h2>CNIC and Other Sensitive Data</h2>
          <p>
            Your CNIC is government-issued identity information and we treat it with additional safeguards:
            it is stored in encrypted form, access is limited to the verification team and automated
            verification systems, it is never displayed in full to other users of the Platform (Households
            and Companies see a &ldquo;verified&rdquo; badge, not your CNIC), and it is retained only for as long as
            needed for verification, dispute resolution, and legal recordkeeping requirements, after which
            it is deleted or irreversibly anonymized.
          </p>
        </section>

        <section className="legal-section" id="payments-and-escrow">
          <span className="legal-section-number">05</span>
          <h2>How Payments and Escrow Work</h2>
          <p>
            KarobarLink does not directly hold or custody user funds. Payments between Households/Companies
            and Service Providers are processed through a licensed third-party payment service provider.
            KarobarLink receives transaction confirmations and status updates necessary to release funds
            once a job is marked complete, but does not store your full payment card or bank credentials —
            those are held by the licensed payment partner under its own security and regulatory obligations
            to the State Bank of Pakistan.
          </p>
        </section>

        <section className="legal-section" id="who-we-share-with">
          <span className="legal-section-number">06</span>
          <h2>Who We Share Information With</h2>
          <ul>
            <li>The other party to a transaction: a Household sees the verified Service Provider&rsquo;s name, photo, skill category, and rating; a Service Provider sees the job address and request details necessary to complete the work</li>
            <li>Our licensed payment partner, to process transactions</li>
            <li>Service providers who support our operations: cloud hosting, SMS/OTP delivery, analytics, and customer support tooling, bound by confidentiality and data-processing agreements</li>
            <li>Government or regulatory authorities, only where required by Pakistani law, a valid legal process, or to protect the safety of a user</li>
            <li>Training and certification partners, limited to what&rsquo;s needed to issue or verify a certification</li>
          </ul>
          <div className="legal-note">
            Note: We do not sell personal information to advertisers or data brokers.
          </div>
        </section>

        <section className="legal-section" id="storage-security-retention">
          <span className="legal-section-number">07</span>
          <h2>Data Storage, Security, and Retention</h2>
          <ul>
            <li>Data is encrypted in transit (TLS) and at rest</li>
            <li>Access to identity and payment data is role-restricted and logged</li>
            <li>Photos and videos are stripped of embedded location metadata (EXIF) before storage where not needed for verification purposes</li>
            <li>Account data is retained for as long as your account is active, plus a period required for legal, tax, and dispute-resolution purposes after closure, after which it is deleted or anonymized</li>
          </ul>
        </section>

        <section className="legal-section" id="your-rights-and-choices">
          <span className="legal-section-number">08</span>
          <h2>Your Rights and Choices</h2>
          <ul>
            <li>Access and correct your profile information at any time from within the app</li>
            <li>Request a copy of the personal data we hold about you</li>
            <li>Request deletion of your account and associated data, available directly within the app under Settings, without needing to contact support</li>
            <li>Withdraw location permission at any time, noting that this will limit your ability to accept or track active jobs</li>
            <li>Opt out of non-essential notifications</li>
          </ul>
        </section>

        <section className="legal-section" id="children">
          <span className="legal-section-number">09</span>
          <h2>Children</h2>
          <p>
            The Platform is not directed at, and may not be used by, anyone under 18 years of age. We do not
            knowingly collect information from minors.
          </p>
        </section>

        <section className="legal-section" id="changes-to-this-policy">
          <span className="legal-section-number">10</span>
          <h2>Changes to This Policy</h2>
          <p>
            We may update this Privacy Policy as the Platform evolves or as Pakistani data protection
            regulation develops. Material changes will be notified in-app before they take effect. Continued
            use of the Platform after a change constitutes acceptance of the updated Policy.
          </p>
        </section>

        <section className="legal-section" id="contact">
          <span className="legal-section-number">11</span>
          <h2>Contact</h2>
          <dl className="legal-contact">
            <div className="legal-contact-row">
              <dt>Data controller</dt>
              <dd>KarobarLink (SMC-Private) Limited</dd>
            </div>
            <div className="legal-contact-row">
              <dt>Registered address</dt>
              <dd>Rizwan Centre 85 West, Second Floor (Right), Jinnah Avenue, Main Blue Area, Islamabad, Pakistan</dd>
            </div>
            <div className="legal-contact-row">
              <dt>Privacy contact email</dt>
              <dd>hello@karobarlink.com</dd>
            </div>
          </dl>
        </section>
        </div>
      </div>
    </article>
  );
}
