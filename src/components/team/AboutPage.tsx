'use client';

import { useState } from 'react';
import { useTranslations, useLocale } from 'next-intl';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Linkedin,
  Twitter,
  Mail,
  GraduationCap,
  FlaskConical,
  IdCard,
  Globe,
  X,
  Award,
  Lightbulb,
  Target,
  Shield,
  Users,
  ExternalLink,
} from 'lucide-react';
import { founders } from '@/data/founders';
import { professors, type Professor } from '@/data/professors';
import { partners } from '@/data/partners';
import { getLocalizedField, getAreaColor } from '@/lib/utils';
import { SectionWrapper } from '@/components/common/SectionWrapper';
import { SectionTitle } from '@/components/common/SectionTitle';
import { ScrollReveal } from '@/components/common/ScrollReveal';
import { Badge } from '@/components/ui/Badge';
import type { Locale } from '@/lib/i18n/routing';

function getFounderLinkIcon(platform: string) {
  switch (platform) {
    case 'linkedin':
      return <Linkedin size={18} />;
    case 'twitter':
      return <Twitter size={18} />;
    case 'email':
      return <Mail size={18} />;
    case 'google-scholar':
      return <GraduationCap size={18} />;
    case 'researchgate':
      return <FlaskConical size={18} />;
    case 'orcid':
      return <IdCard size={18} />;
    default:
      return <ExternalLink size={18} />;
  }
}

function getProfessorLinkIcon(key: string) {
  switch (key) {
    case 'linkedin':
      return <Linkedin size={16} />;
    case 'googleScholar':
      return <GraduationCap size={16} />;
    case 'researchGate':
      return <FlaskConical size={16} />;
    case 'orcid':
      return <IdCard size={16} />;
    case 'website':
      return <Globe size={16} />;
    default:
      return <ExternalLink size={16} />;
  }
}

const timelineEvents = [
  {
    year: '2019',
    title_es: 'Fundacion',
    title_en: 'Founded',
    description_es:
      'Quantum Institute es fundado con la vision de crear un centro de investigacion de elite en Latinoamerica.',
    description_en:
      'Quantum Institute is founded with the vision of creating an elite research center in Latin America.',
  },
  {
    year: '2020',
    title_es: 'Primera Cohorte',
    title_en: 'First Cohort',
    description_es:
      'Se gradua la primera cohorte de 25 estudiantes en el programa de Inteligencia Artificial.',
    description_en:
      'The first cohort of 25 students graduates from the Artificial Intelligence program.',
  },
  {
    year: '2021',
    title_es: 'Ruta de IA Lanzada',
    title_en: 'AI Route Launched',
    description_es:
      'Se lanza la Ruta Curricular de IA, nuestro programa insignia con un plan de estudios integral de 16 cursos.',
    description_en:
      'The AI Curriculum Route is launched, our flagship program with a comprehensive 16-course curriculum.',
  },
  {
    year: '2022',
    title_es: '100 Graduados',
    title_en: '100 Graduates',
    description_es:
      'Alcanzamos la marca de 100 graduados, con egresados trabajando en empresas como Google, DeepMind y Tesla.',
    description_en:
      'We reach the 100-graduate milestone, with alumni working at companies such as Google, DeepMind, and Tesla.',
  },
  {
    year: '2023',
    title_es: 'Expansion Internacional',
    title_en: 'International Expansion',
    description_es:
      'Se establecen alianzas con MIT, Stanford y el CERN para intercambio academico e investigacion conjunta.',
    description_en:
      'Partnerships are established with MIT, Stanford, and CERN for academic exchange and joint research.',
  },
  {
    year: '2024',
    title_es: 'Alianzas de Investigacion',
    title_en: 'Research Partnerships',
    description_es:
      'Se formalizan colaboraciones con IBM Research, Google AI y Microsoft Research para proyectos de frontera.',
    description_en:
      'Collaborations are formalized with IBM Research, Google AI, and Microsoft Research for frontier projects.',
  },
  {
    year: '2025',
    title_es: '500+ Alumni',
    title_en: '500+ Alumni',
    description_es:
      'La comunidad de alumni supera los 500 profesionales distribuidos en mas de 20 paises alrededor del mundo.',
    description_en:
      'The alumni community surpasses 500 professionals distributed across more than 20 countries worldwide.',
  },
];

const valuesConfig = [
  { icon: Award, key: 'value_excellence' },
  { icon: Lightbulb, key: 'value_innovation' },
  { icon: Target, key: 'value_impact' },
  { icon: Shield, key: 'value_integrity' },
  { icon: Globe, key: 'value_diversity' },
  { icon: Users, key: 'value_collaboration' },
];

export function AboutPage() {
  const t = useTranslations();
  const locale = useLocale() as Locale;
  const [selectedProfessor, setSelectedProfessor] = useState<Professor | null>(null);

  return (
    <div className="pt-24">
      {/* ── Hero ───────────────────────────────────────────────── */}
      <SectionWrapper>
        <SectionTitle title={t('about.title')} subtitle={t('about.subtitle')} />
      </SectionWrapper>

      {/* ── Founders ───────────────────────────────────────────── */}
      <SectionWrapper>
        <SectionTitle
          title={t('about.founders_title')}
          subtitle={t('about.founders_subtitle')}
        />

        <div className="space-y-24">
          {founders.map((founder, index) => {
            const isReversed = index % 2 !== 0;
            const bio = getLocalizedField(founder, 'bio', locale);
            const title = getLocalizedField(founder, 'title', locale);
            const role = getLocalizedField(founder, 'role', locale);
            const hasPhDBadge = founder.badges.some((b) => b.type === 'phd');

            return (
              <ScrollReveal
                key={founder.id}
                direction={isReversed ? 'right' : 'left'}
              >
                <div
                  className={`flex flex-col gap-10 lg:flex-row lg:items-start ${
                    isReversed ? 'lg:flex-row-reverse' : ''
                  }`}
                >
                  {/* Photo placeholder */}
                  <div className="flex-shrink-0">
                    <div className="mx-auto h-80 w-80 rounded-2xl bg-gradient-to-br from-blue-500/20 via-purple-500/20 to-cyan-500/20 border border-white/10" />
                  </div>

                  {/* Text content */}
                  <div className="flex-1 space-y-4">
                    <div className="flex flex-wrap items-center gap-3">
                      <h3 className="font-[family-name:var(--font-space-grotesk)] text-3xl font-bold">
                        {founder.name}
                      </h3>
                      {hasPhDBadge && (
                        <span className="rounded-full bg-blue-500/10 border border-blue-500/30 px-3 py-1 text-sm font-semibold text-blue-400">
                          PhD
                        </span>
                      )}
                    </div>

                    <p className="text-lg text-blue-400">{title}</p>
                    <p className="text-[#94a3b8]">{role}</p>

                    {hasPhDBadge && (
                      <p className="text-sm italic text-[#94a3b8]">
                        {founder.badges.find((b) => b.type === 'phd')?.label}
                      </p>
                    )}

                    <div className="space-y-3 pt-2">
                      {bio.split('\n\n').map((paragraph, pIdx) => (
                        <p key={pIdx} className="leading-relaxed text-[#b0b8c4]">
                          {paragraph}
                        </p>
                      ))}
                    </div>

                    {/* Social links */}
                    <div className="flex gap-3 pt-4">
                      {founder.links.map((link) => (
                        <a
                          key={link.platform}
                          href={link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={link.label}
                          className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-[#94a3b8] transition-colors hover:border-blue-500/30 hover:bg-blue-500/10 hover:text-blue-400"
                        >
                          {getFounderLinkIcon(link.platform)}
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </SectionWrapper>

      {/* ── Faculty ────────────────────────────────────────────── */}
      <SectionWrapper alternate>
        <SectionTitle
          title={t('about.faculty_title')}
          subtitle={t('about.faculty_subtitle')}
        />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {professors.map((prof, i) => {
            const role = getLocalizedField(prof, 'role', locale);
            const bio = getLocalizedField(prof, 'bio', locale);
            const specialization = getLocalizedField(prof, 'specialization', locale);
            const areaColor = getAreaColor(prof.area);
            const areaLabel =
              prof.area === 'ai'
                ? 'AI'
                : prof.area === 'robotics'
                ? 'Robotics'
                : 'Quantum';

            return (
              <ScrollReveal key={prof.id} delay={i * 0.05}>
                <motion.div
                  whileHover={{
                    scale: 1.02,
                    boxShadow: '0 0 30px rgba(59, 130, 246, 0.08)',
                  }}
                  onClick={() => setSelectedProfessor(prof)}
                  className="group cursor-pointer overflow-hidden rounded-xl border border-[#2a2a2a] bg-[#1a1a1a] p-6 transition-colors hover:border-white/20"
                >
                  {/* Photo placeholder */}
                  <div className="mx-auto mb-4 h-24 w-24 rounded-full bg-gradient-to-br from-blue-500/20 via-purple-500/20 to-cyan-500/20 border border-white/10" />

                  {/* Name + degree */}
                  <div className="mb-2 text-center">
                    <h4 className="font-[family-name:var(--font-space-grotesk)] text-base font-bold">
                      {prof.name}
                    </h4>
                    {prof.degree === 'PhD' && (
                      <span className="ml-1 inline-block rounded-full bg-blue-500/10 border border-blue-500/30 px-2 py-0.5 text-xs font-semibold text-blue-400">
                        PhD
                      </span>
                    )}
                  </div>

                  {/* Role */}
                  <p className="mb-2 text-center text-sm text-[#94a3b8]">{role}</p>

                  {/* Area tag */}
                  <div className="mb-3 flex justify-center">
                    <span
                      className="rounded-full px-3 py-1 text-xs font-medium"
                      style={{
                        color: areaColor,
                        backgroundColor: `${areaColor}15`,
                        border: `1px solid ${areaColor}30`,
                      }}
                    >
                      {areaLabel}
                    </span>
                  </div>

                  {/* University */}
                  <p className="mb-3 text-center text-xs text-[#64748b]">
                    {prof.university}
                  </p>

                  {/* Credential badges */}
                  <div className="mb-3 flex flex-wrap justify-center gap-1">
                    {prof.badges.slice(0, 3).map((badge, bIdx) => (
                      <Badge key={bIdx} className="text-[10px] px-2 py-0.5">
                        {badge}
                      </Badge>
                    ))}
                  </div>

                  {/* Short bio */}
                  <p className="line-clamp-3 text-xs leading-relaxed text-[#b0b8c4]">
                    {bio}
                  </p>

                  {/* Social links */}
                  <div className="mt-4 flex justify-center gap-2">
                    {Object.entries(prof.links).map(([key, url]) =>
                      url ? (
                        <a
                          key={key}
                          href={url}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="flex h-7 w-7 items-center justify-center rounded-md border border-white/10 bg-white/5 text-[#64748b] transition-colors hover:border-blue-500/30 hover:text-blue-400"
                        >
                          {getProfessorLinkIcon(key)}
                        </a>
                      ) : null
                    )}
                  </div>
                </motion.div>
              </ScrollReveal>
            );
          })}
        </div>

        {/* ── Professor Modal ──────────────────────────────────── */}
        <AnimatePresence>
          {selectedProfessor && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4"
              onClick={() => setSelectedProfessor(null)}
            >
              {/* Overlay */}
              <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" />

              {/* Modal card */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                transition={{ duration: 0.3 }}
                onClick={(e) => e.stopPropagation()}
                className="relative z-10 max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#2a2a2a] bg-[#111] p-8"
              >
                {/* Close button */}
                <button
                  onClick={() => setSelectedProfessor(null)}
                  className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-[#94a3b8] hover:text-white transition-colors"
                >
                  <X size={16} />
                </button>

                {/* Photo */}
                <div className="mx-auto mb-6 h-28 w-28 rounded-full bg-gradient-to-br from-blue-500/20 via-purple-500/20 to-cyan-500/20 border border-white/10" />

                {/* Name + degree */}
                <div className="mb-1 text-center">
                  <h3 className="font-[family-name:var(--font-space-grotesk)] text-2xl font-bold">
                    {selectedProfessor.name}
                  </h3>
                  {selectedProfessor.degree === 'PhD' && (
                    <span className="ml-2 inline-block rounded-full bg-blue-500/10 border border-blue-500/30 px-3 py-1 text-sm font-semibold text-blue-400">
                      PhD
                    </span>
                  )}
                </div>

                <p className="mb-1 text-center text-blue-400">
                  {getLocalizedField(selectedProfessor, 'role', locale)}
                </p>
                <p className="mb-4 text-center text-sm text-[#64748b]">
                  {selectedProfessor.university}
                </p>

                {/* Area tag */}
                <div className="mb-6 flex justify-center">
                  <span
                    className="rounded-full px-3 py-1 text-xs font-medium"
                    style={{
                      color: getAreaColor(selectedProfessor.area),
                      backgroundColor: `${getAreaColor(selectedProfessor.area)}15`,
                      border: `1px solid ${getAreaColor(selectedProfessor.area)}30`,
                    }}
                  >
                    {selectedProfessor.area === 'ai'
                      ? 'AI'
                      : selectedProfessor.area === 'robotics'
                      ? 'Robotics'
                      : 'Quantum'}
                  </span>
                </div>

                {/* Full bio */}
                <div className="mb-6">
                  <h4 className="mb-2 text-sm font-semibold uppercase tracking-wider text-[#64748b]">
                    {locale === 'es' ? 'Biografia' : 'Biography'}
                  </h4>
                  <p className="leading-relaxed text-[#b0b8c4]">
                    {getLocalizedField(selectedProfessor, 'bio', locale)}
                  </p>
                </div>

                {/* Specialization */}
                <div className="mb-6">
                  <h4 className="mb-2 text-sm font-semibold uppercase tracking-wider text-[#64748b]">
                    {locale === 'es' ? 'Especializacion' : 'Specialization'}
                  </h4>
                  <p className="text-[#b0b8c4]">
                    {getLocalizedField(selectedProfessor, 'specialization', locale)}
                  </p>
                </div>

                {/* Stats row */}
                <div className="mb-6 grid grid-cols-3 gap-4 rounded-xl border border-white/10 bg-white/5 p-4">
                  <div className="text-center">
                    <p className="font-[family-name:var(--font-space-grotesk)] text-2xl font-bold text-blue-400">
                      {selectedProfessor.publications}
                    </p>
                    <p className="text-xs text-[#64748b]">
                      {locale === 'es' ? 'Publicaciones' : 'Publications'}
                    </p>
                  </div>
                  <div className="text-center">
                    <p className="font-[family-name:var(--font-space-grotesk)] text-2xl font-bold text-purple-400">
                      {selectedProfessor.yearsResearch}+
                    </p>
                    <p className="text-xs text-[#64748b]">
                      {locale === 'es' ? 'Anos investigacion' : 'Years research'}
                    </p>
                  </div>
                  <div className="text-center">
                    <p className="font-[family-name:var(--font-space-grotesk)] text-2xl font-bold text-cyan-400">
                      {selectedProfessor.programs.length}
                    </p>
                    <p className="text-xs text-[#64748b]">
                      {locale === 'es' ? 'Programas' : 'Programs'}
                    </p>
                  </div>
                </div>

                {/* Badges */}
                <div className="mb-6">
                  <h4 className="mb-2 text-sm font-semibold uppercase tracking-wider text-[#64748b]">
                    {locale === 'es' ? 'Credenciales' : 'Credentials'}
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedProfessor.badges.map((badge, bIdx) => (
                      <Badge key={bIdx}>{badge}</Badge>
                    ))}
                  </div>
                </div>

                {/* Social links */}
                <div className="flex justify-center gap-3">
                  {Object.entries(selectedProfessor.links).map(([key, url]) =>
                    url ? (
                      <a
                        key={key}
                        href={url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-[#94a3b8] transition-colors hover:border-blue-500/30 hover:bg-blue-500/10 hover:text-blue-400"
                      >
                        {getProfessorLinkIcon(key)}
                      </a>
                    ) : null
                  )}
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </SectionWrapper>

      {/* ── Mission / Vision / Values ──────────────────────────── */}
      <SectionWrapper>
        <SectionTitle
          title={t('about.values_title')}
        />

        {/* Mission & Vision */}
        <div className="mb-16 grid gap-10 md:grid-cols-2">
          <ScrollReveal direction="left">
            <div className="relative rounded-xl border border-[#2a2a2a] bg-[#1a1a1a] p-8">
              <div className="absolute left-0 top-8 h-12 w-1 rounded-r-full bg-gradient-to-b from-blue-500 to-cyan-500" />
              <h3 className="mb-4 pl-4 font-[family-name:var(--font-space-grotesk)] text-2xl font-bold">
                {t('about.mission_title')}
              </h3>
              <p className="pl-4 leading-relaxed text-[#b0b8c4]">
                {t('about.mission_text')}
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal direction="right">
            <div className="relative rounded-xl border border-[#2a2a2a] bg-[#1a1a1a] p-8">
              <div className="absolute left-0 top-8 h-12 w-1 rounded-r-full bg-gradient-to-b from-purple-500 to-blue-500" />
              <h3 className="mb-4 pl-4 font-[family-name:var(--font-space-grotesk)] text-2xl font-bold">
                {t('about.vision_title')}
              </h3>
              <p className="pl-4 leading-relaxed text-[#b0b8c4]">
                {t('about.vision_text')}
              </p>
            </div>
          </ScrollReveal>
        </div>

        {/* Values */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {valuesConfig.map((value, i) => {
            const Icon = value.icon;
            return (
              <ScrollReveal key={value.key} delay={i * 0.08}>
                <div className="rounded-xl border border-[#2a2a2a] bg-[#1a1a1a] p-6 transition-colors hover:border-white/20">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-br from-blue-500/10 to-purple-500/10 border border-white/10">
                    <Icon size={22} className="text-blue-400" />
                  </div>
                  <h4 className="mb-2 font-[family-name:var(--font-space-grotesk)] text-lg font-bold">
                    {t(`about.${value.key}`)}
                  </h4>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </SectionWrapper>

      {/* ── Partners ───────────────────────────────────────────── */}
      <SectionWrapper alternate>
        <SectionTitle
          title={t('about.partners_title')}
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {partners.map((partner, i) => (
            <ScrollReveal key={partner.id} delay={i * 0.05}>
              <a
                href={partner.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center rounded-xl border border-[#2a2a2a] bg-[#1a1a1a] p-6 transition-colors hover:border-white/20"
              >
                <span className="text-lg font-medium text-[#64748b] transition-colors group-hover:text-white">
                  {partner.name}
                </span>
              </a>
            </ScrollReveal>
          ))}
        </div>
      </SectionWrapper>

      {/* ── Timeline ───────────────────────────────────────────── */}
      <SectionWrapper>
        <SectionTitle
          title={t('about.timeline_title')}
        />

        <div className="relative mx-auto max-w-3xl">
          {/* Vertical line */}
          <div className="absolute left-4 top-0 h-full w-px bg-gradient-to-b from-blue-500/50 via-purple-500/50 to-cyan-500/50 md:left-1/2 md:-translate-x-px" />

          <div className="space-y-12">
            {timelineEvents.map((event, i) => {
              const isLeft = i % 2 === 0;
              const eventTitle = getLocalizedField(event, 'title', locale);
              const eventDescription = getLocalizedField(event, 'description', locale);

              return (
                <ScrollReveal key={event.year} delay={i * 0.1}>
                  <div className="relative flex items-start gap-6 pl-12 md:pl-0">
                    {/* Dot */}
                    <div
                      className={`absolute left-2.5 top-1 z-10 h-3 w-3 rounded-full border-2 border-blue-400 bg-[#050505] md:left-1/2 md:-translate-x-1.5`}
                    />

                    {/* Content */}
                    <div
                      className={`w-full md:w-[calc(50%-2rem)] ${
                        isLeft
                          ? 'md:ml-0 md:mr-auto md:text-right md:pr-8'
                          : 'md:ml-auto md:mr-0 md:text-left md:pl-8'
                      }`}
                    >
                      <span className="font-[family-name:var(--font-space-grotesk)] text-3xl font-bold text-blue-400">
                        {event.year}
                      </span>
                      <h4 className="mt-1 font-[family-name:var(--font-space-grotesk)] text-lg font-bold">
                        {eventTitle}
                      </h4>
                      <p className="mt-1 text-sm leading-relaxed text-[#94a3b8]">
                        {eventDescription}
                      </p>
                    </div>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </SectionWrapper>
    </div>
  );
}
