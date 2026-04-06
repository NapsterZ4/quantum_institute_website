'use client';

import { useTranslations, useLocale } from 'next-intl';
import { Link } from '@/lib/i18n/navigation';
import { motion } from 'framer-motion';
import { Clock, ArrowLeft, Twitter, Linkedin, Copy, ArrowRight } from 'lucide-react';
import { blogPosts } from '@/data/blog-posts';
import type { BlogPost } from '@/data/blog-posts';
import { getLocalizedField, formatDate } from '@/lib/utils';
import { SectionWrapper } from '@/components/common/SectionWrapper';
import { ScrollReveal } from '@/components/common/ScrollReveal';
import { Badge } from '@/components/ui/Badge';
import type { Locale } from '@/lib/i18n/routing';

const categoryTagColors: Record<string, string> = {
  ai: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
  robotics: 'bg-cyan-500/10 text-cyan-400 border-cyan-500/20',
  quantum: 'bg-purple-500/10 text-purple-400 border-purple-500/20',
  research: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
  news: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
};

const categoryGradients: Record<string, string> = {
  ai: 'from-blue-500 to-cyan-500',
  robotics: 'from-cyan-500 to-purple-500',
  quantum: 'from-purple-500 to-blue-500',
  research: 'from-emerald-500 to-teal-500',
  news: 'from-amber-500 to-orange-500',
};

interface BlogArticlePageProps {
  post: BlogPost;
}

export function BlogArticlePage({ post }: BlogArticlePageProps) {
  const t = useTranslations('blog');
  const locale = useLocale() as Locale;

  const title = getLocalizedField(post, 'title', locale);
  const content = getLocalizedField(post, 'content', locale);
  const authorRole = getLocalizedField(post.author, 'role', locale);
  const paragraphs = content.split('\n\n').filter(Boolean);

  const relatedPosts = blogPosts
    .filter((p) => p.category === post.category && p.id !== post.id)
    .slice(0, 3);

  return (
    <div className="pt-24">
      {/* Hero */}
      <SectionWrapper>
        <ScrollReveal>
          <Link
            href="/blog"
            className="mb-8 inline-flex items-center gap-2 text-sm text-[#64748b] transition-colors hover:text-white"
          >
            <ArrowLeft size={14} />
            {t('back_to_blog')}
          </Link>

          {/* Hero image placeholder */}
          <div
            className={`relative h-64 overflow-hidden rounded-2xl bg-gradient-to-br md:h-96 ${categoryGradients[post.category]}`}
          >
            <div className="absolute inset-0 bg-black/30" />
          </div>

          <div className="mt-8">
            <Badge className={categoryTagColors[post.category]}>
              {t(`filter_${post.category}`)}
            </Badge>

            <h1 className="mt-4 font-[family-name:var(--font-space-grotesk)] text-3xl font-bold leading-tight md:text-4xl lg:text-5xl">
              {title}
            </h1>

            <div className="mt-4 flex flex-wrap items-center gap-4 text-sm text-[#64748b]">
              <span>{formatDate(post.date, locale)}</span>
              <span>·</span>
              <span className="flex items-center gap-1">
                <Clock size={14} />
                {post.readingTime} min {locale === 'es' ? 'de lectura' : 'read'}
              </span>
              <span>·</span>
              <span>{post.author.name}</span>
            </div>
          </div>
        </ScrollReveal>
      </SectionWrapper>

      {/* Content + Sidebar */}
      <SectionWrapper alternate>
        <div className="grid gap-12 lg:grid-cols-3">
          {/* Main content */}
          <div className="lg:col-span-2">
            <ScrollReveal>
              <div className="space-y-6">
                {paragraphs.map((paragraph, i) => (
                  <p key={i} className="text-base leading-relaxed text-[#c8d0db]">
                    {paragraph}
                  </p>
                ))}
              </div>
            </ScrollReveal>
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            {/* Author card */}
            <ScrollReveal delay={0.1}>
              <div className="rounded-xl border border-[#2a2a2a] bg-[#1a1a1a] p-6">
                <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-[#64748b]">
                  {t('author')}
                </h4>
                <div className="flex items-center gap-4">
                  <div className="h-14 w-14 flex-shrink-0 rounded-full bg-gradient-to-br from-white/10 to-white/5" />
                  <div>
                    <p className="font-medium">{post.author.name}</p>
                    <p className="text-sm text-[#64748b]">{authorRole}</p>
                  </div>
                </div>
              </div>
            </ScrollReveal>

            {/* Share buttons */}
            <ScrollReveal delay={0.15}>
              <div className="rounded-xl border border-[#2a2a2a] bg-[#1a1a1a] p-6">
                <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-[#64748b]">
                  {t('share')}
                </h4>
                <div className="flex gap-3">
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    className="rounded-lg border border-[#2a2a2a] bg-[#0a0a0a] p-3 text-[#94a3b8] transition-colors hover:border-blue-500/30 hover:text-blue-400"
                  >
                    <Twitter size={18} />
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    className="rounded-lg border border-[#2a2a2a] bg-[#0a0a0a] p-3 text-[#94a3b8] transition-colors hover:border-blue-500/30 hover:text-blue-400"
                  >
                    <Linkedin size={18} />
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    className="rounded-lg border border-[#2a2a2a] bg-[#0a0a0a] p-3 text-[#94a3b8] transition-colors hover:border-blue-500/30 hover:text-blue-400"
                  >
                    <Copy size={18} />
                  </motion.button>
                </div>
              </div>
            </ScrollReveal>

            {/* Related posts */}
            {relatedPosts.length > 0 && (
              <ScrollReveal delay={0.2}>
                <div className="rounded-xl border border-[#2a2a2a] bg-[#1a1a1a] p-6">
                  <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-[#64748b]">
                    {t('related')}
                  </h4>
                  <div className="space-y-4">
                    {relatedPosts.map((related) => (
                      <Link
                        key={related.id}
                        href={{ pathname: '/blog/[slug]' as const, params: { slug: related.slug } }}
                        className="group block"
                      >
                        <h5 className="text-sm font-medium leading-snug transition-colors group-hover:text-blue-400">
                          {getLocalizedField(related, 'title', locale)}
                        </h5>
                        <p className="mt-1 text-xs text-[#64748b]">
                          {formatDate(related.date, locale)}
                        </p>
                      </Link>
                    ))}
                  </div>
                </div>
              </ScrollReveal>
            )}
          </div>
        </div>
      </SectionWrapper>
    </div>
  );
}
