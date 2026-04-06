'use client';

import { motion } from 'framer-motion';
import { ReactNode } from 'react';

interface CardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
  onClick?: () => void;
}

export function Card({ children, className = '', hover = true, onClick }: CardProps) {
  if (hover) {
    return (
      <motion.div
        whileHover={{ scale: 1.02, boxShadow: '0 0 30px rgba(59, 130, 246, 0.1)' }}
        transition={{ duration: 0.2 }}
        onClick={onClick}
        className={`rounded-xl border border-[#2a2a2a] bg-[#1a1a1a] p-6 transition-colors hover:border-white/20 ${onClick ? 'cursor-pointer' : ''} ${className}`}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <div
      onClick={onClick}
      className={`rounded-xl border border-[#2a2a2a] bg-[#1a1a1a] p-6 ${onClick ? 'cursor-pointer' : ''} ${className}`}
    >
      {children}
    </div>
  );
}
