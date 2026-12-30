import { motion, useReducedMotion } from 'framer-motion';
import { Check } from 'lucide-react';
import type { DietaryType, MenuCategory, MenuCategoryId } from '../data/menu';

export type DietaryFilter = 'all' | DietaryType;

interface MenuFilterProps {
  categories: MenuCategory[];
  activeCategory: MenuCategoryId;
  onSelectCategory: (category: MenuCategoryId) => void;
  dietaryFilter: DietaryFilter;
  onSelectDietary: (dietary: DietaryFilter) => void;
  itemCounts: Record<MenuCategoryId, number>;
}

const DIETARY_OPTIONS: { id: DietaryFilter; label: string }[] = [
  { id: 'all', label: 'All Diets' },
  { id: 'veg', label: 'Veg Only' },
  { id: 'non-veg', label: 'Non-Veg' },
];

export function MenuFilter({
  categories,
  activeCategory,
  onSelectCategory,
  dietaryFilter,
  onSelectDietary,
  itemCounts,
}: MenuFilterProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="flex flex-col gap-4">
      {/* Category Pills */}
      <div
        role="group"
        aria-label="Filter menu by category"
        className="flex flex-wrap gap-2"
      >
        {categories.map((category) => {
          const isActive = activeCategory === category.id;
          const count = itemCounts[category.id] ?? 0;

          return (
            <motion.button
              key={category.id}
              type="button"
              whileTap={shouldReduceMotion ? undefined : { scale: 0.96 }}
              aria-pressed={isActive}
              onClick={() => onSelectCategory(category.id)}
              className={`inline-flex min-h-11 items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold transition-colors duration-150 ${
                isActive
                  ? 'border-[#B7472A] bg-[#B7472A] text-[#FFFEFA] shadow-xs'
                  : 'border-[#E8DDD0] bg-[#FFFEFA] text-[#29211D] hover:border-[#B7472A]/60 hover:bg-[#FFF5E9]'
              }`}
            >
              {isActive && <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />}
              <span>{category.label}</span>
              <span
                className={`rounded-full px-1.5 py-0.5 text-[11px] font-bold ${
                  isActive
                    ? 'bg-[#FFFEFA]/20 text-[#FFFEFA]'
                    : 'bg-[#FFF5E9] text-[#5C514B]'
                }`}
              >
                {count}
              </span>
            </motion.button>
          );
        })}
      </div>

      {/* Dietary Quick Toggle */}
      <div className="flex flex-col gap-2.5 border-t border-[#E8DDD0] pt-3 sm:flex-row sm:items-center sm:justify-between">
        <div
          role="group"
          aria-label="Filter menu by dietary preference"
          className="inline-flex flex-wrap items-center gap-2"
        >
          <span className="text-xs font-semibold uppercase tracking-wider text-[#5C514B]">
            Preference:
          </span>
          {DIETARY_OPTIONS.map((opt) => {
            const isActive = dietaryFilter === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => onSelectDietary(opt.id)}
                className={`inline-flex min-h-10 items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                  isActive
                    ? 'border-[#29211D] bg-[#29211D] text-[#FFFEFA]'
                    : 'border-[#E8DDD0] bg-[#FFFEFA] text-[#5C514B] hover:border-[#29211D]/40 hover:text-[#29211D]'
                }`}
              >
                {opt.id === 'veg' && (
                  <span
                    aria-hidden="true"
                    className="h-2 w-2 rounded-full bg-[#1F7A4C]"
                  />
                )}
                {opt.id === 'non-veg' && (
                  <span
                    aria-hidden="true"
                    className="h-2 w-2 rounded-full bg-[#B7472A]"
                  />
                )}
                <span>{opt.label}</span>
              </button>
            );
          })}
        </div>

        <p className="text-xs text-[#5C514B]">
          Note: Prices marked <span className="font-semibold text-[#29211D]">Demo</span> are provisional until owner confirmation.
        </p>
      </div>
    </div>
  );
}
