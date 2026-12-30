import { useMemo } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { MessageCircle, RotateCcw, UtensilsCrossed } from 'lucide-react';
import {
  MENU_CATEGORIES,
  MENU_ITEMS,
  type MenuCategoryId,
} from '../data/menu';
import { restaurant } from '../data/restaurant';
import { buildWhatsAppHref } from '../lib/format';
import { MenuCard } from './MenuCard';
import { MenuFilter, type DietaryFilter } from './MenuFilter';
import { SectionHeading } from './SectionHeading';

interface MenuHighlightsProps {
  activeCategory: MenuCategoryId;
  onSelectCategory: (category: MenuCategoryId) => void;
  dietaryFilter: DietaryFilter;
  onSelectDietary: (dietary: DietaryFilter) => void;
}

export function MenuHighlights({
  activeCategory,
  onSelectCategory,
  dietaryFilter,
  onSelectDietary,
}: MenuHighlightsProps) {
  const shouldReduceMotion = useReducedMotion();

  const itemCounts = useMemo(() => {
    const counts: Record<MenuCategoryId, number> = {
      all: 0,
      starters: 0,
      'signature-meals': 0,
      'biryani-rice': 0,
      'grill-tandoori': 0,
      'shawarma-wraps': 0,
      'tiffin-parotta': 0,
      beverages: 0,
      desserts: 0,
    };

    const dietaryMatched =
      dietaryFilter === 'all'
        ? MENU_ITEMS
        : MENU_ITEMS.filter((item) => item.dietary === dietaryFilter);

    counts.all = dietaryMatched.length;
    for (const item of dietaryMatched) {
      counts[item.category] += 1;
    }

    return counts;
  }, [dietaryFilter]);

  const filteredItems = useMemo(() => {
    return MENU_ITEMS.filter((item) => {
      const categoryOk =
        activeCategory === 'all' || item.category === activeCategory;
      const dietaryOk =
        dietaryFilter === 'all' || item.dietary === dietaryFilter;
      return categoryOk && dietaryOk;
    });
  }, [activeCategory, dietaryFilter]);

  const whatsappHref = buildWhatsAppHref(
    restaurant.whatsapp.numberE164Digits,
    restaurant.whatsapp.defaultMessage,
  );

  return (
    <section
      id="menu"
      aria-labelledby="menu-heading"
      className="bg-[#FFFEFA] py-14 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            headingId="menu-heading"
            eyebrow="Our Menu"
            tamilEyebrow="நமது உணவு வகைகள்"
            title="Fresh Tamil Nadu Meals, Biryani, Grill & Coffee"
            description="Explore dishes featured on the Aachi Mess & Aachi Hot King signboard along with South Indian filter coffee and tea. Final prices are confirmed directly via phone or WhatsApp."
          />

          <motion.a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={shouldReduceMotion ? undefined : { y: -2 }}
            whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
            className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 self-start rounded-full border border-[#B7472A] bg-[#FFF5E9] px-5 py-2.5 text-sm font-semibold text-[#B7472A] transition-colors hover:bg-[#B7472A] hover:text-[#FFFEFA] md:self-auto"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>Ask Today&apos;s Menu</span>
          </motion.a>
        </div>

        <div className="mt-8 rounded-2xl border border-[#E8DDD0] bg-[#FFF5E9]/60 p-4 sm:p-5">
          <MenuFilter
            categories={MENU_CATEGORIES}
            activeCategory={activeCategory}
            onSelectCategory={onSelectCategory}
            dietaryFilter={dietaryFilter}
            onSelectDietary={onSelectDietary}
            itemCounts={itemCounts}
          />
        </div>

        <div id="menu-results" className="mt-8" aria-live="polite">
          {filteredItems.length > 0 ? (
            <motion.div
              key={`${activeCategory}-${dietaryFilter}`}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.22, ease: 'easeOut' }}
              className="grid grid-cols-1 gap-x-6 gap-y-9 sm:grid-cols-2 lg:grid-cols-3"
            >
              {filteredItems.map((item) => (
                <MenuCard key={item.id} item={item} />
              ))}
            </motion.div>
          ) : (
            <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-[#E8DDD0] bg-[#FFF5E9]/50 px-6 py-14 text-center">
              <UtensilsCrossed
                className="h-10 w-10 text-[#B7472A]"
                aria-hidden="true"
              />
              <h3 className="mt-4 font-display text-xl font-semibold text-[#29211D]">
                No dishes listed in this filter yet
              </h3>
              <p className="mt-2 max-w-md text-sm text-[#5C514B]">
                This category is ready for confirmation with the restaurant owner. You can view all available dishes or ask on WhatsApp for today&apos;s counter specials.
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    onSelectCategory('all');
                    onSelectDietary('all');
                  }}
                  className="inline-flex min-h-12 items-center gap-2 rounded-full bg-[#B7472A] px-5 py-2.5 text-sm font-semibold text-[#FFFEFA] hover:bg-[#97371E]"
                >
                  <RotateCcw className="h-4 w-4" aria-hidden="true" />
                  <span>Show All Items</span>
                </button>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-12 items-center gap-2 rounded-full border border-[#E8DDD0] bg-[#FFFEFA] px-5 py-2.5 text-sm font-semibold text-[#29211D] hover:border-[#B7472A]"
                >
                  <MessageCircle className="h-4 w-4 text-[#B7472A]" aria-hidden="true" />
                  <span>Check on WhatsApp</span>
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
