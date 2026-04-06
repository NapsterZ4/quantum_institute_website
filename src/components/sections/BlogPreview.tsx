'use client';

import { useTranslations } from 'next-intl';
import { useLocale } from 'next-intl';
import { blogPosts, type BlogPost } from '@/data/blog-posts';
import { SectionWrapper } from '@/components/common/SectionWrapper';
import { SectionTitle } from '@/components/common/SectionTitle';
import { ScrollReveal } from '@/components/common/ScrollReveal';
import { Link } from '@/lib/i18n/navigation';
import { getLocalizedField, formatDate } from '@/lib/utils';
import { type Locale } from '@/lib/i18n/routing';

export function BlogPreview() {
  const t = useTranslations();
  const locale = useLocale() as Locale;
  const posts = blogPosts.slice(0, 3);

  return (
    <SectionWrapper>
      <SectionTitle title={t('home.blog_title')} />

      <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
        {posts.map((post: BlogPost, index: number) => {
          const title = getLocalizedField(post, 'title', locale);
          const excerpt = getLocalizedField(post, 'excerpt', locale);

          return (
            <ScrollReveal key={post.id} delay={index * 0.1}>
              <Link href={{ pathname: '/blog/[slug]' as const, params: { slug: post.slug } }} className="group block">
                <div className="overflow-hidden rounded-xl border border-[#2a2a2a] bg-[#1a1a1a] transition-colors hover:border-[#3a3a3a]">
                  {/* Image placeholder */}
                  <div className="h-48 bg-gradient-to-br from-[#1e293b] to-[#0f172a]" />

                  {/* Body */}
                  <div className="p-6">
                    {/* Category tag */}
                    <span className="inline-block rounded-full bg-blue-500/10 px-2.5 py-0.5 text-xs font-medium uppercase tracking-wider text-blue-400">
                      {post.category}
                    </span>

                    {/* Title */}
                    <h3 className="mt-3 font-[family-name:var(--font-space-grotesk)] text-lg font-bold leading-tight transition-colors group-hover:text-blue-400">
                      {title}
                    </h3>

                    {/* Date + reading time */}
                    <p className="mt-2 text-xs text-[#64748b]">
                      {formatDate(post.date, locale)} &middot;{' '}
                      {post.readingTime} min{' '}
                      {locale === 'es' ? 'de lectura' : 'read'}
                    </p>

                    {/* Excerpt */}
                    <p className="mt-3 line-clamp-3 text-sm text-[#94a3b8]">
                      {excerpt}
                    </p>
                  </div>
                </div>
              </Link>
            </ScrollReveal>
          );
        })}
      </div>

      <ScrollReveal delay={0.4}>
        <div className="mt-12 text-center">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 rounded-xl border border-white/20 px-6 py-3 text-sm font-medium transition-colors hover:bg-white/5"
          >
            {t('home.blog_cta')}
          </Link>
        </div>
      </ScrollReveal>
    </SectionWrapper>
  );
}
