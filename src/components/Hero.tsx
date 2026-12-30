import { motion } from 'framer-motion';
import { ArrowDownRight, Clock, IndianRupee, MapPin, Navigation, Utensils } from 'lucide-react';
import { restaurant } from '../data/restaurant';
import { OptimizedImage } from './OptimizedImage';

export function Hero() {
  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden bg-[#FFFEFA] pt-6 pb-10 sm:pt-10 sm:pb-14 lg:pt-14 lg:pb-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Copy Column */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
            className="flex flex-col items-start lg:col-span-6"
          >
            {/* Traditional Tamil Culture Accent Pill */}
            <div className="mb-4 inline-flex flex-wrap items-center gap-2 rounded-full border border-[#E8DDD0] bg-[#FFF5E9] px-3.5 py-1.5 text-xs font-semibold text-[#29211D]">
              <span
                aria-hidden="true"
                className="h-2 w-2 rounded-full bg-[#1F7A4C]"
              />
              <span lang="ta" className="font-tamil text-[#B7472A]">
                {restaurant.tamilName} A/c
              </span>
              <span aria-hidden="true" className="text-[#E7A33E]">
                ·
              </span>
              <span>{restaurant.subBrandName}</span>
            </div>

            <h1
              id="hero-heading"
              className="font-display text-3xl leading-[1.12] font-bold tracking-tight text-[#29211D] sm:text-4xl lg:text-[2.9rem]"
            >
              {restaurant.hero.headline}
            </h1>

            <p
              lang="ta"
              className="mt-2 font-tamil text-sm font-medium text-[#B7472A] sm:text-base"
            >
              {restaurant.tamilTagline}
            </p>

            <p className="mt-4 max-w-xl text-base leading-relaxed text-[#5C514B] sm:text-lg">
              {restaurant.hero.description}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-6 flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center">
              <a
                href="#menu"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#B7472A] px-6 py-3 text-base font-semibold text-[#FFFEFA] shadow-sm transition-all duration-150 hover:bg-[#97371E] active:scale-[0.98]"
              >
                <span>{restaurant.hero.primaryCtaLabel}</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={restaurant.maps.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-[#E8DDD0] bg-[#FFF5E9] px-6 py-3 text-base font-semibold text-[#29211D] transition-all duration-150 hover:border-[#B7472A] hover:text-[#B7472A] active:scale-[0.98]"
              >
                <Navigation className="h-4 w-4 text-[#B7472A]" aria-hidden="true" />
                <span>{restaurant.hero.secondaryCtaLabel}</span>
              </a>
            </div>

            {/* Compact Verified/Provisional Attributes */}
            <dl className="mt-6 grid w-full grid-cols-1 gap-2.5 border-t border-[#E8DDD0] pt-5 text-sm sm:grid-cols-2">
              <div className="flex items-start gap-2.5">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#B7472A]"
                  aria-hidden="true"
                />
                <div>
                  <dt className="sr-only">Location</dt>
                  <dd className="font-medium text-[#29211D]">
                    {restaurant.address.street}, {restaurant.address.city}
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <Clock
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#B7472A]"
                  aria-hidden="true"
                />
                <div>
                  <dt className="sr-only">Hours</dt>
                  <dd className="font-medium text-[#29211D]">
                    Closes 10:30 PM <span className="text-xs text-[#5C514B]">(confirm hours)</span>
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <Utensils
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#B7472A]"
                  aria-hidden="true"
                />
                <div>
                  <dt className="sr-only">Dining style</dt>
                  <dd className="font-medium text-[#29211D]">
                    Veg &amp; Non-Veg · A/c Dining
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <IndianRupee
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#B7472A]"
                  aria-hidden="true"
                />
                <div>
                  <dt className="sr-only">Price indication</dt>
                  <dd className="font-medium text-[#29211D]">
                    ₹1–₹200 per person <span className="text-xs text-[#5C514B]">(listing)</span>
                  </dd>
                </div>
              </div>
            </dl>
          </motion.div>

          {/* Right Food Imagery Column */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
            className="relative lg:col-span-6"
          >
            <div className="relative overflow-hidden rounded-3xl border border-[#E8DDD0] bg-[#FFF5E9] p-2 shadow-md sm:p-3">
              <OptimizedImage
                imageKey="hero-biryani"
                alt="Steaming South Indian style chicken biryani served in a brass bowl on a banana leaf with egg, raita, and salna"
                priority
                className="rounded-2xl"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />

              {/* Caption / Banana Leaf Tag */}
              <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 px-2 pb-1 text-xs text-[#5C514B]">
                <span className="font-medium text-[#29211D]">
                  Tamil Nadu Meals, Biryani, Parotta &amp; Grill
                </span>
                <span className="rounded-full bg-[#FFFEFA] px-2.5 py-0.5 text-[11px] font-medium text-[#5C514B] border border-[#E8DDD0]">
                  Demo dish preview
                </span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Kolam-inspired decorative divider */}
        <div className="kolam-divider mt-10 w-full" aria-hidden="true" />
      </div>
    </section>
  );
}
