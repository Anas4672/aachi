import { MessageCircle, Phone, Utensils } from 'lucide-react';
import { restaurant } from '../data/restaurant';
import { buildTelHref, buildWhatsAppHref } from '../lib/format';

export function MobileActionBar() {
  const telHref = buildTelHref(restaurant.phone.e164);
  const whatsappHref = buildWhatsAppHref(
    restaurant.whatsapp.numberE164Digits,
    restaurant.whatsapp.defaultMessage,
  );

  return (
    <nav
      aria-label="Quick actions"
      className="fixed inset-x-0 bottom-0 z-30 border-t border-[#E8DDD0] bg-[#FFFEFA]/95 px-3 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] backdrop-blur-sm sm:hidden"
    >
      <div className="mx-auto grid max-w-md grid-cols-3 gap-2">
        <a
          href="#menu"
          className="inline-flex min-h-12 items-center justify-center gap-1.5 rounded-xl border border-[#E8DDD0] bg-[#FFF5E9] px-2 text-xs font-semibold text-[#29211D]"
        >
          <Utensils className="h-4 w-4 text-[#B7472A]" aria-hidden="true" />
          <span>Menu</span>
        </a>

        <a
          href={telHref}
          className="inline-flex min-h-12 items-center justify-center gap-1.5 rounded-xl border border-[#E8DDD0] bg-[#FFF5E9] px-2 text-xs font-semibold text-[#29211D]"
        >
          <Phone className="h-4 w-4 text-[#B7472A]" aria-hidden="true" />
          <span>Call</span>
        </a>

        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-12 items-center justify-center gap-1.5 rounded-xl bg-[#B7472A] px-2 text-xs font-semibold text-[#FFFEFA]"
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          <span>WhatsApp</span>
        </a>
      </div>
    </nav>
  );
}
