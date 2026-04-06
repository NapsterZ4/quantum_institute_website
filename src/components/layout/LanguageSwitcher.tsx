'use client';

import { useLocale } from 'next-intl';
import { usePathname, useRouter } from '@/lib/i18n/navigation';
import { useTransition } from 'react';

export function LanguageSwitcher() {
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  function switchLocale(newLocale: 'es' | 'en') {
    startTransition(() => {
      router.replace(pathname as any, { locale: newLocale });
    });
  }

  return (
    <div className="flex items-center gap-1 rounded-lg border border-white/10 p-1">
      <button
        onClick={() => switchLocale('es')}
        disabled={isPending}
        className={`rounded-md px-2 py-1 text-xs font-medium transition-colors ${
          locale === 'es'
            ? 'bg-white/10 text-white'
            : 'text-[#64748b] hover:text-[#94a3b8]'
        }`}
      >
        ES
      </button>
      <button
        onClick={() => switchLocale('en')}
        disabled={isPending}
        className={`rounded-md px-2 py-1 text-xs font-medium transition-colors ${
          locale === 'en'
            ? 'bg-white/10 text-white'
            : 'text-[#64748b] hover:text-[#94a3b8]'
        }`}
      >
        EN
      </button>
    </div>
  );
}
