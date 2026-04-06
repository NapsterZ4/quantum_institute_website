import { setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { programs } from '@/data/programs';
import { ProgramDetailPage } from '@/components/programs/ProgramDetailPage';
import { AIRoutePage } from '@/components/ai-route/AIRoutePage';

export function generateStaticParams() {
  const params: { slug: string }[] = [];
  programs.forEach((p) => {
    params.push({ slug: p.slug });
    if (p.isAIRoute) {
      if (p.routeSlug_es) params.push({ slug: p.routeSlug_es });
      if (p.routeSlug_en) params.push({ slug: p.routeSlug_en });
    }
  });
  // Add both locale variants for AI route
  params.push({ slug: 'ruta-ia' });
  params.push({ slug: 'ai-route' });
  return params;
}

export default async function ProgramDetail({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  setRequestLocale(locale);

  // Check if this is the AI Route
  if (slug === 'ruta-ia' || slug === 'ai-route') {
    return <AIRoutePage />;
  }

  const program = programs.find((p) => p.slug === slug);
  if (!program) {
    notFound();
  }

  return <ProgramDetailPage program={program} />;
}
