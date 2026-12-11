import Link from 'next/link';
import { ArrowLeft, ArrowRight, Award, Check, GraduationCap } from 'lucide-react';
import { domainStyle } from '@/lib/experts/domains';
import type { Expert, ExpertSummary } from '@/lib/experts/types';
import PauseOffscreen from '../PauseOffscreen';
import ScrollProgress from '../ScrollProgress';
import ProfileHero from './ProfileHero';
import RelatedExperts from './RelatedExperts';
import { Block, PopList } from './Reveal';

interface ProfileViewProps {
  expert: Expert;
  related: ExpertSummary[];
  previous: ExpertSummary | null;
  next: ExpertSummary | null;
}

/** Short lists shown beside the main story. */
function sideLists(expert: Expert) {
  return [
    { title: 'Project roles', items: expert.roles },
    { title: 'Industries', items: expert.sectors },
    { title: 'Country experience', items: expert.countries },
    { title: 'Languages', items: expert.languages },
    { title: 'Delivery', items: expert.deliveryModes },
  ].filter((list) => list.items.length > 0);
}

export default function ProfileView({ expert, related, previous, next }: ProfileViewProps) {
  const { from, to } = domainStyle(expert.domain);
  const aside = sideLists(expert);

  return (
    <article className="ex-profile" style={{ '--d-from': from, '--d-to': to } as React.CSSProperties}>
      <ScrollProgress />
      <PauseOffscreen />
      <ProfileHero expert={expert} />

      <div className={`container-wide ex-profile__body${aside.length ? ' ex-profile__body--aside' : ''}`}>
        <div className="ex-profile__main">
          {expert.summary && (
            <Block title="About">
              <p className="ex-profile__summary">{expert.summary}</p>
            </Block>
          )}

          {expert.specialisations.length > 0 && (
            <Block title="Specialisations">
              <PopList items={expert.specialisations} className="ex-chips ex-chips--solid" />
            </Block>
          )}

          {expert.services.length > 0 && (
            <Block title="How they can help">
              <ul className="ex-services">
                {expert.services.map((service) => (
                  <li key={service}>
                    <span className="ex-services__icon" aria-hidden="true">
                      <Check size={16} />
                    </span>
                    {service}
                  </li>
                ))}
              </ul>
            </Block>
          )}

          {expert.highlights.length > 0 && (
            <Block title="Project highlights">
              <PopList items={expert.highlights} className="ex-trail" />
            </Block>
          )}

          {expert.skills.length > 0 && (
            <Block title="Core skills">
              <PopList items={expert.skills} className="ex-chips" />
            </Block>
          )}

          {expert.tools.length > 0 && (
            <Block title="Technologies and platforms">
              <PopList items={expert.tools} className="ex-chips ex-chips--mono" />
            </Block>
          )}

          {(expert.education.length > 0 || expert.certifications.length > 0) && (
            <Block title="Learning and recognition">
              <div className="ex-learning">
                {[
                  { title: 'Education', items: expert.education, Icon: GraduationCap },
                  { title: 'Certifications and achievements', items: expert.certifications, Icon: Award },
                ]
                  .filter((group) => group.items.length > 0)
                  .map(({ title, items, Icon }) => (
                    <div key={title} className="ex-learning__card">
                      <h3>
                        <Icon size={18} aria-hidden="true" />
                        {title}
                      </h3>
                      <ul>
                        {items.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
              </div>
            </Block>
          )}
        </div>

        {aside.length > 0 && (
          <aside className="ex-profile__aside" aria-label="At a glance">
            {aside.map(({ title, items }) => (
              <div key={title} className="ex-glance">
                <h2>{title}</h2>
                <ul>
                  {items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </aside>
        )}
      </div>

      {previous && next && (
        <nav className="container-wide ex-pager" aria-label="Other profiles">
          <Link href={`/experts/${previous.slug}`} className="ex-pager__link">
            <ArrowLeft size={20} aria-hidden="true" />
            <span>
              <small>Previous</small>
              {previous.name}
            </span>
          </Link>
          <Link href={`/experts/${next.slug}`} className="ex-pager__link ex-pager__link--next">
            <span>
              <small>Next</small>
              {next.name}
            </span>
            <ArrowRight size={20} aria-hidden="true" />
          </Link>
        </nav>
      )}

      {related.length > 0 && <RelatedExperts experts={related} />}
    </article>
  );
}
