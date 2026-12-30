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
      ? 'border-[#1F7A4C]/35 bg-[#FFFEFA] text-[#1F7A4C] shadow-xs'
      : 'border-[#1F7A4C]/30 bg-[#1F7A4C]/10 text-[#1F7A4C]';

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border font-semibold ${surfaceClass} ${
        compact ? 'px-2.5 py-1 text-xs' : 'px-3 py-1.5 text-xs sm:text-sm'
      }`}
    >
      <span
        aria-hidden="true"
        className="flex h-5 w-5 items-center justify-center rounded-full bg-[#1F7A4C] text-[10px] font-bold text-[#FFFEFA]"
      >
        حلال
      </span>
      <span>Halal</span>
    </span>
  );
}
