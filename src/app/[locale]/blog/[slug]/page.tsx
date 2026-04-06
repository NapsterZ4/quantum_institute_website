import { setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { blogPosts } from '@/data/blog-posts';
import { BlogArticlePage } from '@/components/blog/BlogArticlePage';

export function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }));
}

export default async function BlogArticle({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) notFound();
  return <BlogArticlePage post={post} />;
}
