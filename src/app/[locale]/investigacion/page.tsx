import { setRequestLocale } from 'next-intl/server';
import { ResearchPage } from '@/components/research/ResearchPage';

export default async function Research({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <ResearchPage />;
}
