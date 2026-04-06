interface GradientPlaceholderProps {
  area?: 'ai' | 'robotics' | 'quantum';
  initials?: string;
  className?: string;
  icon?: React.ReactNode;
}

const gradients = {
  ai: 'from-blue-600 to-cyan-500',
  robotics: 'from-cyan-600 to-purple-500',
  quantum: 'from-purple-600 to-blue-500',
};

export function GradientPlaceholder({
  area = 'ai',
  initials,
  className = '',
  icon,
}: GradientPlaceholderProps) {
  return (
    <div
      className={`flex items-center justify-center bg-gradient-to-br ${gradients[area]} ${className}`}
    >
      {icon ? (
        icon
      ) : initials ? (
        <span className="font-[family-name:var(--font-space-grotesk)] text-2xl font-bold text-white/60">
          {initials}
        </span>
      ) : null}
    </div>
  );
}
