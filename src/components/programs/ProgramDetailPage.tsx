'use client';

import { useTranslations, useLocale } from 'next-intl';
import { Link } from '@/lib/i18n/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import {
  Clock, MapPin, Calendar, GraduationCap, BookOpen, Target,
  Users, ChevronDown, ChevronUp, ArrowLeft, Phone
} from 'lucide-react';
import { getLocalizedField, getAreaGradient, getStatusColor, getLevelColor, getAreaColor } from '@/lib/utils';
import { professors } from '@/data/professors';
import { faqs } from '@/data/faqs';
import { SectionWrapper } from '@/components/common/SectionWrapper';
import { ScrollReveal } from '@/components/common/ScrollReveal';
import { Badge } from '@/components/ui/Badge';
import type { Program } from '@/data/programs';
import type { Locale } from '@/lib/i18n/routing';

export function ProgramDetailPage({ program }: { program: Program }) {
  const t = useTranslations('program_detail');
  const pt = useTranslations('programs');
  const locale = useLocale() as Locale;
  const [openFaq, setOpenFaq] = useState<string | null>(null);

  const title = getLocalizedField(program, 'title', locale);
  const description = getLocalizedField(program, 'description', locale);
  const duration = getLocalizedField(program, 'duration', locale);
  const modality = getLocalizedField(program, 'modality', locale);
  const methodology = getLocalizedField(program, 'methodology', locale);
  const idealStudent = getLocalizedField(program, 'idealStudent', locale);
  const prerequisites = locale === 'es' ? program.prerequisites_es : program.prerequisites_en;
  const outcomes = locale === 'es' ? program.outcomes_es : program.outcomes_en;
  const programProfs = professors.filter((p) => program.professorIds.includes(p.id));
  const programFaqs = faqs.filter((f) => f.category === 'programs');

  return (
    <div className="pt-24">
      {/* Hero */}
      <div className={`relative bg-gradient-to-br ${getAreaGradient(program.area)} py-20`}>
        <div className="absolute inset-0 bg-black/60" />
        <div className="relative z-10 mx-auto max-w-7xl px-6">
          <Link
            href="/programas"
            className="mb-6 inline-flex items-center gap-2 text-sm text-white/60 hover:text-white transition-colors"
          >
            <ArrowLeft size={16} />
            {locale === 'es' ? 'Volver a programas' : 'Back to programs'}
          </Link>
          <div className="flex items-center gap-3 mb-4">
            <span
              className="h-3 w-3 rounded-full"
              style={{ backgroundColor: getAreaColor(program.area) }}
            />
            <span className="text-sm uppercase tracking-wider text-white/60">
              {program.area === 'ai' ? pt('filter_ai') : program.area === 'robotics' ? pt('filter_robotics') : pt('filter_quantum')}
            </span>
          </div>
          <h1 className="font-[family-name:var(--font-space-grotesk)] text-4xl font-bold md:text-5xl">
            {title}
          </h1>
          <div className="mt-4 flex flex-wrap gap-3">
            <Badge className={getStatusColor(program.status)}>{pt(program.status)}</Badge>
            <Badge className={getLevelColor(program.level)}>{pt(program.level)}</Badge>
          </div>
        </div>
      </div>

      <SectionWrapper>
        <div className="grid gap-8 lg:grid-cols-3">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-12">
            {/* Description */}
            <ScrollReveal>
              <p className="text-lg leading-relaxed text-[#94a3b8]">{description}</p>
            </ScrollReveal>

            {/* Learning Path */}
            <ScrollReveal>
              <h2 className="mb-8 font-[family-name:var(--font-space-grotesk)] text-2xl font-bold">
                {t('learning_path')}
              </h2>
              <div className="relative space-y-6">
                <div className="absolute left-[18px] top-0 bottom-0 w-px bg-gradient-to-b from-blue-500 via-cyan-500 to-purple-500" />
                {program.modules.map((mod, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="relative ml-10"
                  >
                    <div
                      className="absolute -left-[27px] top-2 h-4 w-4 rounded-full border-2 border-blue-500 bg-[#050505]"
                    />
                    <div className="rounded-xl border border-[#2a2a2a] bg-[#1a1a1a] p-5">
                      <div className="flex items-center gap-2 text-xs text-[#64748b]">
                        <span>{t('module')} {i + 1}</span>
                        <span>·</span>
                        <span>{getLocalizedField(mod, 'duration', locale)}</span>
                      </div>
                      <h3 className="mt-1 font-[family-name:var(--font-space-grotesk)] font-bold">
                        {getLocalizedField(mod, 'title', locale)}
                      </h3>
                      <p className="mt-2 text-sm text-[#94a3b8]">
                        {getLocalizedField(mod, 'description', locale)}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </ScrollReveal>

            {/* Ideal Student */}
            <ScrollReveal>
              <h2 className="mb-4 font-[family-name:var(--font-space-grotesk)] text-2xl font-bold flex items-center gap-2">
                <Users size={24} className="text-blue-400" />
                {t('ideal_student')}
              </h2>
              <p className="text-[#94a3b8]">{idealStudent}</p>
            </ScrollReveal>

            {/* Prerequisites */}
            <ScrollReveal>
              <h2 className="mb-4 font-[family-name:var(--font-space-grotesk)] text-2xl font-bold flex items-center gap-2">
                <BookOpen size={24} className="text-cyan-400" />
                {t('prerequisites')}
              </h2>
              <ul className="space-y-2">
                {prerequisites.map((req, i) => (
                  <li key={i} className="flex items-start gap-2 text-[#94a3b8]">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-400" />
                    {req}
                  </li>
                ))}
              </ul>
            </ScrollReveal>

            {/* Methodology */}
            <ScrollReveal>
              <h2 className="mb-4 font-[family-name:var(--font-space-grotesk)] text-2xl font-bold">
                {t('methodology')}
              </h2>
              <p className="text-[#94a3b8]">{methodology}</p>
            </ScrollReveal>

            {/* Outcomes */}
            <ScrollReveal>
              <h2 className="mb-4 font-[family-name:var(--font-space-grotesk)] text-2xl font-bold flex items-center gap-2">
                <Target size={24} className="text-purple-400" />
                {t('outcomes')}
              </h2>
              <ul className="space-y-2">
                {outcomes.map((out, i) => (
                  <li key={i} className="flex items-start gap-2 text-[#94a3b8]">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-purple-400" />
                    {out}
                  </li>
                ))}
              </ul>
            </ScrollReveal>

            {/* Professors */}
            {programProfs.length > 0 && (
              <ScrollReveal>
                <h2 className="mb-6 font-[family-name:var(--font-space-grotesk)] text-2xl font-bold flex items-center gap-2">
                  <GraduationCap size={24} className="text-blue-400" />
                  {t('professors')}
                </h2>
                <div className="grid gap-4 sm:grid-cols-2">
                  {programProfs.map((prof) => (
                    <div
                      key={prof.id}
                      className="flex items-center gap-4 rounded-xl border border-[#2a2a2a] bg-[#1a1a1a] p-4"
                    >
                      <div
                        className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-gradient-to-br ${getAreaGradient(prof.area)}`}
                      >
                        <span className="text-sm font-bold text-white/60">
                          {prof.name.split(' ').map((n) => n[0]).join('').slice(0, 2)}
                        </span>
                      </div>
                      <div>
                        <p className="font-bold">{prof.name}</p>
                        <p className="text-xs text-blue-400">{prof.degree}</p>
                        <p className="text-xs text-[#64748b]">{prof.university}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </ScrollReveal>
            )}

            {/* FAQ */}
            <ScrollReveal>
              <h2 className="mb-6 font-[family-name:var(--font-space-grotesk)] text-2xl font-bold">
                {t('faq')}
              </h2>
              <div className="space-y-3">
                {programFaqs.slice(0, 5).map((faq) => (
                  <div
                    key={faq.id}
                    className="rounded-xl border border-[#2a2a2a] bg-[#1a1a1a] overflow-hidden"
                  >
                    <button
                      onClick={() => setOpenFaq(openFaq === faq.id ? null : faq.id)}
                      className="flex w-full items-center justify-between p-5 text-left"
                    >
                      <span className="font-medium">{getLocalizedField(faq, 'question', locale)}</span>
                      {openFaq === faq.id ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                    </button>
                    <AnimatePresence>
                      {openFaq === faq.id && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.2 }}
                        >
                          <div className="border-t border-[#2a2a2a] px-5 pb-5 pt-3 text-sm text-[#94a3b8]">
                            {getLocalizedField(faq, 'answer', locale)}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ))}
              </div>
            </ScrollReveal>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-28 rounded-xl border border-[#2a2a2a] bg-[#1a1a1a] p-6 space-y-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-[#64748b]">{t('price')}</span>
                  <span className="font-[family-name:var(--font-space-grotesk)] text-xl font-bold">{program.price}</span>
                </div>
                <div className="h-px bg-white/5" />
                <div className="space-y-3 text-sm">
                  <div className="flex items-center gap-2 text-[#94a3b8]">
                    <Clock size={14} className="text-[#64748b]" />
                    <span>{t('duration')}: {duration}</span>
                  </div>
                  <div className="flex items-center gap-2 text-[#94a3b8]">
                    <MapPin size={14} className="text-[#64748b]" />
                    <span>{t('modality')}: {modality}</span>
                  </div>
                  <div className="flex items-center gap-2 text-[#94a3b8]">
                    <GraduationCap size={14} className="text-[#64748b]" />
                    <span>{t('level')}: {pt(program.level)}</span>
                  </div>
                  {program.startDate && (
                    <div className="flex items-center gap-2 text-[#94a3b8]">
                      <Calendar size={14} className="text-[#64748b]" />
                      <span>{t('start_date')}: {program.startDate}</span>
                    </div>
                  )}
                </div>
              </div>

              <Badge className={`w-full justify-center ${getStatusColor(program.status)}`}>
                {pt(program.status)}
              </Badge>

              <Link
                href="/admisiones"
                className="block w-full rounded-xl bg-gradient-to-r from-blue-500 to-purple-500 py-3 text-center font-medium text-white transition-opacity hover:opacity-90"
              >
                {t('apply_now')}
              </Link>

              <button className="flex w-full items-center justify-center gap-2 rounded-xl border border-white/10 py-3 text-sm text-[#94a3b8] transition-colors hover:text-white hover:border-white/20">
                <Phone size={14} />
                {t('book_call')}
              </button>
            </div>
          </div>
        </div>
      </SectionWrapper>
    </div>
  );
}
