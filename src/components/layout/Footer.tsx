'use client';

import { useTranslations } from 'next-intl';
import { Link } from '@/lib/i18n/navigation';
import { LanguageSwitcher } from './LanguageSwitcher';
import { Linkedin, Twitter, Github, Youtube, Mail } from 'lucide-react';

export function Footer() {
  const t = useTranslations('footer');
  const nav = useTranslations('nav');

  return (
    <footer className="border-t border-white/5 bg-[#0a0a0a]">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-blue-500 to-purple-500">
                <span className="font-[family-name:var(--font-space-grotesk)] text-sm font-bold text-white">
                  QI
                </span>
              </div>
              <span className="font-[family-name:var(--font-space-grotesk)] text-lg font-bold">
                Quantum Institute
              </span>
            </div>
            <p className="text-sm text-[#94a3b8]">{t('description')}</p>
            <div className="flex gap-3">
              {[
                { icon: Linkedin, href: '#' },
                { icon: Twitter, href: '#' },
                { icon: Github, href: '#' },
                { icon: Youtube, href: '#' },
              ].map(({ icon: Icon, href }, i) => (
                <a
                  key={i}
                  href={href}
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 text-[#64748b] transition-colors hover:border-white/20 hover:text-white"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Programs */}
          <div>
            <h3 className="mb-4 font-[family-name:var(--font-space-grotesk)] text-sm font-semibold uppercase tracking-wider text-[#64748b]">
              {t('programs')}
            </h3>
            <div className="flex flex-col gap-2">
              <Link href="/programas" className="text-sm text-[#94a3b8] hover:text-white transition-colors">
                {nav('programs')}
              </Link>
              <Link href="/admisiones" className="text-sm text-[#94a3b8] hover:text-white transition-colors">
                {nav('admissions')}
              </Link>
              <Link href="/investigacion" className="text-sm text-[#94a3b8] hover:text-white transition-colors">
                {nav('research')}
              </Link>
            </div>
          </div>

          {/* Institution */}
          <div>
            <h3 className="mb-4 font-[family-name:var(--font-space-grotesk)] text-sm font-semibold uppercase tracking-wider text-[#64748b]">
              {t('institution')}
            </h3>
            <div className="flex flex-col gap-2">
              <Link href="/sobre-nosotros" className="text-sm text-[#94a3b8] hover:text-white transition-colors">
                {nav('about')}
              </Link>
              <Link href="/blog" className="text-sm text-[#94a3b8] hover:text-white transition-colors">
                {nav('blog')}
              </Link>
              <Link href="/contacto" className="text-sm text-[#94a3b8] hover:text-white transition-colors">
                {nav('contact')}
              </Link>
            </div>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="mb-4 font-[family-name:var(--font-space-grotesk)] text-sm font-semibold uppercase tracking-wider text-[#64748b]">
              {t('newsletter_title')}
            </h3>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder={t('newsletter_placeholder')}
                className="flex-1 rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm text-white placeholder:text-[#64748b] focus:border-blue-500/50 focus:outline-none"
              />
              <button className="rounded-lg bg-blue-500 px-3 py-2 text-sm font-medium text-white hover:bg-blue-600 transition-colors">
                {t('newsletter_cta')}
              </button>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/5 pt-8 sm:flex-row">
          <p className="text-xs text-[#64748b]">
            &copy; {new Date().getFullYear()} Quantum Institute. {t('rights')}
          </p>
          <div className="flex items-center gap-4">
            <a href="#" className="text-xs text-[#64748b] hover:text-[#94a3b8] transition-colors">
              {t('privacy')}
            </a>
            <a href="#" className="text-xs text-[#64748b] hover:text-[#94a3b8] transition-colors">
              {t('terms')}
            </a>
            <LanguageSwitcher />
          </div>
        </div>
      </div>
    </footer>
  );
}
