import Link from 'next/link';
import type { Metadata } from 'next';
import { ArrowLeft } from 'lucide-react';
import Badge from '@/components/ui/Badge';
import LegalToc from '@/components/ui/LegalToc';

export const metadata: Metadata = {
  title: 'Terms of Service — KarobarLink',
  description:
    'The agreement between KarobarLink and its users — Trainees/Service Providers, Households, Companies, and Admins — governing use of the Platform.',
};

const TOC_ITEMS = [
  { id: 'agreement-to-terms',            label: '1. Agreement to terms' },
  { id: 'who-can-use',                   label: '2. Who can use KarobarLink' },
  { id: 'account-roles',                 label: '3. Account roles' },
  { id: 'verification',                  label: '4. Verification' },
  { id: 'services-and-service-requests', label: '5. Services & requests' },
  { id: 'payments-and-escrow',           label: '6. Payments & escrow' },
  { id: 'ratings-reviews-conduct',       label: '7. Ratings & conduct' },
  { id: 'disputes-and-cancellations',    label: '8. Disputes' },
  { id: 'certifications',                label: '9. Certifications' },
  { id: 'intellectual-property',         label: '10. Intellectual property' },
  { id: 'termination',                   label: '11. Termination' },
  { id: 'limitation-of-liability',       label: '12. Limitation of liability' },
  { id: 'governing-law',                 label: '13. Governing law' },
  { id: 'changes-to-these-terms',        label: '14. Changes' },
  { id: 'contact',                       label: '15. Contact' },
];

export default function TermsOfServicePage() {
  return (
    <article>
      <div className="legal-intro">
        <Link href="/" className="legal-back">
          <ArrowLeft size={16} aria-hidden="true" />
          Back to home
        </Link>

        <header className="legal-hero">
          <div className="section-overline">Legal</div>
          <h1 className="legal-title">Terms of Service</h1>
          <p className="legal-subtitle">
            The agreement between KarobarLink and its users.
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
        <LegalToc items={TOC_ITEMS} ariaLabel="Sections in these terms" />

        <div className="legal-doc">
        <section className="legal-section" id="agreement-to-terms">
          <span className="legal-section-number">01</span>
          <h2>Agreement to Terms</h2>
          <p>
            These Terms of Service (&ldquo;Terms&rdquo;) govern your access to and use of the KarobarLink mobile
            application and web platform (the &ldquo;Platform&rdquo;), operated by KarobarLink (SMC-Private) Limited,
            a company incorporated in Pakistan under the Companies Act 2017 (SECP Registration No. I124452).
            By creating an account or using the Platform, you agree to these Terms. If you do not agree, do
            not use the Platform.
          </p>
        </section>

        <section className="legal-section" id="who-can-use">
          <span className="legal-section-number">02</span>
          <h2>Who Can Use KarobarLink</h2>
          <ul>
            <li>You must be at least 18 years old</li>
            <li>You must provide accurate identity information, including a valid CNIC, for verification</li>
            <li>You must have the legal capacity to enter into binding agreements under Pakistani law</li>
            <li>Companies registering on the Platform must be represented by an authorized individual</li>
          </ul>
        </section>

        <section className="legal-section" id="account-roles">
          <span className="legal-section-number">03</span>
          <h2>Account Roles</h2>
          <div className="legal-table-wrap">
            <table className="legal-table">
              <thead>
                <tr>
                  <th>Role</th>
                  <th>What they do on the Platform</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Trainee / Service Provider</td>
                  <td>Completes training, earns certification, accepts and delivers service jobs</td>
                </tr>
                <tr>
                  <td>Household</td>
                  <td>Requests services for personal or home use, pays for completed work</td>
                </tr>
                <tr>
                  <td>Company</td>
                  <td>Requests services at scale, manages sites/locations, receives invoices</td>
                </tr>
                <tr>
                  <td>Admin</td>
                  <td>Platform operations, verification, dispute resolution (internal role, not public registration)</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section className="legal-section" id="verification">
          <span className="legal-section-number">04</span>
          <h2>Verification</h2>
          <p>
            Access to certain features, in particular accepting or posting paid service jobs, requires
            identity verification. KarobarLink reserves the right to request additional documentation,
            reject an application, or suspend a verified status if information provided is found to be
            false, expired, or fraudulent.
          </p>
        </section>

        <section className="legal-section" id="services-and-service-requests">
          <span className="legal-section-number">05</span>
          <h2>Services and Service Requests</h2>
          <ul>
            <li>KarobarLink is a marketplace and matching platform. We connect Service Providers with Households and Companies; we are not a party to the underlying service agreement between them and do not employ Service Providers directly</li>
            <li>Service Providers are independent contractors, not employees or agents of KarobarLink</li>
            <li>A Household or Company posting a request is responsible for accurately describing the work and providing a safe environment for the Service Provider</li>
            <li>A Service Provider accepting a job is responsible for completing it to a professional standard consistent with any certification held</li>
          </ul>
        </section>

        <section className="legal-section" id="payments-and-escrow">
          <span className="legal-section-number">06</span>
          <h2>Payments and Escrow</h2>
          <ul>
            <li>Payments for services booked through the Platform are processed through KarobarLink&rsquo;s licensed third-party payment partner</li>
            <li>Funds paid by a Household/Company are held pending job completion and are released to the Service Provider upon confirmation of completion or resolution of any dispute</li>
            <li>KarobarLink may charge a service/platform fee, disclosed at the time of booking</li>
            <li>Refunds are handled per the dispute resolution process in Section 8</li>
          </ul>
        </section>

        <section className="legal-section" id="ratings-reviews-conduct">
          <span className="legal-section-number">07</span>
          <h2>Ratings, Reviews, and Conduct</h2>
          <ul>
            <li>Users may rate and review each other after a completed job; reviews must reflect a genuine transaction and may not contain abusive, defamatory, or false content</li>
            <li>KarobarLink may remove content that violates this standard and may suspend accounts with a pattern of policy violations</li>
            <li>Harassment, discrimination, fraud, or unsafe conduct toward another user or a member of the KarobarLink team is grounds for immediate suspension</li>
          </ul>
        </section>

        <section className="legal-section" id="disputes-and-cancellations">
          <span className="legal-section-number">08</span>
          <h2>Disputes and Cancellations</h2>
          <ul>
            <li>If a Household/Company disputes the quality or completion of a job, they may raise it through the in-app dispute process before releasing payment</li>
            <li>KarobarLink&rsquo;s Admin team reviews evidence (photos, messages, worklog) and issues a decision, which may include a partial or full refund, or release of payment to the Service Provider</li>
            <li>Cancellation policies (notice period, any cancellation fee) are shown at the time of booking</li>
          </ul>
        </section>

        <section className="legal-section" id="certifications">
          <span className="legal-section-number">09</span>
          <h2>Certifications</h2>
          <p>
            Certifications issued through the KarobarLink Learning Management System reflect successful
            completion of the associated course and assessment. They are issued by KarobarLink and, where
            applicable, in partnership with named training institutes; they are not a government-issued
            trade license unless explicitly stated.
          </p>
        </section>

        <section className="legal-section" id="intellectual-property">
          <span className="legal-section-number">10</span>
          <h2>Intellectual Property</h2>
          <p>
            The KarobarLink name, logo, and Platform content are the property of KarobarLink (SMC-Private)
            Limited and are protected under Pakistani trademark and copyright law. You may not copy,
            reproduce, or use KarobarLink&rsquo;s branding without written permission.
          </p>
        </section>

        <section className="legal-section" id="termination">
          <span className="legal-section-number">11</span>
          <h2>Termination</h2>
          <p>
            You may delete your account at any time from within the app. KarobarLink may suspend or
            terminate an account that violates these Terms, provides false verification information, or
            engages in conduct that harms other users or the Platform&rsquo;s integrity.
          </p>
        </section>

        <section className="legal-section" id="limitation-of-liability">
          <span className="legal-section-number">12</span>
          <h2>Limitation of Liability</h2>
          <p>
            KarobarLink facilitates connections between Service Providers and service seekers but does not
            guarantee the quality, safety, or legality of services delivered by independent Service
            Providers, beyond the verification and dispute-resolution processes described in these Terms.
            To the maximum extent permitted under Pakistani law, KarobarLink&rsquo;s liability for any claim
            arising from use of the Platform is limited to the platform fee paid on the transaction giving
            rise to the claim.
          </p>
        </section>

        <section className="legal-section" id="governing-law">
          <span className="legal-section-number">13</span>
          <h2>Governing Law</h2>
          <p>
            These Terms are governed by the laws of the Islamic Republic of Pakistan. Any dispute arising
            from these Terms or use of the Platform is subject to the exclusive jurisdiction of the courts
            of Islamabad.
          </p>
        </section>

        <section className="legal-section" id="changes-to-these-terms">
          <span className="legal-section-number">14</span>
          <h2>Changes to These Terms</h2>
          <p>
            KarobarLink may update these Terms from time to time. Material changes will be notified in-app
            before taking effect. Continued use of the Platform after a change constitutes acceptance.
          </p>
        </section>

        <section className="legal-section" id="contact">
          <span className="legal-section-number">15</span>
          <h2>Contact</h2>
          <dl className="legal-contact">
            <div className="legal-contact-row">
              <dt>Company</dt>
              <dd>KarobarLink (SMC-Private) Limited</dd>
            </div>
            <div className="legal-contact-row">
              <dt>Registered address</dt>
              <dd>Rizwan Centre 85 West, Second Floor (Right), Jinnah Avenue, Main Blue Area, Islamabad, Pakistan</dd>
            </div>
            <div className="legal-contact-row">
              <dt>Support contact</dt>
              <dd>support@karobarlink.com</dd>
            </div>
          </dl>
        </section>
        </div>
      </div>
    </article>
  );
}
