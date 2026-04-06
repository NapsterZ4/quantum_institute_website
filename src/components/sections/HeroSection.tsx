'use client';

import { motion } from 'framer-motion';
import { useTranslations } from 'next-intl';
import { ParticlesBackground } from '@/components/common/ParticlesBackground';
import { Link } from '@/lib/i18n/navigation';

export function HeroSection() {
  const t = useTranslations();

  return (
    <section className="relative min-h-screen bg-[#050505] pt-32 pb-20 flex items-center overflow-hidden">
      <ParticlesBackground />

      {/* Decorative gradient orbs */}
      <div className="absolute top-1/4 left-1/4 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-500/10 blur-[120px]" />
      <div className="absolute bottom-1/4 right-1/4 h-[400px] w-[400px] translate-x-1/2 translate-y-1/2 rounded-full bg-cyan-500/10 blur-[120px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          <h1 className="font-[family-name:var(--font-space-grotesk)] text-5xl font-bold md:text-7xl">
            {t('hero.title')}
          </h1>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          <p className="mx-auto mt-6 max-w-2xl text-xl text-[#94a3b8]">
            {t('hero.subtitle')}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <Link
            href="/programas"
            className="rounded-xl bg-gradient-to-r from-blue-500 to-cyan-500 px-8 py-4 text-lg font-medium transition-opacity hover:opacity-90"
          >
            {t('hero.cta_programs')}
          </Link>
          <Link
            href="/admisiones"
            className="rounded-xl border border-white/20 px-8 py-4 text-lg transition-colors hover:bg-white/5"
          >
            {t('hero.cta_admissions')}
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
