'use client';

import { useTranslations, useLocale } from 'next-intl';
import { motion } from 'framer-motion';
import {
  Mail,
  Send,
  Linkedin,
  Twitter,
  Github,
  Youtube,
  Calendar,
  MapPin,
  Clock,
} from 'lucide-react';
import { SectionWrapper } from '@/components/common/SectionWrapper';
import { SectionTitle } from '@/components/common/SectionTitle';
import { ScrollReveal } from '@/components/common/ScrollReveal';
import type { Locale } from '@/lib/i18n/routing';

export function ContactPage() {
  const t = useTranslations('contact');
  const locale = useLocale() as Locale;

  return (
    <div className="pt-24">
      {/* Hero */}
      <SectionWrapper>
        <SectionTitle title={t('title')} subtitle={t('subtitle')} />
      </SectionWrapper>

      {/* Form + Sidebar */}
      <SectionWrapper alternate>
        <div className="grid gap-12 lg:grid-cols-3">
          {/* Form - 2/3 */}
          <div className="lg:col-span-2">
            <ScrollReveal>
              <div className="rounded-xl border border-[#2a2a2a] bg-[#1a1a1a] p-8 md:p-10">
                <h3 className="font-[family-name:var(--font-space-grotesk)] text-xl font-bold">
                  {t('title')}
                </h3>
                <p className="mt-2 text-sm text-[#94a3b8]">{t('subtitle')}</p>

                <div className="mt-8 space-y-6">
                  {/* Name */}
                  <div>
                    <label className="mb-2 block text-sm font-medium text-[#94a3b8]">
                      {t('form_name')}
                    </label>
                    <input
                      type="text"
                      className="w-full rounded-lg border border-[#2a2a2a] bg-[#0a0a0a] px-4 py-3 text-sm text-white placeholder-[#64748b] focus:border-blue-500/50 focus:outline-none focus:ring-1 focus:ring-blue-500/50"
                      placeholder={t('form_name')}
                    />
                  </div>

                  {/* Email */}
                  <div>
                    <label className="mb-2 block text-sm font-medium text-[#94a3b8]">
                      {t('form_email')}
                    </label>
                    <input
                      type="email"
                      className="w-full rounded-lg border border-[#2a2a2a] bg-[#0a0a0a] px-4 py-3 text-sm text-white placeholder-[#64748b] focus:border-blue-500/50 focus:outline-none focus:ring-1 focus:ring-blue-500/50"
                      placeholder={t('form_email')}
                    />
                  </div>

                  {/* Subject */}
                  <div>
                    <label className="mb-2 block text-sm font-medium text-[#94a3b8]">
                      {t('form_subject')}
                    </label>
                    <select className="w-full rounded-lg border border-[#2a2a2a] bg-[#0a0a0a] px-4 py-3 text-sm text-[#94a3b8] focus:border-blue-500/50 focus:outline-none focus:ring-1 focus:ring-blue-500/50">
                      <option value="">{t('form_subject')}</option>
                      <option value="general">{t('subject_general')}</option>
                      <option value="programs">{t('subject_programs')}</option>
                      <option value="admissions">{t('subject_admissions')}</option>
                      <option value="research">{t('subject_research')}</option>
                      <option value="other">{t('subject_other')}</option>
                    </select>
                  </div>

                  {/* Message */}
                  <div>
                    <label className="mb-2 block text-sm font-medium text-[#94a3b8]">
                      {t('form_message')}
                    </label>
                    <textarea
                      rows={5}
                      className="w-full resize-none rounded-lg border border-[#2a2a2a] bg-[#0a0a0a] px-4 py-3 text-sm text-white placeholder-[#64748b] focus:border-blue-500/50 focus:outline-none focus:ring-1 focus:ring-blue-500/50"
                      placeholder={t('form_message')}
                    />
                  </div>

                  {/* Submit */}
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
          </div>

          {/* Sidebar - 1/3 */}
          <div className="space-y-6">
            {/* Email card */}
            <ScrollReveal delay={0.1}>
              <div className="rounded-xl border border-[#2a2a2a] bg-[#1a1a1a] p-6">
                <div className="flex items-center gap-3">
                  <div className="rounded-lg bg-blue-500/10 p-3 text-blue-400">
                    <Mail size={20} />
                  </div>
                  <div>
                    <p className="text-sm font-medium">{t('email_title')}</p>
                    <p className="text-sm text-[#94a3b8]">info@quantuminstitute.org</p>
                  </div>
                </div>
              </div>
            </ScrollReveal>

            {/* Social links */}
            <ScrollReveal delay={0.15}>
              <div className="rounded-xl border border-[#2a2a2a] bg-[#1a1a1a] p-6">
                <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-[#64748b]">
                  {t('social_title')}
                </h4>
                <div className="flex gap-3">
                  {[
                    { icon: <Linkedin size={18} />, label: 'LinkedIn' },
                    { icon: <Twitter size={18} />, label: 'Twitter' },
                    { icon: <Github size={18} />, label: 'GitHub' },
                    { icon: <Youtube size={18} />, label: 'YouTube' },
                  ].map((social) => (
                    <motion.button
                      key={social.label}
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                      className="rounded-lg border border-[#2a2a2a] bg-[#0a0a0a] p-3 text-[#94a3b8] transition-colors hover:border-blue-500/30 hover:text-blue-400"
                      aria-label={social.label}
                    >
                      {social.icon}
                    </motion.button>
                  ))}
                </div>
              </div>
            </ScrollReveal>

            {/* Office hours */}
            <ScrollReveal delay={0.2}>
              <div className="rounded-xl border border-[#2a2a2a] bg-[#1a1a1a] p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="rounded-lg bg-purple-500/10 p-3 text-purple-400">
                    <Clock size={20} />
                  </div>
                  <h4 className="text-sm font-semibold uppercase tracking-wider text-[#64748b]">
                    {t('hours_title')}
                  </h4>
                </div>
                <div className="space-y-2 text-sm text-[#94a3b8]">
                  <p>{t('hours_text')}</p>
                </div>
              </div>
            </ScrollReveal>

            {/* Book a call */}
            <ScrollReveal delay={0.25}>
              <div className="rounded-xl border border-[#2a2a2a] bg-[#1a1a1a] p-6">
                <div className="flex items-center gap-3 mb-3">
                  <div className="rounded-lg bg-cyan-500/10 p-3 text-cyan-400">
                    <Calendar size={20} />
                  </div>
                  <h4 className="font-medium">{t('book_call_title')}</h4>
                </div>
                <p className="text-sm text-[#94a3b8]">{t('book_call_text')}</p>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="mt-4 w-full rounded-lg border border-cyan-500/30 bg-cyan-500/10 px-4 py-2.5 text-sm font-medium text-cyan-400 transition-colors hover:bg-cyan-500/20"
                >
                  {t('book_call_title')}
                </motion.button>
              </div>
            </ScrollReveal>

            {/* Map placeholder */}
            <ScrollReveal delay={0.3}>
              <div className="flex h-48 items-center justify-center rounded-xl border border-[#2a2a2a] bg-[#1a1a1a]">
                <div className="text-center text-[#64748b]">
                  <MapPin size={32} className="mx-auto mb-2" />
                  <p className="text-sm">{t('map_title')}</p>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </SectionWrapper>
    </div>
  );
}
