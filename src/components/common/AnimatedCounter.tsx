'use client';

import { useCountUp } from '@/lib/hooks';

interface AnimatedCounterProps {
  end: number;
  suffix?: string;
  label: string;
  duration?: number;
}

export function AnimatedCounter({ end, suffix = '', label, duration = 2000 }: AnimatedCounterProps) {
  const { count, ref } = useCountUp(end, duration);

  return (
    <div ref={ref} className="text-center">
      <div className="font-[family-name:var(--font-space-grotesk)] text-4xl font-bold md:text-5xl">
        <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
          {count}
          {suffix}
        </span>
      </div>
      <p className="mt-2 text-sm text-[#94a3b8]">{label}</p>
    </div>
  );
}
