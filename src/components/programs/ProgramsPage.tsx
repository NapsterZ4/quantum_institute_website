'use client';

import { useState } from 'react';
import { useTranslations, useLocale } from 'next-intl';
import { Link } from '@/lib/i18n/navigation';
import { motion } from 'framer-motion';
import { Clock, MapPin, Calendar, ArrowRight } from 'lucide-react';
import { programs } from '@/data/programs';
import { getLocalizedField, getStatusColor, getLevelColor, getAreaGradient } from '@/lib/utils';
import { SectionWrapper } from '@/components/common/SectionWrapper';
import { SectionTitle } from '@/components/common/SectionTitle';
import { ScrollReveal } from '@/components/common/ScrollReveal';
import { Badge } from '@/components/ui/Badge';
import type { Locale } from '@/lib/i18n/routing';

type AreaFilter = 'all' | 'ai' | 'robotics' | 'quantum';
type LevelFilter = 'all' | 'foundational' | 'intermediate' | 'advanced' | 'expert';
type StatusFilter = 'all' | 'open' | 'coming_soon' | 'closed';

export function ProgramsPage() {
  const t = useTranslations('programs');
  const locale = useLocale() as Locale;
  const [area, setArea] = useState<AreaFilter>('all');
  const [level, setLevel] = useState<LevelFilter>('all');
  const [status, setStatus] = useState<StatusFilter>('all');

  const filtered = programs.filter((p) => {
    if (area !== 'all' && p.area !== area) return false;
    if (level !== 'all' && p.level !== level) return false;
    if (status !== 'all' && p.status !== status) return false;
    return true;
  });

  const areaFilters: { key: AreaFilter; label: string }[] = [
    { key: 'all', label: t('filter_all') },
    { key: 'ai', label: t('filter_ai') },
    { key: 'robotics', label: t('filter_robotics') },
    { key: 'quantum', label: t('filter_quantum') },
  ];

  return (
    <div className="pt-24">
      <SectionWrapper>
        <SectionTitle title={t('title')} subtitle={t('subtitle')} />

        {/* Filters */}
        <div className="mb-12 flex flex-wrap items-center justify-center gap-3">
          {areaFilters.map((f) => (
            <button
              key={f.key}
              onClick={() => setArea(f.key)}
              className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                area === f.key
                  ? 'bg-white/10 text-white'
                  : 'text-[#64748b] hover:text-[#94a3b8] hover:bg-white/5'
              }`}
            >
              {f.label}
            </button>
          ))}

          <div className="h-6 w-px bg-white/10" />

          <select
            value={level}
            onChange={(e) => setLevel(e.target.value as LevelFilter)}
            className="rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm text-[#94a3b8] focus:outline-none"
          >
            <option value="all">{t('level')}: {t('filter_all')}</option>
            <option value="foundational">{t('foundational')}</option>
            <option value="intermediate">{t('intermediate')}</option>
            <option value="advanced">{t('advanced')}</option>
            <option value="expert">{t('expert')}</option>
          </select>

          <select
            value={status}
            onChange={(e) => setStatus(e.target.value as StatusFilter)}
            className="rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm text-[#94a3b8] focus:outline-none"
          >
            <option value="all">{t('status')}: {t('filter_all')}</option>
            <option value="open">{t('open')}</option>
            <option value="coming_soon">{t('coming_soon')}</option>
            <option value="closed">{t('closed')}</option>
          </select>
        </div>

        {/* Program Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((program, i) => {
            const title = getLocalizedField(program, 'title', locale);
            const duration = getLocalizedField(program, 'duration', locale);
            const modality = getLocalizedField(program, 'modality', locale);
            const isAIRoute = program.isAIRoute;
            const programSlug = isAIRoute
              ? (locale === 'es' ? 'ruta-ia' : 'ai-route')
              : program.slug;

            return (
              <ScrollReveal key={program.id} delay={i * 0.05}>
                <motion.div
                  whileHover={{ scale: 1.02, boxShadow: '0 0 30px rgba(59, 130, 246, 0.1)' }}
                  className={`group overflow-hidden rounded-xl border bg-[#1a1a1a] transition-colors hover:border-white/20 ${
                    isAIRoute ? 'border-amber-500/30' : 'border-[#2a2a2a]'
                  }`}
                >
                  {/* Image placeholder */}
                  <div className={`relative h-48 bg-gradient-to-br ${getAreaGradient(program.area)}`}>
                    <div className="absolute inset-0 bg-black/40" />
                    <div className="absolute bottom-4 left-4 flex gap-2">
                      <Badge className={getStatusColor(program.status)}>
                        {t(program.status)}
                      </Badge>
                      {isAIRoute && (
                        <Badge className="bg-amber-500/10 border-amber-500/20 text-amber-400">
                          {t('full_route')}
                        </Badge>
                      )}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <div className="mb-2 flex items-center gap-2">
                      <span
                        className="h-2 w-2 rounded-full"
                        style={{
                          backgroundColor:
                            program.area === 'ai'
                              ? '#3b82f6'
                              : program.area === 'robotics'
                              ? '#06b6d4'
                              : '#8b5cf6',
                        }}
                      />
                      <span className="text-xs uppercase tracking-wider text-[#64748b]">
                        {program.area === 'ai'
                          ? t('filter_ai')
                          : program.area === 'robotics'
                          ? t('filter_robotics')
                          : t('filter_quantum')}
                      </span>
                    </div>

                    <h3 className="font-[family-name:var(--font-space-grotesk)] text-lg font-bold">
                      {title}
                    </h3>

                    {isAIRoute && (
                      <p className="mt-1 text-sm text-amber-400">
                        {program.totalCourses} {t('courses')} · {program.totalHours}h · {t('intensive_year')}
                      </p>
                    )}

                    <div className="mt-4 flex flex-wrap gap-3 text-xs text-[#94a3b8]">
                      <span className="flex items-center gap-1">
                        <Clock size={12} /> {duration}
                      </span>
                      <span className="flex items-center gap-1">
                        <MapPin size={12} /> {modality}
                      </span>
                      {program.enrollmentDate && (
                        <span className="flex items-center gap-1">
                          <Calendar size={12} /> {program.enrollmentDate}
                        </span>
                      )}
                    </div>

                    <div className="mt-3">
                      <Badge className={getLevelColor(program.level)}>
                        {t(program.level)}
                      </Badge>
                    </div>

                    <Link
                      href={{ pathname: '/programas/[slug]' as const, params: { slug: programSlug } }}
                      className="mt-6 flex items-center gap-2 text-sm font-medium text-blue-400 transition-colors hover:text-blue-300"
                    >
                      {isAIRoute ? t('view_route') : t('view_details')}
                      <ArrowRight size={14} />
                    </Link>
                  </div>
                </motion.div>
              </ScrollReveal>
            );
          })}
        </div>

        {filtered.length === 0 && (
          <div className="py-20 text-center text-[#64748b]">
            <p>{locale === 'es' ? 'No se encontraron programas con los filtros seleccionados.' : 'No programs found with the selected filters.'}</p>
          </div>
        )}
      </SectionWrapper>
    </div>
  );
}
