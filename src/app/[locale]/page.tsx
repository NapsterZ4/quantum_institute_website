import { setRequestLocale } from 'next-intl/server';
import { HeroSection } from '@/components/sections/HeroSection';
import { AboutSection } from '@/components/sections/AboutSection';
import { AreasSection } from '@/components/sections/AreasSection';
import { ValueSection } from '@/components/sections/ValueSection';
import { FacultyPreview } from '@/components/sections/FacultyPreview';
import { FeaturedPrograms } from '@/components/sections/FeaturedPrograms';
import { StatsSection } from '@/components/sections/StatsSection';
import { TestimonialsSection } from '@/components/sections/TestimonialsSection';
import { BlogPreview } from '@/components/sections/BlogPreview';

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <>
      <HeroSection />
      <AboutSection />
      <AreasSection />
      <ValueSection />
      <FacultyPreview />
      <FeaturedPrograms />
      <StatsSection />
      <TestimonialsSection />
      <BlogPreview />
    </>
  );
}
