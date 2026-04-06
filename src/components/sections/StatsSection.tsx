'use client';

import { useTranslations } from 'next-intl';
import { useLocale } from 'next-intl';
import { stats, type Stat } from '@/data/stats';
import { SectionWrapper } from '@/components/common/SectionWrapper';
import { SectionTitle } from '@/components/common/SectionTitle';
import { AnimatedCounter } from '@/components/common/AnimatedCounter';
import { getLocalizedField } from '@/lib/utils';
import { type Locale } from '@/lib/i18n/routing';

export function StatsSection() {
  const t = useTranslations();
  const locale = useLocale() as Locale;

  return (
    <SectionWrapper>
      {/* Mesh gradient background */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute left-1/4 top-1/2 h-[400px] w-[400px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-500/5 blur-[100px]" />
        <div className="absolute right-1/4 top-1/2 h-[300px] w-[300px] translate-x-1/2 -translate-y-1/2 rounded-full bg-purple-500/5 blur-[100px]" />
        <div className="absolute left-1/2 top-1/4 h-[350px] w-[350px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-500/5 blur-[100px]" />
      </div>

      <div className="relative">
        <SectionTitle title={t('home.stats_title')} />

        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          {stats.map((stat: Stat) => (
            <AnimatedCounter
              key={stat.id}
              end={stat.value}
              suffix={stat.suffix}
              label={getLocalizedField(stat, 'label', locale)}
            />
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
