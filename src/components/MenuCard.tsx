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
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#E8DDD0] bg-[#FFFEFA] shadow-2xs transition-shadow duration-200 hover:shadow-md"
    >
      {/* Food Photo */}
      <div className="relative">
        <OptimizedImage
          imageKey={item.imageKey}
          alt={item.imageAlt}
          imgClassName="transition-transform duration-300 group-hover:scale-[1.03]"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />

        {/* Dietary Label (Shape + Text, never colour alone) */}
        <div className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full border border-[#E8DDD0] bg-[#FFFEFA]/95 px-2.5 py-1 text-xs font-semibold text-[#29211D] shadow-xs">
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
          <span className="absolute top-3 right-3 rounded-full bg-[#FFF5E9]/95 px-2.5 py-1 text-[11px] font-semibold text-[#5C514B] border border-[#E8DDD0]">
            Suggested Item
          </span>
        )}
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-4 sm:p-5">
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

        <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#5C514B]">
          {item.description}
        </p>

        {/* Spice & Allergen Metadata */}
        {(item.spiceLevel || item.allergenNote) && (
          <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-[#5C514B]">
            {item.spiceLevel && (
              <span className="inline-flex items-center gap-1 rounded-md bg-[#FFF5E9] px-2 py-1 font-medium text-[#29211D]">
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
              <span className="rounded-md border border-[#E8DDD0] px-2 py-1 text-[11px] text-[#5C514B]">
                {item.allergenNote}
              </span>
            )}
          </div>
        )}

        {/* WhatsApp Inquiry Action */}
        <div className="mt-4 border-t border-[#E8DDD0] pt-3">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl border border-[#E8DDD0] bg-[#FFF5E9] px-3.5 py-2 text-sm font-semibold text-[#29211D] transition-colors duration-150 hover:border-[#B7472A] hover:bg-[#B7472A] hover:text-[#FFFEFA]"
          >
            <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Ask / Order via WhatsApp</span>
          </a>
        </div>
      </div>
    </motion.article>
  );
}
