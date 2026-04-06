import { defineRouting } from 'next-intl/routing';

export const routing = defineRouting({
  locales: ['es', 'en'],
  defaultLocale: 'es',
  pathnames: {
    '/': '/',
    '/programas': {
      es: '/programas',
      en: '/programs',
    },
    '/programas/[slug]': {
      es: '/programas/[slug]',
      en: '/programs/[slug]',
    },
    '/investigacion': {
      es: '/investigacion',
      en: '/research',
    },
    '/sobre-nosotros': {
      es: '/sobre-nosotros',
      en: '/about',
    },
    '/admisiones': {
      es: '/admisiones',
      en: '/admissions',
    },
    '/blog': {
      es: '/blog',
      en: '/blog',
    },
    '/blog/[slug]': {
      es: '/blog/[slug]',
      en: '/blog/[slug]',
    },
    '/contacto': {
      es: '/contacto',
      en: '/contact',
    },
  },
});

export type Pathnames = keyof typeof routing.pathnames;
export type Locale = (typeof routing.locales)[number];
