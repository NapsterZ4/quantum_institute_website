import { setRequestLocale } from 'next-intl/server';
import { ProgramsPage } from '@/components/programs/ProgramsPage';

export default async function Programs({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return <ProgramsPage />;
}
