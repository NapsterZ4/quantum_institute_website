import { setRequestLocale } from 'next-intl/server';
import { AdmissionsPage } from '@/components/admissions/AdmissionsPage';

export default async function Admissions({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return <AdmissionsPage />;
}
