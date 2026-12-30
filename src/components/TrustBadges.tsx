import { Drumstick, Flame, Leaf, ShieldCheck, Sparkles, Utensils } from 'lucide-react';
import { restaurant, type TrustBadgeItem } from '../data/restaurant';
import { HalalBadge } from './HalalBadge';

const ICON_MAP: Record<TrustBadgeItem['icon'], typeof Sparkles> = {
  sparkles: Sparkles,
  utensils: Utensils,
  leaf: Leaf,
  drumstick: Drumstick,
  flame: Flame,
  shield: ShieldCheck,
};

export function TrustBadges() {
  const confirmedBadges = restaurant.trustBadges.filter((badge) => badge.confirmed);

  if (confirmedBadges.length === 0) return null;

  return (
    <section
      aria-label="Restaurant highlights"
      className="border-y border-[#E8DDD0] bg-[#FFF5E9]/70 py-5"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <ul className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3.5">
          {confirmedBadges.map((badge) => {
            if (badge.id === 'halal-status') {
              return (
                <li key={badge.id}>
                  <HalalBadge />
                </li>
              );
            }

            const Icon = ICON_MAP[badge.icon];
            return (
              <li
                key={badge.id}
                className="inline-flex items-center gap-2 rounded-full border border-[#E8DDD0] bg-[#FFFEFA] px-3.5 py-2 text-xs font-semibold text-[#29211D] shadow-2xs sm:text-sm"
              >
                <Icon
                  className="h-4 w-4 shrink-0 text-[#B7472A]"
                  aria-hidden="true"
                />
                <span>{badge.label}</span>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
