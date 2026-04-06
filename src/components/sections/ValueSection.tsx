'use client';

import { useTranslations } from 'next-intl';
import {
  Building2,
  FlaskConical,
  GraduationCap,
  Target,
  ShieldCheck,
  Globe,
} from 'lucide-react';
import { SectionWrapper } from '@/components/common/SectionWrapper';
import { SectionTitle } from '@/components/common/SectionTitle';
import { ScrollReveal } from '@/components/common/ScrollReveal';

const values = [
  { icon: Building2, color: '#3b82f6', index: 1 },
  { icon: FlaskConical, color: '#06b6d4', index: 2 },
  { icon: GraduationCap, color: '#8b5cf6', index: 3 },
  { icon: Target, color: '#f59e0b', index: 4 },
  { icon: ShieldCheck, color: '#10b981', index: 5 },
  { icon: Globe, color: '#ec4899', index: 6 },
];

export function ValueSection() {
  const t = useTranslations();

  return (
    <SectionWrapper alternate={true}>
      <SectionTitle
        title={t('home.value_title')}
        subtitle={t('home.value_subtitle')}
      />
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {values.map((value, idx) => {
          const Icon = value.icon;
          return (
            <ScrollReveal key={value.index} delay={idx * 0.1}>
              <div className="rounded-xl border border-[#2a2a2a] bg-[#1a1a1a] p-6 transition-colors duration-300 hover:border-[#3a3a3a]">
                <div
                  className="flex h-12 w-12 items-center justify-center rounded-full"
                  style={{
                    backgroundColor: `${value.color}1a`,
                    color: value.color,
                  }}
                >
                  <Icon size={22} />
                </div>
                <h3 className="mt-4 font-[family-name:var(--font-space-grotesk)] text-lg font-bold">
                  {t(`home.value_${value.index}_title`)}
                </h3>
                <p className="mt-2 text-sm text-[#94a3b8]">
                  {t(`home.value_${value.index}_desc`)}
                </p>
              </div>
            </ScrollReveal>
          );
        })}
      </div>
    </SectionWrapper>
  );
}
