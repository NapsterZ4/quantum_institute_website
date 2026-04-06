'use client';

import { useTranslations } from 'next-intl';
import { SectionWrapper } from '@/components/common/SectionWrapper';
import { SectionTitle } from '@/components/common/SectionTitle';
import { ScrollReveal } from '@/components/common/ScrollReveal';

export function AboutSection() {
  const t = useTranslations();

  return (
    <SectionWrapper alternate={true}>
      <SectionTitle title={t('home.about_title')} />
      <ScrollReveal delay={0.1}>
        <p className="mx-auto max-w-3xl text-center text-lg text-[#94a3b8]">
          {t('home.about_text')}
        </p>
      </ScrollReveal>
    </SectionWrapper>
  );
}
