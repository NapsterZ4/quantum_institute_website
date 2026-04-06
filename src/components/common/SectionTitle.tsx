'use client';

import { ScrollReveal } from './ScrollReveal';

interface SectionTitleProps {
  title: string;
  subtitle?: string;
  centered?: boolean;
}

export function SectionTitle({ title, subtitle, centered = true }: SectionTitleProps) {
  return (
    <ScrollReveal className={`mb-12 md:mb-16 ${centered ? 'text-center' : ''}`}>
      <h2 className="font-[family-name:var(--font-space-grotesk)] text-3xl font-bold md:text-4xl lg:text-5xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mx-auto mt-4 max-w-2xl text-lg text-[#94a3b8]">{subtitle}</p>
      )}
    </ScrollReveal>
  );
}
