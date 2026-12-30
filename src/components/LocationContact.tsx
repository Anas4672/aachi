import { useState } from 'react';
import {
  Clock,
  ExternalLink,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
} from 'lucide-react';
import { restaurant } from '../data/restaurant';
import { buildTelHref, buildWhatsAppHref } from '../lib/format';
import { SectionHeading } from './SectionHeading';

export function LocationContact() {
  const [mapLoaded, setMapLoaded] = useState(false);

  const telHref = buildTelHref(restaurant.phone.e164);
  const whatsappHref = buildWhatsAppHref(
    restaurant.whatsapp.numberE164Digits,
    restaurant.whatsapp.defaultMessage,
  );
  const mapEmbedSrc =
    restaurant.maps.embedUrl || restaurant.maps.lightweightEmbedQueryUrl;

  return (
    <section
      id="location"
      aria-labelledby="location-heading"
      className="bg-[#FFFEFA] py-14 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          headingId="location-heading"
          eyebrow="Visit & Order"
          tamilEyebrow="முகவரி & தொடர்பு"
          title="Find Us on Salem Main Road, Chinnasalem"
          description="Drop in for dine-in meals, tiffin, coffee, tea, or evening grill specials, or reach out directly by phone or WhatsApp before your visit."
        />

        <div className="mt-8 grid gap-8 lg:grid-cols-12">
          {/* Contact Details Card */}
          <div className="flex flex-col justify-between gap-6 rounded-3xl border border-[#E8DDD0] bg-[#FFF5E9]/70 p-6 sm:p-8 lg:col-span-5">
            <div className="space-y-5">
              {/* Address */}
              <div className="flex items-start gap-3.5">
                <MapPin
                  className="mt-1 h-5 w-5 shrink-0 text-[#B7472A]"
                  aria-hidden="true"
                />
                <div>
                  <h3 className="text-sm font-semibold uppercase tracking-wider text-[#5C514B]">
                    Address
                  </h3>
                  <p className="mt-1 text-base font-medium text-[#29211D]">
                    {restaurant.address.fullFormatted}
                  </p>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-start gap-3.5">
                <Phone
                  className="mt-1 h-5 w-5 shrink-0 text-[#B7472A]"
                  aria-hidden="true"
                />
                <div>
                  <h3 className="text-sm font-semibold uppercase tracking-wider text-[#5C514B]">
                    Telephone
                  </h3>
                  <a
                    href={telHref}
                    className="mt-1 inline-block text-lg font-bold text-[#B7472A] hover:underline"
                  >
                    {restaurant.phone.display}
                  </a>
                  <p className="mt-1 text-xs text-[#5C514B]">
                    {restaurant.phone.signboardAlternatesNote}
                  </p>
                </div>
              </div>

              {/* Opening Hours */}
              <div className="flex items-start gap-3.5">
                <Clock
                  className="mt-1 h-5 w-5 shrink-0 text-[#B7472A]"
                  aria-hidden="true"
                />
                <div>
                  <h3 className="text-sm font-semibold uppercase tracking-wider text-[#5C514B]">
                    Opening Hours
                  </h3>
                  <ul className="mt-1 space-y-1 text-sm text-[#29211D]">
                    {restaurant.hours.schedule.map((entry) => (
                      <li key={entry.day}>
                        <span className="font-semibold">{entry.day}:</span>{' '}
                        <span>{entry.hours}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-1 text-xs text-[#5C514B]">
                    {restaurant.hours.closingNote}
                  </p>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="grid grid-cols-1 gap-3 border-t border-[#E8DDD0] pt-5 sm:grid-cols-2 lg:grid-cols-1">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#B7472A] px-5 py-3 text-sm font-semibold text-[#FFFEFA] shadow-xs transition-colors hover:bg-[#97371E]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Message on WhatsApp</span>
              </a>

              <div className="grid grid-cols-2 gap-3">
                <a
                  href={telHref}
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-[#E8DDD0] bg-[#FFFEFA] px-4 py-3 text-sm font-semibold text-[#29211D] transition-colors hover:border-[#B7472A] hover:text-[#B7472A]"
                >
                  <Phone className="h-4 w-4 text-[#B7472A]" aria-hidden="true" />
                  <span>Call Now</span>
                </a>

                <a
                  href={restaurant.maps.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-[#E8DDD0] bg-[#FFFEFA] px-4 py-3 text-sm font-semibold text-[#29211D] transition-colors hover:border-[#B7472A] hover:text-[#B7472A]"
                >
                  <Navigation className="h-4 w-4 text-[#B7472A]" aria-hidden="true" />
                  <span>Directions</span>
                </a>
              </div>
            </div>
          </div>

          {/* Click-to-Load Lightweight Map Card */}
          <div className="flex flex-col overflow-hidden rounded-3xl border border-[#E8DDD0] bg-[#FFF5E9]/40 lg:col-span-7">
            {mapLoaded ? (
              <iframe
                title="Google Maps location for Aachi Mess, Chinnasalem"
                src={mapEmbedSrc}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="min-h-[340px] w-full flex-1 border-0 sm:min-h-[420px]"
              />
            ) : (
              <div className="flex min-h-[320px] flex-1 flex-col items-center justify-center gap-4 p-8 text-center sm:min-h-[420px]">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#FFF5E9] border border-[#E8DDD0] text-[#B7472A]">
                  <MapPin className="h-7 w-7" aria-hidden="true" />
                </div>
                <div className="max-w-md space-y-2">
                  <h3 className="font-display text-xl font-semibold text-[#29211D]">
                    Interactive Map Preview
                  </h3>
                  <p className="text-sm text-[#5C514B]">
                    Salem Main Road, Chinnasalem, Tamil Nadu 606201 (Plus Code: {restaurant.address.plusCode}). Load the embedded map on demand to keep initial page loading fast.
                  </p>
                </div>
                <div className="flex flex-wrap items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => setMapLoaded(true)}
                    className="inline-flex min-h-12 items-center gap-2 rounded-full bg-[#29211D] px-5 py-2.5 text-sm font-semibold text-[#FFFEFA] transition-colors hover:bg-[#B7472A]"
                  >
                    <MapPin className="h-4 w-4" aria-hidden="true" />
                    <span>Load Interactive Map</span>
                  </button>
                  <a
                    href={restaurant.maps.directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-12 items-center gap-2 rounded-full border border-[#E8DDD0] bg-[#FFFEFA] px-5 py-2.5 text-sm font-semibold text-[#29211D] hover:border-[#B7472A]"
                  >
                    <span>Open in Google Maps</span>
                    <ExternalLink className="h-4 w-4 text-[#B7472A]" aria-hidden="true" />
                  </a>
                </div>
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#E8DDD0] bg-[#FFFEFA] px-5 py-3 text-xs text-[#5C514B]">
              <span>
                Note: WhatsApp is a direct chat shortcut and does not automatically confirm orders.
              </span>
              <a
                href={restaurant.maps.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#B7472A] hover:underline"
              >
                Get Directions →
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
