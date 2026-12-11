import type { ExpertSummary } from '@/lib/experts/types';
import ExpertsHero from './ExpertsHero';
import CoreTeam from './CoreTeam';
import ExpertNetwork from './ExpertNetwork';
import ExpertsCta from './ExpertsCta';
import PauseOffscreen from './PauseOffscreen';
import ScrollProgress from './ScrollProgress';
import SkillRibbon from './SkillRibbon';

interface ExpertsIndexProps {
  /** In display order */
  experts: ExpertSummary[];
}

export default function ExpertsIndex({ experts }: ExpertsIndexProps) {
  const core = experts.filter((expert) => expert.isCore);
  const network = experts.filter((expert) => !expert.isCore);

  return (
    <div className="ex-index">
      <ScrollProgress />
      <PauseOffscreen />
      <ExpertsHero experts={experts} />
      <SkillRibbon experts={experts} />
      {experts.length === 0 && <p className="ex-soon">Profiles are on their way. Please check back soon.</p>}
      {network.length > 0 && <ExpertNetwork experts={network} />}
      {core.length > 0 && <CoreTeam experts={core} />}
      <ExpertsCta experts={network} />
    </div>
  );
}
