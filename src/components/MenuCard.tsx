import { motion } from 'framer-motion';
import { Flame, MessageCircle } from 'lucide-react';
import type { MenuItem } from '../data/menu';
import { restaurant } from '../data/restaurant';
import {
  buildDishWhatsAppMessage,
  buildWhatsAppHref,
  formatInr,
} from '../lib/format';
import { OptimizedImage } from './OptimizedImage';

interface MenuCardProps {
  item: MenuItem;
}

const SPICE_LABELS: Record<NonNullable<MenuItem['spiceLevel']>, string> = {
  mild: 'Mild Spice',
  medium: 'Medium Spice',
  spicy: 'Spicy',
};

export function MenuCard({ item }: MenuCardProps) {
  const isVeg = item.dietary === 'veg';
  const whatsappHref = buildWhatsAppHref(
    restaurant.whatsapp.numberE164Digits,
    buildDishWhatsAppMessage(restaurant.name, item.name),
  );

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 6 }}
      transition={{ duration: 0.2, ease: 'easeOut' }}
      className="group flex h-full flex-col"
    >
      {/* Full-Frame Unboxed Photo */}
      <div className="relative overflow-hidden rounded-2xl shadow-sm">
        <OptimizedImage
          imageKey={item.imageKey}
          alt={item.imageAlt}
          imgClassName="transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />

        {/* Dietary Label (Shape + Text, never colour alone) */}
        <div className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-[#FFFEFA]/92 px-2.5 py-1 text-xs font-semibold text-[#29211D] shadow-xs backdrop-blur-xs">
          <span
            aria-hidden="true"
            className={`flex h-3.5 w-3.5 items-center justify-center rounded-xs border ${
              isVeg ? 'border-[#1F7A4C]' : 'border-[#B7472A]'
            }`}
          >
            <span
              className={`h-1.5 w-1.5 rounded-full ${
                isVeg ? 'bg-[#1F7A4C]' : 'bg-[#B7472A]'
              }`}
            />
          </span>
          <span>{isVeg ? 'Veg' : 'Non-Veg'}</span>
        </div>

        {!item.isConfirmedDish && (
          <span className="absolute top-3 right-3 rounded-full bg-[#FFFEFA]/92 px-2.5 py-1 text-[11px] font-semibold text-[#5C514B] backdrop-blur-xs">
            Suggested Item
          </span>
        )}
      </div>

      {/* Clean Editorial Content Below Image (No Heavy Box Wrapper) */}
      <div className="flex flex-1 flex-col pt-3.5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="font-display text-lg font-semibold leading-snug text-[#29211D]">
              {item.name}
            </h3>
            {item.tamilName && (
              <p
                lang="ta"
                className="font-tamil text-xs font-medium text-[#5C514B]"
              >
                {item.tamilName}
              </p>
            )}
          </div>

          <div className="shrink-0 text-right">
            <span className="text-lg font-bold text-[#B7472A]">
              {formatInr(item.priceInr)}
            </span>
            <span className="block text-[11px] font-medium text-[#5C514B]">
              {item.priceUnit ?? (item.isDemoPrice ? 'Demo price' : 'Current price')}
            </span>
          </div>
        </div>

        <p className="mt-2 flex-1 text-sm leading-relaxed text-[#5C514B]">
          {item.description}
        </p>

        {/* Spice, Allergen & Direct WhatsApp Action */}
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-[#E8DDD0] pt-3">
          <div className="flex flex-wrap items-center gap-1.5 text-xs text-[#5C514B]">
            {item.spiceLevel && (
              <span className="inline-flex items-center gap-1 rounded-full bg-[#FFF5E9] px-2.5 py-1 font-medium text-[#29211D]">
                <Flame
                  className={`h-3.5 w-3.5 ${
                    item.spiceLevel === 'spicy'
                      ? 'text-[#B7472A]'
                      : 'text-[#E7A33E]'
                  }`}
                  aria-hidden="true"
                />
                <span>{SPICE_LABELS[item.spiceLevel]}</span>
              </span>
            )}
            {item.allergenNote && (
              <span className="text-[11px] text-[#5C514B]">
                · {item.allergenNote}
              </span>
            )}
          </div>

          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-10 items-center gap-1.5 rounded-full bg-[#FFF5E9] px-3.5 py-1.5 text-xs font-semibold text-[#B7472A] transition-colors duration-150 hover:bg-[#B7472A] hover:text-[#FFFEFA]"
          >
            <MessageCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>WhatsApp</span>
          </a>
        </div>
      </div>
    </motion.article>
  );
}
