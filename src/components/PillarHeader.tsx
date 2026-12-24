import PageBreadcrumb from './PageBreadcrumb';
import AlasivunAlku from './AlasivunAlku';
import type { HeroKey } from '../data/offerPhotos';

interface PillarHeaderProps {
  eyebrow: string;
  h1: string;
  h1Italic?: string;
  sub: string;
  hero: HeroKey;
}

export default function PillarHeader({ eyebrow, h1, h1Italic, sub, hero }: PillarHeaderProps) {
  const cleanEyebrow = eyebrow.replace(/\s*·\s*/g, ', ');
  const fullTitle = h1Italic ? `${h1Italic} ${h1}` : h1;
  return (
    <>
      <PageBreadcrumb />
      <AlasivunAlku
        eyebrow={cleanEyebrow}
        title={fullTitle}
        description={sub}
        hero={hero}
      />
    </>
  );
}
