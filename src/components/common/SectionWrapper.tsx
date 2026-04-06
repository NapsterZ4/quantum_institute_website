'use client';

import { ReactNode } from 'react';

interface SectionWrapperProps {
  children: ReactNode;
  className?: string;
  id?: string;
  alternate?: boolean;
}

export function SectionWrapper({ children, className = '', id, alternate = false }: SectionWrapperProps) {
  return (
    <section
      id={id}
      className={`px-6 py-20 md:py-28 ${alternate ? 'bg-[#0a0a0a]' : 'bg-[#050505]'} ${className}`}
    >
      <div className="mx-auto max-w-7xl">{children}</div>
    </section>
  );
}
