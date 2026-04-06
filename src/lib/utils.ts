import { type Locale } from '@/lib/i18n/routing';

export function cn(...classes: (string | boolean | undefined | null)[]): string {
  return classes.filter(Boolean).join(' ');
}

export function getLocalizedField(
  item: Record<string, any>,
  field: string,
  locale: Locale
): string {
  const key = `${field}_${locale}`;
  return (item[key] as string) ?? '';
}

export function getAreaColor(area: 'ai' | 'robotics' | 'quantum'): string {
  const colors = {
    ai: '#3b82f6',
    robotics: '#06b6d4',
    quantum: '#8b5cf6',
  };
  return colors[area];
}

export function getAreaGradient(area: 'ai' | 'robotics' | 'quantum'): string {
  const gradients = {
    ai: 'from-blue-500 to-cyan-500',
    robotics: 'from-cyan-500 to-purple-500',
    quantum: 'from-purple-500 to-blue-500',
  };
  return gradients[area];
}

export function getStatusColor(status: 'open' | 'coming_soon' | 'closed'): string {
  const colors = {
    open: 'text-green-400 bg-green-400/10 border-green-400/20',
    coming_soon: 'text-yellow-400 bg-yellow-400/10 border-yellow-400/20',
    closed: 'text-gray-400 bg-gray-400/10 border-gray-400/20',
  };
  return colors[status];
}

export function getLevelColor(level: string): string {
  const colors: Record<string, string> = {
    foundational: 'text-emerald-400 bg-emerald-400/10 border-emerald-400/20',
    intermediate: 'text-blue-400 bg-blue-400/10 border-blue-400/20',
    advanced: 'text-orange-400 bg-orange-400/10 border-orange-400/20',
    expert: 'text-red-400 bg-red-400/10 border-red-400/20',
  };
  return colors[level] ?? colors.foundational;
}

export function getBlockColor(block: string): string {
  const colors: Record<string, string> = {
    nivelatorio: '#f59e0b',
    semestre1: '#3b82f6',
    semestre2: '#8b5cf6',
    seminario: '#10b981',
  };
  return colors[block] ?? '#3b82f6';
}

export function formatDate(dateString: string, locale: Locale): string {
  const date = new Date(dateString);
  return date.toLocaleDateString(locale === 'es' ? 'es-ES' : 'en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}
