import { motion } from 'framer-motion';
import { ArrowDownRight, Clock, IndianRupee, MapPin, Navigation } from 'lucide-react';
import { restaurant } from '../data/restaurant';
import { HalalBadge } from './HalalBadge';

export function Hero() {
  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden bg-[#FFFEFA] pt-8 pb-12 sm:pt-12 sm:pb-16 lg:pt-16 lg:pb-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Minimalist Editorial Copy */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
            className="flex flex-col items-start lg:col-span-6"
          >
            <div className="mb-5 flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-2 rounded-full bg-[#FFF5E9] px-3.5 py-1.5 text-xs font-semibold text-[#29211D]">
                <span lang="ta" className="font-tamil text-[#B7472A]">
                  {restaurant.tamilName} A/c
                </span>
                <span aria-hidden="true" className="text-[#E7A33E]">
                  ·
                </span>
                <span>{restaurant.subBrandName}</span>
              </span>
              <HalalBadge compact />
            </div>

            <h1
              id="hero-heading"
              className="font-display text-3xl leading-[1.08] font-bold tracking-tight text-[#29211D] sm:text-5xl lg:text-[3.25rem]"
            >
              {restaurant.hero.headline}
            </h1>

            <p
              lang="ta"
              className="mt-3 font-tamil text-sm font-medium text-[#B7472A] sm:text-base"
            >
              {restaurant.tamilTagline}
            </p>

            <p className="mt-4 max-w-lg text-base leading-relaxed text-[#5C514B] sm:text-lg">
              {restaurant.hero.description}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-7 flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center">
              <a
                href="#menu"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#B7472A] px-7 py-3 text-base font-semibold text-[#FFFEFA] shadow-sm transition-all duration-150 hover:bg-[#97371E] active:scale-[0.98]"
              >
                <span>{restaurant.hero.primaryCtaLabel}</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={restaurant.maps.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-5 py-3 text-base font-semibold text-[#29211D] transition-colors duration-150 hover:bg-[#FFF5E9] hover:text-[#B7472A]"
              >
                <Navigation className="h-4 w-4 text-[#B7472A]" aria-hidden="true" />
                <span>{restaurant.hero.secondaryCtaLabel}</span>
              </a>
            </div>

            {/* Minimalist Attribute Line */}
            <dl className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-[#E8DDD0] pt-5 text-xs font-medium text-[#5C514B] sm:text-sm">
              <div className="inline-flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-[#B7472A]" aria-hidden="true" />
                <dt className="sr-only">Address</dt>
                <dd>{restaurant.address.street}, {restaurant.address.city}</dd>
              </div>
              <div className="inline-flex items-center gap-1.5">
                <Clock className="h-4 w-4 text-[#B7472A]" aria-hidden="true" />
                <dt className="sr-only">Closing time</dt>
                <dd>Closes 10:30 PM</dd>
              </div>
              <div className="inline-flex items-center gap-1.5">
                <IndianRupee className="h-4 w-4 text-[#B7472A]" aria-hidden="true" />
                <dt className="sr-only">Price indication</dt>
                <dd>₹1–₹200 / person</dd>
              </div>
            </dl>
          </motion.div>

          {/* Right Column: Unboxed Organic Cutout Composition (Biryani + Parotta) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
            className="relative mx-auto w-full max-w-lg lg:col-span-6 lg:max-w-none"
          >
            {/* Subtle soft ambient backdrop glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-6 right-4 h-72 w-72 rounded-full bg-[#FFF5E9] blur-2xl sm:h-96 sm:w-96"
            />

            <div className="relative pb-10 sm:pb-12">
              {/* Primary Organic Cutout: Chicken Biryani */}
              <picture className="block aspect-[4/3] w-full overflow-hidden rounded-[44%_56%_52%_48%/38%_46%_54%_62%] shadow-xl">
                <source
                  srcSet="/images/hero-biryani.webp"
                  type="image/webp"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <img
                  src="/images/hero-biryani.jpg"
                  alt="Steaming South Indian chicken biryani served in a brass handi with boiled egg, raita, and salna"
                  width={1408}
                  height={792}
                  loading="eager"
                  decoding="sync"
                  fetchPriority="high"
                  className="h-full w-full object-cover"
                />
              </picture>

              {/* Floating Circular Cutout Medallion: Parotta & Salna */}
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.12, ease: 'easeOut' }}
                className="absolute -bottom-1 left-2 h-32 w-32 overflow-hidden rounded-full ring-6 ring-[#FFFEFA] shadow-xl sm:left-4 sm:h-42 sm:w-42"
              >
                <picture className="block h-full w-full">
                  <source srcSet="/images/parotta-salna.webp" type="image/webp" />
                  <img
                    src="/images/parotta-salna.jpg"
                    alt="Flaky layered Tamil Nadu parotta served on a banana leaf with spicy mutton salna and chukka"
                    width={1200}
                    height={900}
                    loading="eager"
                    decoding="async"
                    className="h-full w-full object-cover"
                  />
                </picture>
              </motion.div>

              {/* Floating Minimal Dish Tag */}
              <div className="absolute right-3 bottom-3 rounded-full bg-[#FFFEFA]/95 px-4 py-2 text-xs font-semibold text-[#29211D] shadow-md backdrop-blur-xs sm:right-6">
                <span className="text-[#B7472A]">Biryani</span> · Parotta · Grill
              </div>
            </div>
          </motion.div>
        </div>

        {/* Kolam-inspired decorative hairline */}
        <div className="kolam-divider mt-10 w-full" aria-hidden="true" />
      </div>
    </section>
  );
}
