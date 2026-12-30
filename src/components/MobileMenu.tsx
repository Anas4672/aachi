import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { MapPin, MessageCircle, Phone } from 'lucide-react';
import { restaurant } from '../data/restaurant';
import type { NavLinkItem } from './Navbar';

interface MobileMenuProps {
  isOpen: boolean;
  links: NavLinkItem[];
  whatsappHref: string;
  telHref: string;
  onClose: () => void;
}

export function MobileMenu({
  isOpen,
  links,
  whatsappHref,
  telHref,
  onClose,
}: MobileMenuProps) {
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          id="mobile-navigation-drawer"
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.2, ease: 'easeOut' }}
          className="overflow-hidden border-t border-[#E8DDD0] bg-[#FFFEFA] lg:hidden"
        >
          <nav
            aria-label="Mobile navigation"
            className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-4 sm:px-6"
          >
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={onClose}
                className="flex min-h-12 items-center rounded-xl px-3.5 text-base font-medium text-[#29211D] transition-colors hover:bg-[#FFF5E9] hover:text-[#B7472A]"
              >
                {link.label}
              </a>
            ))}

            <div className="mt-3 grid grid-cols-1 gap-2.5 border-t border-[#E8DDD0] pt-4 sm:grid-cols-2">
              <a
                href={telHref}
                onClick={onClose}
                className="flex min-h-12 items-center justify-center gap-2 rounded-xl border border-[#E8DDD0] bg-[#FFF5E9] px-4 py-3 text-sm font-semibold text-[#29211D]"
              >
                <Phone className="h-4 w-4 text-[#B7472A]" aria-hidden="true" />
                <span>Call {restaurant.phone.display}</span>
              </a>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={onClose}
                className="flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#B7472A] px-4 py-3 text-sm font-semibold text-[#FFFEFA]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Order via WhatsApp</span>
              </a>
            </div>

            <a
              href={restaurant.maps.directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={onClose}
              className="mt-1 flex min-h-12 items-center justify-center gap-2 rounded-xl px-4 py-2 text-sm font-medium text-[#5C514B] hover:text-[#B7472A]"
            >
              <MapPin className="h-4 w-4 text-[#B7472A]" aria-hidden="true" />
              <span>{restaurant.address.street}, {restaurant.address.city}</span>
            </a>
          </nav>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
