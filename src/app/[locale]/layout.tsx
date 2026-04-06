import type { Metadata } from 'next';
import { NextIntlClientProvider } from 'next-intl';
import { getMessages, setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { Space_Grotesk, Inter } from 'next/font/google';
import { routing } from '@/lib/i18n/routing';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import '../globals.css';

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const isEs = locale === 'es';

  return {
    title: {
      default: isEs
        ? 'Quantum Institute | Investigación y Formación en IA, Robótica y Cuántica'
        : 'Quantum Institute | Research & Training in AI, Robotics & Quantum',
      template: isEs ? '%s | Quantum Institute' : '%s | Quantum Institute',
    },
    description: isEs
      ? 'Institución de investigación de élite y formación avanzada en Inteligencia Artificial, Robótica Autónoma y Computación Cuántica.'
      : 'Elite research institution and advanced training in Artificial Intelligence, Autonomous Robotics, and Quantum Computing.',
    alternates: {
      languages: {
        es: '/es',
        en: '/en',
      },
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!routing.locales.includes(locale as 'es' | 'en')) {
    notFound();
  }

  setRequestLocale(locale);
  const messages = await getMessages();

  return (
    <html lang={locale} className="dark">
      <body
        className={`${spaceGrotesk.variable} ${inter.variable} font-[family-name:var(--font-inter)] bg-[#050505] text-[#f8fafc] antialiased`}
      >
        <NextIntlClientProvider messages={messages}>
          <div className="overflow-x-hidden">
            <Header />
            <main className="min-h-screen">{children}</main>
            <Footer />
          </div>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
