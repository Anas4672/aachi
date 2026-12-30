import { MapPin, MessageCircle, Phone } from 'lucide-react';
import { restaurant } from '../data/restaurant';
import { buildTelHref, buildWhatsAppHref } from '../lib/format';

export function Footer() {
  const currentYear = new Date().getFullYear();
  const telHref = buildTelHref(restaurant.phone.e164);
  const whatsappHref = buildWhatsAppHref(
    restaurant.whatsapp.numberE164Digits,
    restaurant.whatsapp.defaultMessage,
  );

  return (
    <footer className="border-t border-[#E8DDD0] bg-[#FFF5E9] pb-24 text-[#29211D] sm:pb-12">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="space-y-3 lg:col-span-2">
            <div className="flex items-center gap-2.5">
              <picture className="h-10 w-10 shrink-0 overflow-hidden rounded-full border-2 border-[#E7A33E] bg-[#FFFEFA]">
                <source srcSet="/images/murugan-logo.webp" type="image/webp" />
                <img
                  src="/images/murugan-logo.jpg"
                  alt="Sri Murugan emblem for Aachi Mess"
                  width={40}
                  height={40}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              </picture>
              <div>
                <p className="font-display text-lg font-bold text-[#29211D]">
                  {restaurant.name} · <span lang="ta" className="font-tamil">{restaurant.tamilName}</span>
                </p>
                <p className="text-xs text-[#5C514B]">{restaurant.tagline}</p>
              </div>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[#5C514B]">
              Serving South Indian tiffin, traditional meals, biryani, parotta, and freshly grilled chicken along Salem Main Road in Chinnasalem.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h2 className="text-xs font-semibold uppercase tracking-wider text-[#5C514B]">
              Explore
            </h2>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <a href="#home" className="hover:text-[#B7472A]">
                  Home
                </a>
              </li>
              <li>
                <a href="#menu" className="hover:text-[#B7472A]">
                  Menu
                </a>
              </li>
              <li>
                <a href="#story" className="hover:text-[#B7472A]">
                  Our Story
                </a>
              </li>
              <li>
                <a href="#gallery" className="hover:text-[#B7472A]">
                  Gallery
                </a>
              </li>
              <li>
                <a href="#reviews" className="hover:text-[#B7472A]">
                  Reviews
                </a>
              </li>
              <li>
                <a href="#location" className="hover:text-[#B7472A]">
                  Location &amp; Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h2 className="text-xs font-semibold uppercase tracking-wider text-[#5C514B]">
              Contact &amp; Visit
            </h2>
            <ul className="mt-3 space-y-2.5 text-sm text-[#5C514B]">
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#B7472A]" aria-hidden="true" />
                <span>{restaurant.address.fullFormatted}</span>
              </li>
              <li>
                <a
                  href={telHref}
                  className="inline-flex items-center gap-2 font-medium text-[#29211D] hover:text-[#B7472A]"
                >
                  <Phone className="h-4 w-4 text-[#B7472A]" aria-hidden="true" />
                  <span>{restaurant.phone.display}</span>
                </a>
              </li>
              <li>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 font-medium text-[#29211D] hover:text-[#B7472A]"
                >
                  <MessageCircle className="h-4 w-4 text-[#B7472A]" aria-hidden="true" />
                  <span>WhatsApp Inquiry</span>
                </a>
              </li>
              <li className="text-xs">
                Hours: {restaurant.hours.summary}
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-[#E8DDD0] pt-6 text-xs text-[#5C514B] sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {currentYear} {restaurant.name} ({restaurant.tamilName}). Demo site prepared for client review — verify menu prices, phone, and hours before launch.
          </p>
          <p>
            Static site — no cookies or personal data stored on this page.
          </p>
        </div>
      </div>
    </footer>
  );
}
