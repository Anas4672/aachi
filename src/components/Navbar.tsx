import { Menu, Phone, X } from 'lucide-react';
import { restaurant } from '../data/restaurant';
import { buildTelHref, buildWhatsAppHref } from '../lib/format';
import { MobileMenu } from './MobileMenu';

export interface NavLinkItem {
  label: string;
  href: string;
}

const NAV_LINKS: NavLinkItem[] = [
  { label: 'Home', href: '#home' },
  { label: 'Menu', href: '#menu' },
  { label: 'Our Story', href: '#story' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Location', href: '#location' },
];

interface NavbarProps {
  mobileMenuOpen: boolean;
  onToggleMobileMenu: () => void;
  onCloseMobileMenu: () => void;
}

export function Navbar({
  mobileMenuOpen,
  onToggleMobileMenu,
  onCloseMobileMenu,
}: NavbarProps) {
  const whatsappHref = buildWhatsAppHref(
    restaurant.whatsapp.numberE164Digits,
    restaurant.whatsapp.defaultMessage,
  );
  const telHref = buildTelHref(restaurant.phone.e164);

  return (
    <header className="sticky top-0 z-40 border-b border-[#E8DDD0] bg-[#FFFEFA]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:h-18 sm:px-6 lg:px-8">
        {/* Brand Crest with Sri Murugan Emblem */}
        <a
          href="#home"
          className="group flex min-h-12 items-center gap-2.5 rounded-lg pr-2"
        >
          <picture className="h-11 w-11 shrink-0 overflow-hidden rounded-full border-2 border-[#E7A33E] bg-[#FFF5E9] shadow-xs transition-transform duration-200 group-hover:scale-105">
            <source srcSet="/images/murugan-logo.webp" type="image/webp" />
            <img
              src="/images/murugan-logo.jpg"
              alt="Sri Murugan emblem for Aachi Mess"
              width={44}
              height={44}
              decoding="async"
              className="h-full w-full object-cover"
            />
          </picture>
          <span className="flex flex-col leading-tight">
            <span className="font-display text-lg font-bold tracking-tight text-[#29211D] sm:text-xl">
              {restaurant.name}
            </span>
            <span
              lang="ta"
              className="font-tamil text-[11px] font-medium text-[#5C514B]"
            >
              {restaurant.tamilName} A/c · Chinnasalem
            </span>
          </span>
        </a>

        {/* Desktop Links */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-lg px-3 py-2 text-sm font-medium text-[#29211D] transition-colors duration-150 hover:bg-[#FFF5E9] hover:text-[#B7472A]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Desktop Actions + Mobile Menu Button */}
        <div className="flex items-center gap-2">
          <a
            href={telHref}
            className="hidden min-h-11 items-center gap-1.5 rounded-full border border-[#E8DDD0] bg-[#FFF5E9] px-3.5 py-2 text-sm font-semibold text-[#29211D] transition-colors duration-150 hover:border-[#B7472A] hover:text-[#B7472A] sm:inline-flex"
          >
            <Phone className="h-4 w-4 text-[#B7472A]" aria-hidden="true" />
            <span>Call</span>
          </a>

          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden min-h-11 items-center justify-center rounded-full bg-[#B7472A] px-4 py-2 text-sm font-semibold text-[#FFFEFA] shadow-xs transition-colors duration-150 hover:bg-[#97371E] sm:inline-flex"
          >
            Order Now
          </a>

          <button
            type="button"
            onClick={onToggleMobileMenu}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-[#E8DDD0] bg-[#FFF5E9] text-[#29211D] transition-colors duration-150 hover:border-[#B7472A] lg:hidden"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      <MobileMenu
        isOpen={mobileMenuOpen}
        links={NAV_LINKS}
        whatsappHref={whatsappHref}
        telHref={telHref}
        onClose={onCloseMobileMenu}
      />
    </header>
  );
}
