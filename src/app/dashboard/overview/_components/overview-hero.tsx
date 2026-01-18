'use client';

import Image from 'next/image';
import { useI18n } from '@/components/shared/i18n-provider';

const HERO_IMAGE = {
  src: '/overview-hero.png',
  width: 1638,
  height: 304
};

export function OverviewHero() {
  const { t } = useI18n();

  return (
    <div className='bg-card w-full overflow-hidden rounded-xl border'>
      <Image
        src={HERO_IMAGE.src}
        alt={t('templates.overview.heroAlt')}
        width={HERO_IMAGE.width}
        height={HERO_IMAGE.height}
        className='h-auto w-full'
        priority
      />
    </div>
  );
}
