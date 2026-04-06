interface BadgeProps {
  children: React.ReactNode;
  className?: string;
  variant?: 'default' | 'outline';
}

export function Badge({ children, className = '', variant = 'default' }: BadgeProps) {
  const base = 'inline-flex items-center rounded-full px-3 py-1 text-xs font-medium border';
  const variants = {
    default: 'bg-white/5 border-white/10 text-[#94a3b8]',
    outline: 'bg-transparent border-white/20 text-[#94a3b8]',
  };

  return (
    <span className={`${base} ${variants[variant]} ${className}`}>
      {children}
    </span>
  );
}
