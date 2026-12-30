interface HalalBadgeProps {
  compact?: boolean;
  variant?: 'default' | 'solid';
}

export function HalalBadge({
  compact = false,
  variant = 'default',
}: HalalBadgeProps) {
  const surfaceClass =
    variant === 'solid'
      ? 'border-[#15633B]/35 bg-[#FFFEFA] text-[#15633B] shadow-xs'
      : 'border-[#15633B]/30 bg-[#EAF5EE] text-[#15633B]';

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border font-semibold ${surfaceClass} ${
        compact ? 'px-2.5 py-1 text-xs' : 'px-3 py-1.5 text-xs sm:text-sm'
      }`}
    >
      <span
        aria-hidden="true"
        className="flex h-5 w-5 items-center justify-center rounded-full bg-[#15633B] text-[10px] font-bold text-[#FFFEFA]"
      >
        حلال
      </span>
      <span>Halal</span>
    </span>
  );
}
