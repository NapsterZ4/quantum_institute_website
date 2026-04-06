'use client';

import { useTranslations } from 'next-intl';
import { useLocale } from 'next-intl';
import { motion } from 'framer-motion';
import { programs, type Program } from '@/data/programs';
import { SectionWrapper } from '@/components/common/SectionWrapper';
import { SectionTitle } from '@/components/common/SectionTitle';
import { ScrollReveal } from '@/components/common/ScrollReveal';
import { Link } from '@/lib/i18n/navigation';
import {
  getLocalizedField,
  getAreaColor,
  getAreaGradient,
  getStatusColor,
  getLevelColor,
} from '@/lib/utils';
import { type Locale } from '@/lib/i18n/routing';

export function FeaturedPrograms() {
  const t = useTranslations();
  const locale = useLocale() as Locale;
  const featured = programs.filter((p) => p.featured).slice(0, 4);

  return (
    <SectionWrapper alternate>
      <SectionTitle
        title={t('home.programs_title')}
        subtitle={t('home.programs_subtitle')}
      />

      <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
        {featured.map((program: Program, index: number) => {
          const areaColor = getAreaColor(program.area);
          const gradient = getAreaGradient(program.area);
          const statusClasses = getStatusColor(program.status);
          const levelClasses = getLevelColor(program.level);
          const title = getLocalizedField(program, 'title', locale);
          const duration = getLocalizedField(program, 'duration', locale);
          const modality = getLocalizedField(program, 'modality', locale);

          const programSlug = program.isAIRoute
            ? (getLocalizedField(program as Record<string, any>, 'routeSlug', locale) || program.slug)
            : program.slug;
          const programHref = { pathname: '/programas/[slug]' as const, params: { slug: programSlug } };

          return (
            <ScrollReveal key={program.id} delay={index * 0.1}>
              <motion.div
                className="group overflow-hidden rounded-xl border border-[#2a2a2a] bg-[#1a1a1a] transition-colors hover:border-[#3a3a3a]"
                whileHover={{ y: -4 }}
                transition={{ duration: 0.2 }}
              >
                {/* Gradient placeholder */}
                <div
                  className={`h-48 bg-gradient-to-br ${gradient} opacity-80`}
                />

                {/* Body */}
                <div className="p-6">
                  {/* Area tag */}
                  <div className="mb-3 flex items-center gap-1.5">
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{ backgroundColor: areaColor }}
                    />
                    <span className="text-xs font-medium uppercase tracking-wider text-[#94a3b8]">
                      {program.area}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="font-[family-name:var(--font-space-grotesk)] text-xl font-bold leading-tight">
                    {title}
                  </h3>

                  {/* AI Route special info */}
                  {program.isAIRoute && (
                    <p className="mt-2 text-sm font-medium text-amber-400">
                      {program.totalCourses} cursos &middot; {program.totalHours}h &middot; 1 a&ntilde;o intensivo
                    </p>
                  )}

                  {/* Duration + Modality */}
                  <p className="mt-2 text-sm text-[#94a3b8]">
                    {duration} &middot; {modality}
                  </p>

                  {/* Badges */}
                  <div className="mt-3 flex flex-wrap gap-2">
                    <span
                      className={`rounded-full border px-2.5 py-0.5 text-xs font-medium ${statusClasses}`}
                    >
                      {program.status === 'open'
                        ? locale === 'es'
                          ? 'Abierto'
                          : 'Open'
                        : program.status === 'coming_soon'
                          ? locale === 'es'
                            ? 'Pr\u00f3ximamente'
                            : 'Coming Soon'
                          : locale === 'es'
                            ? 'Cerrado'
                            : 'Closed'}
                    </span>
                    <span
                      className={`rounded-full border px-2.5 py-0.5 text-xs font-medium capitalize ${levelClasses}`}
                    >
                      {program.level}
                    </span>
                  </div>

                  {/* CTA */}
                  <Link
                    href={programHref}
                    className="mt-4 inline-flex items-center gap-1 text-sm font-medium transition-colors"
                    style={{ color: program.isAIRoute ? '#f59e0b' : areaColor }}
                  >
                    {program.isAIRoute
                      ? 'Ver ruta completa'
                      : locale === 'es'
                        ? 'Ver detalles'
                        : 'View details'}
                    <span aria-hidden="true">&rarr;</span>
                  </Link>
                </div>
              </motion.div>
            </ScrollReveal>
          );
        })}
      </div>

      <ScrollReveal delay={0.5}>
        <div className="mt-12 text-center">
          <Link
            href="/programas"
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-500 to-cyan-500 px-6 py-3 text-sm font-medium transition-opacity hover:opacity-90"
          >
            {t('home.programs_cta')}
          </Link>
        </div>
      </ScrollReveal>
    </SectionWrapper>
  );
}
