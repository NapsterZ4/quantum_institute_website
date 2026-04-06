'use client';

import { useState } from 'react';
import { useTranslations, useLocale } from 'next-intl';
import { Link } from '@/lib/i18n/navigation';
import { motion } from 'framer-motion';
import { Clock, ArrowRight } from 'lucide-react';
import { blogPosts } from '@/data/blog-posts';
import type { BlogCategory } from '@/data/blog-posts';
import { getLocalizedField, getAreaGradient, formatDate } from '@/lib/utils';
import { SectionWrapper } from '@/components/common/SectionWrapper';
import { SectionTitle } from '@/components/common/SectionTitle';
import { ScrollReveal } from '@/components/common/ScrollReveal';
import { Badge } from '@/components/ui/Badge';
import type { Locale } from '@/lib/i18n/routing';

type CategoryFilter = 'all' | BlogCategory;

const categoryGradients: Record<BlogCategory, string> = {
  ai: 'from-blue-500 to-cyan-500',
  robotics: 'from-cyan-500 to-purple-500',
  quantum: 'from-purple-500 to-blue-500',
  research: 'from-emerald-500 to-teal-500',
  news: 'from-amber-500 to-orange-500',
};

const categoryTagColors: Record<BlogCategory, string> = {
  ai: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
  robotics: 'bg-cyan-500/10 text-cyan-400 border-cyan-500/20',
  quantum: 'bg-purple-500/10 text-purple-400 border-purple-500/20',
  research: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
  news: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
};

export function BlogListPage() {
  const t = useTranslations('blog');
  const locale = useLocale() as Locale;
  const [category, setCategory] = useState<CategoryFilter>('all');

  const filtered =
    category === 'all'
      ? blogPosts
      : blogPosts.filter((p) => p.category === category);

  const categoryFilters: { key: CategoryFilter; label: string }[] = [
    { key: 'all', label: t('filter_all') },
    { key: 'ai', label: t('filter_ai') },
    { key: 'robotics', label: t('filter_robotics') },
    { key: 'quantum', label: t('filter_quantum') },
    { key: 'research', label: t('filter_research') },
    { key: 'news', label: t('filter_news') },
  ];

  return (
    <div className="pt-24">
      <SectionWrapper>
        <SectionTitle title={t('title')} subtitle={t('subtitle')} />

        {/* Category Filters */}
        <div className="mb-12 flex flex-wrap items-center justify-center gap-3">
          {categoryFilters.map((f) => (
            <button
              key={f.key}
              onClick={() => setCategory(f.key)}
              className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                category === f.key
                  ? 'bg-white/10 text-white'
                  : 'text-[#64748b] hover:text-[#94a3b8] hover:bg-white/5'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        {/* Blog Cards Grid */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((post, i) => {
            const title = getLocalizedField(post, 'title', locale);
            const excerpt = getLocalizedField(post, 'excerpt', locale);

            return (
              <ScrollReveal key={post.id} delay={i * 0.06}>
                <motion.div
                  whileHover={{ scale: 1.02, boxShadow: '0 0 30px rgba(59, 130, 246, 0.08)' }}
                  className="group overflow-hidden rounded-xl border border-[#2a2a2a] bg-[#1a1a1a] transition-colors hover:border-white/20"
                >
                  {/* Image placeholder */}
                  <div
                    className={`relative h-48 bg-gradient-to-br ${categoryGradients[post.category]}`}
                  >
                    <div className="absolute inset-0 bg-black/40" />
                    <div className="absolute bottom-4 left-4">
                      <Badge className={categoryTagColors[post.category]}>
                        {t(`filter_${post.category}`)}
                      </Badge>
                    </div>
                    {post.featured && (
                      <div className="absolute right-4 top-4">
                        <Badge className="bg-amber-500/10 text-amber-400 border-amber-500/20">
                          {t('featured')}
                        </Badge>
                      </div>
                    )}
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <h3 className="font-[family-name:var(--font-space-grotesk)] text-lg font-bold leading-snug">
                      {title}
                    </h3>

                    <div className="mt-2 flex items-center gap-3 text-xs text-[#64748b]">
                      <span>{formatDate(post.date, locale)}</span>
                      <span>·</span>
                      <span className="flex items-center gap-1">
                        <Clock size={12} />
                        {post.readingTime} min
                      </span>
                    </div>

                    <p className="mt-3 line-clamp-3 text-sm text-[#94a3b8]">{excerpt}</p>

                    <Link
                      href={{ pathname: '/blog/[slug]' as const, params: { slug: post.slug } }}
                      className="mt-5 flex items-center gap-2 text-sm font-medium text-blue-400 transition-colors hover:text-blue-300"
                    >
                      {t('read_more')}
                      <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
                    </Link>
                  </div>
                </motion.div>
              </ScrollReveal>
            );
          })}
        </div>

        {filtered.length === 0 && (
          <div className="py-20 text-center text-[#64748b]">
            <p>
              {locale === 'es'
                ? 'No se encontraron artículos con la categoría seleccionada.'
                : 'No articles found with the selected category.'}
            </p>
          </div>
        )}
      </SectionWrapper>
    </div>
  );
}
