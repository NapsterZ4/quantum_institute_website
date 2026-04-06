'use client';

import { useState } from 'react';
import { useTranslations, useLocale } from 'next-intl';
import { motion, AnimatePresence } from 'framer-motion';
import {
  CheckCircle,
  AlertTriangle,
  ChevronDown,
  Send,
  FileText,
  Users,
  Clock,
  CreditCard,
  Laptop,
  ClipboardCheck,
} from 'lucide-react';
import { programs } from '@/data/programs';
import { faqs } from '@/data/faqs';
import { getLocalizedField, getStatusColor } from '@/lib/utils';
import { SectionWrapper } from '@/components/common/SectionWrapper';
import { SectionTitle } from '@/components/common/SectionTitle';
import { ScrollReveal } from '@/components/common/ScrollReveal';
import { Badge } from '@/components/ui/Badge';
import type { Locale } from '@/lib/i18n/routing';

const stepIcons = [FileText, Send, Users, ClipboardCheck, CreditCard, Laptop];

export function AdmissionsPage() {
  const t = useTranslations();
  const locale = useLocale() as Locale;
  const [expandedFaq, setExpandedFaq] = useState<string | null>(null);
  const [showToast, setShowToast] = useState(false);

  const admissionsFaqs = faqs.filter((f) => f.category === 'admissions');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setShowToast(true);
    setTimeout(() => setShowToast(false), 4000);
  };

  return (
    <div className="pt-24">
      {/* ── Hero ───────────────────────────────────────────────── */}
      <SectionWrapper>
        <SectionTitle
          title={t('admissions.title')}
          subtitle={t('admissions.subtitle')}
        />
      </SectionWrapper>

      {/* ── Visual Stepper ─────────────────────────────────────── */}
      <SectionWrapper alternate>
        <SectionTitle
          title={t('admissions.steps_title')}
        />

        {/* Desktop: horizontal stepper */}
        <div className="hidden lg:block">
          <div className="relative flex items-start justify-between">
            {/* Connecting line */}
            <div className="absolute left-[8%] right-[8%] top-6 h-px bg-gradient-to-r from-blue-500/50 via-purple-500/50 to-cyan-500/50" />

            {Array.from({ length: 6 }).map((_, i) => {
              const Icon = stepIcons[i];
              return (
                <ScrollReveal key={i} delay={i * 0.1}>
                  <div className="relative flex w-40 flex-col items-center text-center">
                    {/* Numbered circle */}
                    <div className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full border-2 border-blue-500/50 bg-[#0a0a0a]">
                      <Icon size={20} className="text-blue-400" />
                    </div>
                    <span className="mt-1 text-xs font-semibold text-blue-400">
                      {i + 1}
                    </span>
                    <h4 className="mt-2 font-[family-name:var(--font-space-grotesk)] text-sm font-bold">
                      {t(`admissions.step_${i + 1}`)}
                    </h4>
                    <p className="mt-1 text-xs text-[#94a3b8]">
                      {t(`admissions.step_${i + 1}_desc`)}
                    </p>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>

        {/* Mobile: vertical stepper */}
        <div className="lg:hidden">
          <div className="relative pl-12">
            {/* Vertical line */}
            <div className="absolute left-5 top-0 h-full w-px bg-gradient-to-b from-blue-500/50 via-purple-500/50 to-cyan-500/50" />

            <div className="space-y-8">
              {Array.from({ length: 6 }).map((_, i) => {
                const Icon = stepIcons[i];
                return (
                  <ScrollReveal key={i} delay={i * 0.08}>
                    <div className="relative">
                      {/* Dot */}
                      <div className="absolute -left-[1.85rem] top-0 flex h-10 w-10 items-center justify-center rounded-full border-2 border-blue-500/50 bg-[#0a0a0a]">
                        <Icon size={16} className="text-blue-400" />
                      </div>
                      <span className="text-xs font-semibold text-blue-400">
                        {locale === 'es' ? `Paso ${i + 1}` : `Step ${i + 1}`}
                      </span>
                      <h4 className="font-[family-name:var(--font-space-grotesk)] text-base font-bold">
                        {t(`admissions.step_${i + 1}`)}
                      </h4>
                      <p className="mt-1 text-sm text-[#94a3b8]">
                        {t(`admissions.step_${i + 1}_desc`)}
                      </p>
                    </div>
                  </ScrollReveal>
                );
              })}
            </div>
          </div>
        </div>
      </SectionWrapper>

      {/* ── AI Route Diagnostic Note ───────────────────────────── */}
      <SectionWrapper>
        <ScrollReveal>
          <div className="mx-auto max-w-3xl rounded-xl border border-amber-500/30 bg-amber-500/5 p-6 md:p-8">
            <div className="mb-4 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-amber-500/10">
                <AlertTriangle size={20} className="text-amber-400" />
              </div>
              <h3 className="font-[family-name:var(--font-space-grotesk)] text-xl font-bold text-amber-400">
                {t('admissions.ai_route_note')}
              </h3>
            </div>
            <p className="mb-6 leading-relaxed text-[#b0b8c4]">
              {t('admissions.ai_route_desc')}
            </p>

            {/* Visual diagnostic flow */}
            <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center sm:gap-6">
              {/* Inputs */}
              <div className="flex gap-3">
                <div className="rounded-lg border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-[#94a3b8]">
                  {locale === 'es' ? 'Programacion' : 'Programming'}
                </div>
                <div className="flex items-center text-[#64748b]">+</div>
                <div className="rounded-lg border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-[#94a3b8]">
                  {locale === 'es' ? 'Matematicas' : 'Mathematics'}
                </div>
              </div>

              {/* Arrow */}
              <div className="text-2xl text-[#64748b] sm:rotate-0 rotate-90">
                &rarr;
              </div>

              {/* Outcomes */}
              <div className="flex flex-col gap-2">
                <div className="flex items-center gap-2 rounded-lg border border-green-500/30 bg-green-500/5 px-4 py-2">
                  <CheckCircle size={14} className="text-green-400" />
                  <span className="text-sm font-medium text-green-400">
                    {locale === 'es' ? 'Aprueba → Ingreso directo' : 'Pass → Direct entry'}
                  </span>
                </div>
                <div className="flex items-center gap-2 rounded-lg border border-amber-500/30 bg-amber-500/5 px-4 py-2">
                  <AlertTriangle size={14} className="text-amber-400" />
                  <span className="text-sm font-medium text-amber-400">
                    {locale === 'es'
                      ? 'No aprueba → Bloque preparatorio'
                      : 'Fail → Preparatory block'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </SectionWrapper>

      {/* ── Requirements ───────────────────────────────────────── */}
      <SectionWrapper alternate>
        <SectionTitle
          title={t('admissions.requirements_title')}
        />

        <div className="mx-auto max-w-2xl space-y-4">
          {Array.from({ length: 5 }).map((_, i) => (
            <ScrollReveal key={i} delay={i * 0.08}>
              <div className="flex items-start gap-4 rounded-xl border border-[#2a2a2a] bg-[#1a1a1a] p-5">
                <CheckCircle
                  size={20}
                  className="mt-0.5 flex-shrink-0 text-green-400"
                />
                <p className="text-[#b0b8c4]">
                  {t(`admissions.req_${i + 1}`)}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </SectionWrapper>

      {/* ── Admissions Calendar ────────────────────────────────── */}
      <SectionWrapper>
        <SectionTitle
          title={t('admissions.calendar_title')}
        />

        <div className="overflow-x-auto rounded-xl border border-[#2a2a2a] bg-[#1a1a1a]">
          <table className="w-full min-w-[640px]">
            <thead>
              <tr className="border-b border-[#2a2a2a]">
                <th className="px-6 py-4 text-left text-sm font-semibold text-[#94a3b8]">
                  {locale === 'es' ? 'Programa' : 'Program'}
                </th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-[#94a3b8]">
                  {locale === 'es' ? 'Estado' : 'Status'}
                </th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-[#94a3b8]">
                  {locale === 'es' ? 'Inscripcion' : 'Enrollment'}
                </th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-[#94a3b8]">
                  {locale === 'es' ? 'Inicio' : 'Start Date'}
                </th>
              </tr>
            </thead>
            <tbody>
              {programs.map((program) => {
                const title = getLocalizedField(program, 'title', locale);
                return (
                  <tr
                    key={program.id}
                    className="border-b border-[#2a2a2a] last:border-b-0 transition-colors hover:bg-white/[0.02]"
                  >
                    <td className="px-6 py-4 font-medium">{title}</td>
                    <td className="px-6 py-4">
                      <Badge className={getStatusColor(program.status)}>
                        {program.status === 'open'
                          ? locale === 'es'
                            ? 'Abierto'
                            : 'Open'
                          : program.status === 'coming_soon'
                          ? locale === 'es'
                            ? 'Proximamente'
                            : 'Coming Soon'
                          : locale === 'es'
                          ? 'Cerrado'
                          : 'Closed'}
                      </Badge>
                    </td>
                    <td className="px-6 py-4 text-sm text-[#94a3b8]">
                      {program.enrollmentDate || '—'}
                    </td>
                    <td className="px-6 py-4 text-sm text-[#94a3b8]">
                      {program.startDate || '—'}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </SectionWrapper>

      {/* ── Application Form (Visual Only) ─────────────────────── */}
      <SectionWrapper alternate>
        <SectionTitle
          title={t('admissions.form_title')}
        />

        <div className="mx-auto max-w-2xl">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Name */}
            <div>
              <label className="mb-2 block text-sm font-medium text-[#94a3b8]">
                {locale === 'es' ? 'Nombre completo' : 'Full name'}
              </label>
              <input
                type="text"
                className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-white placeholder-[#64748b] focus:border-blue-500/50 focus:outline-none focus:ring-1 focus:ring-blue-500/50"
                placeholder={locale === 'es' ? 'Tu nombre completo' : 'Your full name'}
              />
            </div>

            {/* Email */}
            <div>
              <label className="mb-2 block text-sm font-medium text-[#94a3b8]">
                {locale === 'es' ? 'Correo electronico' : 'Email'}
              </label>
              <input
                type="email"
                className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-white placeholder-[#64748b] focus:border-blue-500/50 focus:outline-none focus:ring-1 focus:ring-blue-500/50"
                placeholder="email@ejemplo.com"
              />
            </div>

            {/* Phone & Country row */}
            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm font-medium text-[#94a3b8]">
                  {locale === 'es' ? 'Telefono' : 'Phone'}
                </label>
                <input
                  type="tel"
                  className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-white placeholder-[#64748b] focus:border-blue-500/50 focus:outline-none focus:ring-1 focus:ring-blue-500/50"
                  placeholder="+52 55 1234 5678"
                />
              </div>
              <div>
                <label className="mb-2 block text-sm font-medium text-[#94a3b8]">
                  {locale === 'es' ? 'Pais' : 'Country'}
                </label>
                <select className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-[#94a3b8] focus:border-blue-500/50 focus:outline-none focus:ring-1 focus:ring-blue-500/50">
                  <option value="">{locale === 'es' ? 'Seleccionar pais' : 'Select country'}</option>
                  <option value="mx">Mexico</option>
                  <option value="co">Colombia</option>
                  <option value="ar">Argentina</option>
                  <option value="cl">Chile</option>
                  <option value="pe">Peru</option>
                  <option value="br">Brasil</option>
                  <option value="es">Espana</option>
                  <option value="us">Estados Unidos / USA</option>
                  <option value="other">{locale === 'es' ? 'Otro' : 'Other'}</option>
                </select>
              </div>
            </div>

            {/* Education */}
            <div>
              <label className="mb-2 block text-sm font-medium text-[#94a3b8]">
                {locale === 'es' ? 'Nivel educativo' : 'Education level'}
              </label>
              <select className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-[#94a3b8] focus:border-blue-500/50 focus:outline-none focus:ring-1 focus:ring-blue-500/50">
                <option value="">{locale === 'es' ? 'Seleccionar nivel' : 'Select level'}</option>
                <option value="bachelor">{locale === 'es' ? 'Licenciatura' : 'Bachelor\'s degree'}</option>
                <option value="master">{locale === 'es' ? 'Maestria' : 'Master\'s degree'}</option>
                <option value="phd">{locale === 'es' ? 'Doctorado' : 'PhD'}</option>
                <option value="other">{locale === 'es' ? 'Otro' : 'Other'}</option>
              </select>
            </div>

            {/* Experience */}
            <div>
              <label className="mb-2 block text-sm font-medium text-[#94a3b8]">
                {locale === 'es' ? 'Experiencia relevante' : 'Relevant experience'}
              </label>
              <textarea
                rows={3}
                className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-white placeholder-[#64748b] focus:border-blue-500/50 focus:outline-none focus:ring-1 focus:ring-blue-500/50 resize-none"
                placeholder={
                  locale === 'es'
                    ? 'Describe tu experiencia en programacion, investigacion o campos relacionados...'
                    : 'Describe your experience in programming, research, or related fields...'
                }
              />
            </div>

            {/* Motivation */}
            <div>
              <label className="mb-2 block text-sm font-medium text-[#94a3b8]">
                {locale === 'es' ? 'Motivacion' : 'Motivation'}
              </label>
              <textarea
                rows={4}
                className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-white placeholder-[#64748b] focus:border-blue-500/50 focus:outline-none focus:ring-1 focus:ring-blue-500/50 resize-none"
                placeholder={
                  locale === 'es'
                    ? 'Por que deseas unirte a Quantum Institute?'
                    : 'Why do you want to join Quantum Institute?'
                }
              />
            </div>

            {/* Program selector */}
            <div>
              <label className="mb-2 block text-sm font-medium text-[#94a3b8]">
                {locale === 'es' ? 'Programa de interes' : 'Program of interest'}
              </label>
              <select className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-[#94a3b8] focus:border-blue-500/50 focus:outline-none focus:ring-1 focus:ring-blue-500/50">
                <option value="">
                  {locale === 'es' ? 'Seleccionar programa' : 'Select program'}
                </option>
                {programs.map((program) => (
                  <option key={program.id} value={program.id}>
                    {getLocalizedField(program, 'title', locale)}
                  </option>
                ))}
              </select>
            </div>

            {/* Terms checkbox */}
            <div className="flex items-start gap-3">
              <input
                type="checkbox"
                id="terms"
                className="mt-1 h-4 w-4 rounded border-white/10 bg-white/5 text-blue-500 focus:ring-blue-500/50"
              />
              <label htmlFor="terms" className="text-sm text-[#94a3b8]">
                {locale === 'es'
                  ? 'Acepto los terminos y condiciones y la politica de privacidad de Quantum Institute.'
                  : 'I accept the terms and conditions and privacy policy of Quantum Institute.'}
              </label>
            </div>

            {/* Submit */}
            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-blue-500 to-purple-500 px-6 py-4 font-semibold text-white transition-all hover:from-blue-600 hover:to-purple-600 hover:shadow-lg hover:shadow-blue-500/20"
            >
              <Send size={18} />
              {locale === 'es' ? 'Enviar solicitud' : 'Submit application'}
            </button>
          </form>
        </div>

        {/* Toast notification */}
        <AnimatePresence>
          {showToast && (
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 50 }}
              className="fixed bottom-6 right-6 z-50 max-w-sm rounded-xl border border-amber-500/30 bg-[#1a1a1a] p-4 shadow-2xl"
            >
              <div className="flex items-center gap-3">
                <AlertTriangle size={20} className="flex-shrink-0 text-amber-400" />
                <p className="text-sm text-[#b0b8c4]">
                  {t('admissions.form_coming_soon')}
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </SectionWrapper>

      {/* ── FAQ Accordion ──────────────────────────────────────── */}
      <SectionWrapper>
        <SectionTitle
          title={t('admissions.faq_title')}
        />

        <div className="mx-auto max-w-3xl space-y-3">
          {admissionsFaqs.map((faq, i) => {
            const question = getLocalizedField(faq, 'question', locale);
            const answer = getLocalizedField(faq, 'answer', locale);
            const isExpanded = expandedFaq === faq.id;

            return (
              <ScrollReveal key={faq.id} delay={i * 0.05}>
                <div className="overflow-hidden rounded-xl border border-[#2a2a2a] bg-[#1a1a1a]">
                  <button
                    onClick={() =>
                      setExpandedFaq(isExpanded ? null : faq.id)
                    }
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition-colors hover:bg-white/[0.02]"
                  >
                    <span className="font-medium">{question}</span>
                    <motion.div
                      animate={{ rotate: isExpanded ? 180 : 0 }}
                      transition={{ duration: 0.2 }}
                      className="flex-shrink-0"
                    >
                      <ChevronDown size={18} className="text-[#64748b]" />
                    </motion.div>
                  </button>

                  <AnimatePresence initial={false}>
                    {isExpanded && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
                      >
                        <div className="border-t border-[#2a2a2a] px-6 py-5">
                          <p className="leading-relaxed text-[#b0b8c4]">{answer}</p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </SectionWrapper>
    </div>
  );
}
