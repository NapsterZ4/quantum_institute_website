'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { useLocale } from 'next-intl';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { testimonials, type Testimonial } from '@/data/testimonials';
import { SectionWrapper } from '@/components/common/SectionWrapper';
import { SectionTitle } from '@/components/common/SectionTitle';
import { getLocalizedField } from '@/lib/utils';
import { type Locale } from '@/lib/i18n/routing';

export function TestimonialsSection() {
  const t = useTranslations();
  const locale = useLocale() as Locale;
  const [current, setCurrent] = useState(0);

  const prev = () =>
    setCurrent((c) => (c === 0 ? testimonials.length - 1 : c - 1));
  const next = () =>
    setCurrent((c) => (c === testimonials.length - 1 ? 0 : c + 1));

  const testimonial: Testimonial = testimonials[current];

  return (
    <SectionWrapper alternate>
      <SectionTitle title={t('home.testimonials_title')} />

      <div className="relative mx-auto max-w-3xl">
        {/* Quote icon */}
        <Quote className="mx-auto mb-6 h-12 w-12 text-blue-500/20" />

        <AnimatePresence mode="wait">
          <motion.div
            key={testimonial.id}
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -40 }}
            transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="text-center"
          >
            {/* Quote text */}
            <blockquote className="text-lg leading-relaxed text-[#e2e8f0] md:text-xl">
              &ldquo;{getLocalizedField(testimonial, 'quote', locale)}&rdquo;
            </blockquote>

            {/* Attribution */}
            <div className="mt-8">
              <p className="font-[family-name:var(--font-space-grotesk)] text-lg font-bold">
                {testimonial.name}
              </p>
              <p className="mt-1 text-sm text-[#94a3b8]">
                {getLocalizedField(testimonial, 'role', locale)} &middot;{' '}
                {testimonial.company}
              </p>
              <p className="mt-0.5 text-sm text-[#94a3b8]">
                {getLocalizedField(testimonial, 'program', locale)} &middot;{' '}
                {testimonial.graduationYear}
              </p>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Navigation buttons */}
        <div className="mt-8 flex items-center justify-center gap-4">
          <button
            onClick={prev}
            className="rounded-full border border-[#2a2a2a] p-2 transition-colors hover:border-[#4a4a4a] hover:bg-white/5"
            aria-label="Previous testimonial"
          >
            <ChevronLeft className="h-5 w-5 text-[#94a3b8]" />
          </button>

          {/* Dots */}
          <div className="flex gap-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrent(index)}
                className={`h-2 w-2 rounded-full transition-colors ${
                  index === current
                    ? 'bg-blue-500'
                    : 'bg-[#2a2a2a] hover:bg-[#3a3a3a]'
                }`}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>

          <button
            onClick={next}
            className="rounded-full border border-[#2a2a2a] p-2 transition-colors hover:border-[#4a4a4a] hover:bg-white/5"
            aria-label="Next testimonial"
          >
            <ChevronRight className="h-5 w-5 text-[#94a3b8]" />
          </button>
        </div>
      </div>
    </SectionWrapper>
  );
}
