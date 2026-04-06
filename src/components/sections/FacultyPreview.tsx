'use client';

import { useTranslations } from 'next-intl';
import { useLocale } from 'next-intl';
import { professors, type Professor } from '@/data/professors';
import { SectionWrapper } from '@/components/common/SectionWrapper';
import { SectionTitle } from '@/components/common/SectionTitle';
import { ScrollReveal } from '@/components/common/ScrollReveal';
import { Link } from '@/lib/i18n/navigation';
import { getLocalizedField, getAreaColor } from '@/lib/utils';
import { type Locale } from '@/lib/i18n/routing';

export function FacultyPreview() {
  const t = useTranslations();
  const locale = useLocale() as Locale;
  const featured = professors.slice(0, 4);

  return (
    <SectionWrapper>
      <SectionTitle
        title={t('home.faculty_title')}
        subtitle={t('home.faculty_subtitle')}
      />

      <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
        {featured.map((professor: Professor, index: number) => (
          <ScrollReveal key={professor.id} delay={index * 0.1}>
            <div className="group rounded-xl border border-[#2a2a2a] bg-[#1a1a1a] p-6 text-center transition-colors hover:border-[#3a3a3a]">
              {/* Photo placeholder */}
              <div
                className="mx-auto mb-4 h-20 w-20 rounded-full bg-gradient-to-br"
                style={{
                  backgroundImage: `linear-gradient(to bottom right, ${getAreaColor(professor.area)}, ${getAreaColor(professor.area)}44)`,
                }}
              />

              {/* Name */}
              <h3 className="font-[family-name:var(--font-space-grotesk)] text-lg font-bold">
                {professor.name}
              </h3>

              {/* Degree badge */}
              <span className="mt-1 inline-block rounded-full bg-blue-500/10 px-2.5 py-0.5 text-xs font-medium text-blue-400">
                {professor.degree}
              </span>

              {/* Role */}
              <p className="mt-2 text-sm text-[#94a3b8]">
                {getLocalizedField(professor, 'role', locale)}
              </p>

              {/* Area tag */}
              <div className="mt-3 flex items-center justify-center gap-1.5">
                <span
                  className="h-2 w-2 rounded-full"
                  style={{ backgroundColor: getAreaColor(professor.area) }}
                />
                <span className="text-xs capitalize text-[#94a3b8]">
                  {professor.area}
                </span>
              </div>
            </div>
          </ScrollReveal>
        ))}
      </div>

      <ScrollReveal delay={0.5}>
        <div className="mt-12 text-center">
          <Link
            href="/sobre-nosotros"
            className="inline-flex items-center gap-2 rounded-xl border border-white/20 px-6 py-3 text-sm font-medium transition-colors hover:bg-white/5"
          >
            {t('home.faculty_cta')}
          </Link>
        </div>
      </ScrollReveal>
    </SectionWrapper>
  );
}
