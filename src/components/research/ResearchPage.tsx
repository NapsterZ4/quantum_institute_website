'use client';

import { useTranslations, useLocale } from 'next-intl';
import { motion } from 'framer-motion';
import { Brain, Cpu, Atom, ExternalLink, Upload, Send } from 'lucide-react';
import { researchLines, researchProjects } from '@/data/research';
import { professors } from '@/data/professors';
import { getLocalizedField, getAreaGradient } from '@/lib/utils';
import { SectionWrapper } from '@/components/common/SectionWrapper';
import { SectionTitle } from '@/components/common/SectionTitle';
import { ScrollReveal } from '@/components/common/ScrollReveal';
import { Badge } from '@/components/ui/Badge';
import type { Locale } from '@/lib/i18n/routing';
import type { ResearchArea } from '@/data/research';

const areaIcons: Record<string, React.ReactNode> = {
  Brain: <Brain size={28} />,
  Bot: <Cpu size={28} />,
  Atom: <Atom size={28} />,
};

const areaAccentColors: Record<ResearchArea, string> = {
  ai: 'border-blue-500/40 hover:border-blue-500/60',
  robotics: 'border-cyan-500/40 hover:border-cyan-500/60',
  quantum: 'border-purple-500/40 hover:border-purple-500/60',
};

const areaAccentBg: Record<ResearchArea, string> = {
  ai: 'bg-blue-500/10 text-blue-400',
  robotics: 'bg-cyan-500/10 text-cyan-400',
  quantum: 'bg-purple-500/10 text-purple-400',
};

const areaTagColors: Record<ResearchArea, string> = {
  ai: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
  robotics: 'bg-cyan-500/10 text-cyan-400 border-cyan-500/20',
  quantum: 'bg-purple-500/10 text-purple-400 border-purple-500/20',
};

export function ResearchPage() {
  const t = useTranslations('research');
  const locale = useLocale() as Locale;

  const allPublications = researchProjects.flatMap((project) =>
    project.publications.map((pub) => ({
      ...pub,
      area: project.area,
    }))
  );

  return (
    <div className="pt-24">
      {/* Hero */}
      <SectionWrapper>
        <SectionTitle title={t('title')} subtitle={t('subtitle')} />
      </SectionWrapper>

      {/* Philosophy */}
      <SectionWrapper alternate>
        <ScrollReveal>
          <div className="mx-auto max-w-4xl text-center">
            <h3 className="font-[family-name:var(--font-space-grotesk)] text-2xl font-bold md:text-3xl">
              {t('philosophy_title')}
            </h3>
            <p className="mt-6 text-lg leading-relaxed text-[#94a3b8]">
              {t('philosophy_text')}
            </p>
          </div>
        </ScrollReveal>
      </SectionWrapper>

      {/* Research Lines */}
      <SectionWrapper>
        <SectionTitle title={t('lines_title')} />
        <div className="grid gap-8 md:grid-cols-3">
          {researchLines.map((line, i) => (
            <ScrollReveal key={line.id} delay={i * 0.1}>
              <motion.div
                whileHover={{ scale: 1.02 }}
                className={`rounded-xl border bg-[#1a1a1a] p-8 transition-colors ${areaAccentColors[line.area]}`}
              >
                <div className={`mb-6 inline-flex rounded-lg p-3 ${areaAccentBg[line.area]}`}>
                  {areaIcons[line.icon]}
                </div>
                <h4 className="font-[family-name:var(--font-space-grotesk)] text-xl font-bold">
                  {getLocalizedField(line, 'title', locale)}
                </h4>
                <p className="mt-4 text-sm leading-relaxed text-[#94a3b8]">
                  {getLocalizedField(line, 'description', locale)}
                </p>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>
      </SectionWrapper>

      {/* Projects Grid */}
      <SectionWrapper alternate>
        <SectionTitle title={t('projects_title')} />
        <div className="grid gap-8 md:grid-cols-2">
          {researchProjects.map((project, i) => {
            const leadResearcher = professors.find(
              (p) => p.id === project.leadResearcherId
            );
            return (
              <ScrollReveal key={project.id} delay={i * 0.08}>
                <motion.div
                  whileHover={{ scale: 1.01 }}
                  className="overflow-hidden rounded-xl border border-[#2a2a2a] bg-[#1a1a1a] transition-colors hover:border-white/20"
                >
                  {/* Image placeholder */}
                  <div
                    className={`relative h-48 bg-gradient-to-br ${getAreaGradient(project.area)}`}
                  >
                    <div className="absolute inset-0 bg-black/40" />
                    <div className="absolute bottom-4 left-4 flex gap-2">
                      <Badge className={areaTagColors[project.area]}>
                        {project.area === 'ai'
                          ? 'AI'
                          : project.area === 'robotics'
                          ? locale === 'es' ? 'Robótica' : 'Robotics'
                          : 'Quantum'}
                      </Badge>
                      <Badge
                        className={
                          project.status === 'active'
                            ? 'bg-green-500/10 text-green-400 border-green-500/20'
                            : 'bg-gray-500/10 text-gray-400 border-gray-500/20'
                        }
                      >
                        {project.status === 'active'
                          ? locale === 'es' ? 'Activo' : 'Active'
                          : locale === 'es' ? 'Completado' : 'Completed'}
                      </Badge>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <h4 className="font-[family-name:var(--font-space-grotesk)] text-lg font-bold">
                      {getLocalizedField(project, 'title', locale)}
                    </h4>
                    <p className="mt-3 line-clamp-3 text-sm text-[#94a3b8]">
                      {getLocalizedField(project, 'abstract', locale)}
                    </p>

                    {leadResearcher && (
                      <div className="mt-4 flex items-center gap-3">
                        <div className="h-8 w-8 rounded-full bg-gradient-to-br from-white/10 to-white/5" />
                        <div>
                          <p className="text-sm font-medium">{leadResearcher.name}</p>
                          <p className="text-xs text-[#64748b]">
                            {getLocalizedField(leadResearcher, 'role', locale)}
                          </p>
                        </div>
                      </div>
                    )}

                    <div className="mt-4 flex items-center gap-2 text-xs text-[#64748b]">
                      <span>{project.year}</span>
                      <span>·</span>
                      <span>
                        {project.publications.length}{' '}
                        {project.publications.length === 1
                          ? locale === 'es' ? 'publicación' : 'publication'
                          : locale === 'es' ? 'publicaciones' : 'publications'}
                      </span>
                    </div>
                  </div>
                </motion.div>
              </ScrollReveal>
            );
          })}
        </div>
      </SectionWrapper>

      {/* Publications */}
      <SectionWrapper>
        <SectionTitle title={t('publications_title')} />
        <div className="mx-auto max-w-4xl space-y-6">
          {allPublications.map((pub, i) => (
            <ScrollReveal key={`${pub.title}-${i}`} delay={i * 0.05}>
              <div className="rounded-lg border border-[#2a2a2a] bg-[#1a1a1a] p-6 transition-colors hover:border-white/20">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <h5 className="font-medium leading-snug">{pub.title}</h5>
                    <p className="mt-2 text-sm text-[#94a3b8]">{pub.authors}</p>
                    <p className="mt-1 text-sm italic text-[#64748b]">
                      {pub.journal}, {pub.year}
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <Badge className={areaTagColors[pub.area]}>
                      {pub.area.toUpperCase()}
                    </Badge>
                    {pub.url && (
                      <a
                        href={pub.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#64748b] transition-colors hover:text-white"
                      >
                        <ExternalLink size={16} />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </SectionWrapper>

      {/* Open Calls */}
      <SectionWrapper alternate>
        <SectionTitle title={t('open_calls_title')} />
        <ScrollReveal>
          <div className="mx-auto max-w-2xl rounded-xl border border-[#2a2a2a] bg-[#1a1a1a] p-8 md:p-12">
            <h4 className="font-[family-name:var(--font-space-grotesk)] text-xl font-bold">
              {t('collaboration_form_title')}
            </h4>
            <p className="mt-2 text-sm text-[#94a3b8]">
              {t('open_calls_text')}
            </p>

            <div className="mt-8 space-y-5">
              <div>
                <label className="mb-2 block text-sm font-medium text-[#94a3b8]">
                  {t('form_name')}
                </label>
                <input
                  type="text"
                  className="w-full rounded-lg border border-[#2a2a2a] bg-[#0a0a0a] px-4 py-3 text-sm text-white placeholder-[#64748b] focus:border-blue-500/50 focus:outline-none focus:ring-1 focus:ring-blue-500/50"
                  placeholder={t('form_name_placeholder')}
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-[#94a3b8]">
                  {t('form_email')}
                </label>
                <input
                  type="email"
                  className="w-full rounded-lg border border-[#2a2a2a] bg-[#0a0a0a] px-4 py-3 text-sm text-white placeholder-[#64748b] focus:border-blue-500/50 focus:outline-none focus:ring-1 focus:ring-blue-500/50"
                  placeholder={t('form_email_placeholder')}
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-[#94a3b8]">
                  {t('form_interest')}
                </label>
                <textarea
                  rows={4}
                  className="w-full resize-none rounded-lg border border-[#2a2a2a] bg-[#0a0a0a] px-4 py-3 text-sm text-white placeholder-[#64748b] focus:border-blue-500/50 focus:outline-none focus:ring-1 focus:ring-blue-500/50"
                  placeholder={t('form_interest_placeholder')}
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-[#94a3b8]">
                  {t('form_cv')}
                </label>
                <div className="flex items-center gap-3 rounded-lg border border-dashed border-[#2a2a2a] bg-[#0a0a0a] px-4 py-6">
                  <Upload size={20} className="text-[#64748b]" />
                  <span className="text-sm text-[#64748b]">{t('form_cv_placeholder')}</span>
                </div>
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-blue-500 to-cyan-500 px-6 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-90"
              >
                <Send size={16} />
                {t('form_submit')}
              </motion.button>
            </div>
          </div>
        </ScrollReveal>
      </SectionWrapper>
    </div>
  );
}
