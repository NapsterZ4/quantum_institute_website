'use client';

import { useTranslations } from 'next-intl';
import { Brain, Cpu, Atom } from 'lucide-react';
import { SectionWrapper } from '@/components/common/SectionWrapper';
import { SectionTitle } from '@/components/common/SectionTitle';
import { ScrollReveal } from '@/components/common/ScrollReveal';

const areas = [
  {
    icon: Brain,
    accent: '#3b82f6',
    titleKey: 'home.ai_title',
    descKey: 'home.ai_desc',
  },
  {
    icon: Cpu,
    accent: '#06b6d4',
    titleKey: 'home.robotics_title',
    descKey: 'home.robotics_desc',
  },
  {
    icon: Atom,
    accent: '#8b5cf6',
    titleKey: 'home.quantum_title',
    descKey: 'home.quantum_desc',
  },
];

export function AreasSection() {
  const t = useTranslations();

  return (
    <SectionWrapper>
      <SectionTitle
        title={t('home.areas_title')}
        subtitle={t('home.areas_subtitle')}
      />
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {areas.map((area, index) => {
          const Icon = area.icon;
          return (
            <ScrollReveal key={area.titleKey} delay={index * 0.1}>
              <div
                className="group rounded-xl border border-[#2a2a2a] bg-[#1a1a1a] p-8 transition-all duration-300 hover:border-opacity-50"
                style={{
                  // @ts-expect-error CSS custom property for hover border color
                  '--card-accent': area.accent,
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.borderColor = `${area.accent}80`;
                  (e.currentTarget as HTMLElement).style.boxShadow = `0 0 30px ${area.accent}10`;
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.borderColor = '#2a2a2a';
                  (e.currentTarget as HTMLElement).style.boxShadow = 'none';
                }}
              >
                <div
                  className="flex h-12 w-12 items-center justify-center rounded-lg"
                  style={{ backgroundColor: `${area.accent}1a`, color: area.accent }}
                >
                  <Icon size={24} />
                </div>
                <h3 className="mt-4 font-[family-name:var(--font-space-grotesk)] text-xl font-bold">
                  {t(area.titleKey)}
                </h3>
                <p className="mt-2 text-[#94a3b8]">{t(area.descKey)}</p>
              </div>
            </ScrollReveal>
          );
        })}
      </div>
    </SectionWrapper>
  );
}
