import { useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion';
import {
  ArrowDownRight,
  ChevronLeft,
  ChevronRight,
  Clock,
  IndianRupee,
  MapPin,
  Navigation,
} from 'lucide-react';
import { restaurant } from '../data/restaurant';
import { HalalBadge } from './HalalBadge';

const HERO_SLIDES = [
  {
    id: 'biryani',
    label: 'Chicken Biryani',
    tamilLabel: 'சிக்கன் பிரியாணி',
    webpSrc: '/images/hero-biryani.webp',
    jpgSrc: '/images/hero-biryani.jpg',
    alt: 'Steaming South Indian chicken biryani served in a brass handi with boiled egg, raita, and salna on a banana leaf',
  },
  {
    id: 'parotta',
    label: 'Parotta & Salna',
    tamilLabel: 'பரோட்டா & சால்னா',
    webpSrc: '/images/parotta-salna.webp',
    jpgSrc: '/images/parotta-salna.jpg',
    alt: 'Flaky layered Tamil Nadu parotta served on a banana leaf with spicy mutton salna and pepper chukka',
  },
  {
    id: 'meals',
    label: 'Banana Leaf Meals',
    tamilLabel: 'சைவ சாப்பாடு',
    webpSrc: '/images/banana-leaf-meals.webp',
    jpgSrc: '/images/banana-leaf-meals.jpg',
    alt: 'Traditional Tamil Nadu banana-leaf meals served with sambar, kara kuzhambu, rasam, and poriyal',
  },
];

export function Hero() {
  const [slideIndex, setSlideIndex] = useState(0);
  const heroRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '16%']);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.1]);

  const activeSlide = HERO_SLIDES[slideIndex];

  const handleNext = () =>
    setSlideIndex((prev) => (prev + 1) % HERO_SLIDES.length);
  const handlePrev = () =>
    setSlideIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);

  return (
    <section
      ref={heroRef}
      id="home"
      aria-labelledby="hero-heading"
      className="relative flex min-h-[540px] w-full items-end overflow-hidden bg-[#1D1512] py-12 sm:min-h-[76vh] sm:items-center sm:py-16 lg:min-h-[82vh]"
    >
      {/* Full-Bleed Scroll-Reactive Food Background */}
      <motion.div
        style={shouldReduceMotion ? undefined : { y: bgY, scale: bgScale }}
        className="pointer-events-none absolute inset-0"
      >
        <AnimatePresence mode="wait">
          <motion.picture
            key={activeSlide.id}
            initial={{ opacity: 0.35 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0.35 }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
            className="block h-full w-full"
          >
            <source srcSet={activeSlide.webpSrc} type="image/webp" sizes="100vw" />
            <img
              src={activeSlide.jpgSrc}
              alt={activeSlide.alt}
              width={1408}
              height={792}
              loading="eager"
              decoding="sync"
              fetchPriority="high"
              className="h-full w-full object-cover object-center"
            />
          </motion.picture>
        </AnimatePresence>

        {/* Rich editorial contrast scrim so typography remains effortlessly readable */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#1A120E]/92 via-[#1A120E]/58 to-[#1A120E]/35"
        />
      </motion.div>

      {/* Foreground Editorial Typography */}
      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          {/* Sri Murugan Emblem + Brand Lockup + Halal */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
            className="mb-5 flex flex-wrap items-center gap-2.5"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-[#FFFEFA]/25 bg-[#FFFEFA]/12 px-3.5 py-1.5 text-xs font-semibold text-[#FFFEFA] backdrop-blur-sm">
              <span lang="ta" className="font-tamil text-[#E7A33E]">
                {restaurant.tamilName} A/c
              </span>
              <span aria-hidden="true" className="text-[#FFFEFA]/50">
                ·
              </span>
              <span>{restaurant.subBrandName}</span>
            </span>

            <span className="rounded-full bg-[#FFFEFA]/95 shadow-xs">
              <HalalBadge compact />
            </span>
          </motion.div>

          <motion.h1
            id="hero-heading"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.05, ease: 'easeOut' }}
            className="font-display text-3xl leading-[1.08] font-bold tracking-tight text-[#FFFEFA] sm:text-5xl lg:text-[3.5rem]"
          >
            {restaurant.hero.headline}
          </motion.h1>

          <motion.p
            lang="ta"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1, ease: 'easeOut' }}
            className="mt-3 font-tamil text-sm font-medium text-[#E7A33E] sm:text-base"
          >
            {restaurant.tamilTagline}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.14, ease: 'easeOut' }}
            className="mt-4 max-w-xl text-base leading-relaxed text-[#FFF5E9]/90 sm:text-lg"
          >
            {restaurant.hero.description}
          </motion.p>

          {/* Primary & Secondary CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.18, ease: 'easeOut' }}
            className="mt-7 flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center"
          >
            <a
              href="#menu"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#B7472A] px-7 py-3 text-base font-semibold text-[#FFFEFA] shadow-md transition-all duration-150 hover:bg-[#97371E] active:scale-[0.98]"
            >
              <span>{restaurant.hero.primaryCtaLabel}</span>
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href={restaurant.maps.directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-[#FFFEFA]/30 bg-[#FFFEFA]/12 px-6 py-3 text-base font-semibold text-[#FFFEFA] backdrop-blur-sm transition-all duration-150 hover:bg-[#FFFEFA] hover:text-[#29211D]"
            >
              <Navigation className="h-4 w-4 text-[#E7A33E]" aria-hidden="true" />
              <span>{restaurant.hero.secondaryCtaLabel}</span>
            </a>
          </motion.div>

          {/* Minimalist Attribute Row + Slide Switcher */}
          <div className="mt-8 flex flex-col gap-4 border-t border-[#FFFEFA]/20 pt-5 sm:flex-row sm:items-center sm:justify-between">
            <dl className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-[#FFF5E9]/90 sm:text-sm">
              <div className="inline-flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-[#E7A33E]" aria-hidden="true" />
                <dt className="sr-only">Address</dt>
                <dd>{restaurant.address.street}, {restaurant.address.city}</dd>
              </div>
              <div className="inline-flex items-center gap-1.5">
                <Clock className="h-4 w-4 text-[#E7A33E]" aria-hidden="true" />
                <dt className="sr-only">Closing time</dt>
                <dd>Closes 10:30 PM</dd>
              </div>
              <div className="inline-flex items-center gap-1.5">
                <IndianRupee className="h-4 w-4 text-[#E7A33E]" aria-hidden="true" />
                <dt className="sr-only">Price indication</dt>
                <dd>₹1–₹200 / person</dd>
              </div>
            </dl>

            {/* Interactive Hero Dish Backdrop Switcher */}
            <div className="inline-flex items-center gap-2 self-start rounded-full border border-[#FFFEFA]/20 bg-[#1A120E]/60 px-2 py-1 backdrop-blur-sm sm:self-auto">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous featured dish"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full text-[#FFFEFA] transition-colors hover:bg-[#FFFEFA]/15"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <span className="min-w-28 text-center text-xs font-semibold text-[#FFF5E9]">
                {activeSlide.label}
              </span>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next featured dish"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full text-[#FFFEFA] transition-colors hover:bg-[#FFFEFA]/15"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
