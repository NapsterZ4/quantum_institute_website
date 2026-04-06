import { setRequestLocale } from 'next-intl/server';
import { BlogListPage } from '@/components/blog/BlogListPage';

export default async function Blog({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <BlogListPage />;
}
