import { useEffect, useRef, useState } from 'react';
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
import type { MenuCategoryId } from '../data/menu';
import { restaurant } from '../data/restaurant';
import { HalalBadge } from './HalalBadge';

interface HeroSlide {
  id: string;
  label: string;
  categoryId: MenuCategoryId;
  webpSrcSet: string;
  jpgSrc: string;
  width: number;
  height: number;
  alt: string;
}

const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'biryani',
    label: 'Chicken Biryani',
    categoryId: 'biryani-rice',
    webpSrcSet: '/images/hero-biryani-800.webp 800w, /images/hero-biryani.webp 1280w',
    jpgSrc: '/images/hero-biryani.jpg',
    width: 1280,
    height: 720,
    alt: 'Steaming South Indian chicken biryani served in a brass handi with boiled egg, raita, and salna on a banana leaf',
  },
  {
    id: 'parotta',
    label: 'Parotta & Salna',
    categoryId: 'tiffin-parotta',
    webpSrcSet: '/images/parotta-salna-800.webp 800w, /images/parotta-salna.webp 1080w',
    jpgSrc: '/images/parotta-salna.jpg',
    width: 1080,
    height: 810,
    alt: 'Flaky layered Tamil Nadu parotta served on a banana leaf with spicy mutton salna and pepper chukka',
  },
  {
    id: 'meals',
    label: 'Banana Leaf Meals',
    categoryId: 'signature-meals',
    webpSrcSet: '/images/banana-leaf-meals-800.webp 800w, /images/banana-leaf-meals.webp 1080w',
    jpgSrc: '/images/banana-leaf-meals.jpg',
    width: 1080,
    height: 810,
    alt: 'Traditional Tamil Nadu banana-leaf meals served with sambar, kara kuzhambu, rasam, and poriyal',
  },
  {
    id: 'chicken-65',
    label: 'Crispy Chicken 65',
    categoryId: 'starters',
    webpSrcSet: '/images/chicken-65-800.webp 800w, /images/chicken-65.webp 1080w',
    jpgSrc: '/images/chicken-65.jpg',
    width: 1080,
    height: 810,
    alt: 'Crispy deep-red Tamil Nadu style Chicken 65 garnished with curry leaves and green chillies',
  },
  {
    id: 'grill-chicken',
    label: 'Grill & Tikka',
    categoryId: 'grill-tandoori',
    webpSrcSet: '/images/chicken-tikka-800.webp 800w, /images/chicken-tikka.webp 1080w',
    jpgSrc: '/images/chicken-tikka.jpg',
    width: 1080,
    height: 810,
    alt: 'Smoky roasted chicken tikka pieces garnished with fresh coriander and lemon wedges',
  },
  {
    id: 'idli-dosa',
    label: 'Idli & Masala Dosa',
    categoryId: 'tiffin-parotta',
    webpSrcSet: '/images/idli-dosa-tiffin-800.webp 800w, /images/idli-dosa-tiffin.webp 1080w',
    jpgSrc: '/images/idli-dosa-tiffin.jpg',
    width: 1080,
    height: 810,
    alt: 'Golden crispy masala dosa and soft steamed idlis on a banana leaf with chutneys and sambar',
  },
];

interface HeroProps {
  onOpenMenuCategory: (category: MenuCategoryId) => void;
}

export function Hero({ onOpenMenuCategory }: HeroProps) {
  const [slideIndex, setSlideIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const heroRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '16%']);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.1]);

  useEffect(() => {
    if (isPaused || shouldReduceMotion) return;
    const timer = window.setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 3200);
    return () => window.clearInterval(timer);
  }, [isPaused, shouldReduceMotion]);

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
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative flex min-h-[560px] w-full items-end overflow-hidden bg-[#1D1512] py-12 sm:min-h-[78vh] sm:items-center sm:py-16 lg:min-h-[84vh]"
    >
      {/* Full-Bleed Auto-Scrolling & Scroll-Reactive Food Background */}
      <motion.div
        style={shouldReduceMotion ? undefined : { y: bgY, scale: bgScale }}
        className="pointer-events-none absolute inset-0"
      >
        <AnimatePresence mode="sync">
          <motion.picture
            key={activeSlide.id}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: 'easeInOut' }}
            className="absolute inset-0 block h-full w-full"
          >
            <source srcSet={activeSlide.webpSrcSet} type="image/webp" sizes="100vw" />
            <img
              src={activeSlide.jpgSrc}
              alt={activeSlide.alt}
              width={activeSlide.width}
              height={activeSlide.height}
              loading="eager"
              decoding="sync"
              fetchPriority="high"
              className="h-full w-full object-cover object-center"
            />
          </motion.picture>
        </AnimatePresence>

        {/* Rich editorial contrast scrim */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#1A120E]/92 via-[#1A120E]/58 to-[#1A120E]/35"
        />
      </motion.div>

      {/* Foreground Editorial Content */}
      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          {/* Aligned Eyebrow Row: Brand Lockup + Halal */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.32, ease: 'easeOut' }}
            className="mb-4 flex flex-wrap items-center gap-2.5"
          >
            <span className="inline-flex min-h-8 items-center gap-2 rounded-full border border-[#FFFEFA]/25 bg-[#FFFEFA]/12 px-3.5 py-1 text-xs font-semibold text-[#FFFEFA] backdrop-blur-sm">
              <span lang="ta" className="font-tamil text-[#E7A33E]">
                {restaurant.tamilName} A/c
              </span>
              <span aria-hidden="true" className="text-[#FFFEFA]/50">
                ·
              </span>
              <span>{restaurant.subBrandName}</span>
            </span>

            <HalalBadge compact variant="solid" />
          </motion.div>

          <motion.h1
            id="hero-heading"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.38, delay: 0.04, ease: 'easeOut' }}
            className="font-display text-3xl leading-[1.08] font-bold tracking-tight text-[#FFFEFA] sm:text-5xl lg:text-[3.5rem]"
          >
            {restaurant.hero.headline}
          </motion.h1>

          <motion.p
            lang="ta"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.38, delay: 0.08, ease: 'easeOut' }}
            className="mt-3 font-tamil text-sm font-medium text-[#E7A33E] sm:text-base"
          >
            {restaurant.tamilTagline}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.38, delay: 0.12, ease: 'easeOut' }}
            className="mt-4 max-w-xl text-base leading-relaxed text-[#FFF5E9]/92 sm:text-lg"
          >
            {restaurant.hero.description}
          </motion.p>

          {/* Primary & Secondary CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.38, delay: 0.16, ease: 'easeOut' }}
            className="mt-6 flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center"
          >
            <motion.button
              type="button"
              whileHover={shouldReduceMotion ? undefined : { y: -2 }}
              whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
              onClick={() => onOpenMenuCategory('all')}
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#B7472A] px-7 py-3 text-base font-semibold text-[#FFFEFA] shadow-md transition-colors duration-150 hover:bg-[#97371E]"
            >
              <span>{restaurant.hero.primaryCtaLabel}</span>
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </motion.button>

            <motion.a
              href={restaurant.maps.directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={shouldReduceMotion ? undefined : { y: -2 }}
              whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-[#FFFEFA]/30 bg-[#FFFEFA]/12 px-6 py-3 text-base font-semibold text-[#FFFEFA] backdrop-blur-sm transition-colors duration-150 hover:bg-[#FFFEFA] hover:text-[#29211D]"
            >
              <Navigation className="h-4 w-4 text-[#E7A33E]" aria-hidden="true" />
              <span>{restaurant.hero.secondaryCtaLabel}</span>
            </motion.a>
          </motion.div>
        </div>

        {/* Full-Width Aligned Attribute Row + Auto-Scrolling Dish Switcher */}
        <div className="mt-8 flex w-full flex-col gap-4 border-t border-[#FFFEFA]/20 pt-5 md:flex-row md:items-center md:justify-between">
          <dl className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-[#FFF5E9]/90 sm:text-sm">
            <div className="inline-flex items-center gap-1.5">
              <MapPin className="h-4 w-4 shrink-0 text-[#E7A33E]" aria-hidden="true" />
              <dt className="sr-only">Address</dt>
              <dd>{restaurant.address.street}, {restaurant.address.city}</dd>
            </div>
            <div className="inline-flex items-center gap-1.5">
              <Clock className="h-4 w-4 shrink-0 text-[#E7A33E]" aria-hidden="true" />
              <dt className="sr-only">Closing time</dt>
              <dd>Closes 10:30 PM</dd>
            </div>
            <div className="inline-flex items-center gap-1.5">
              <IndianRupee className="h-4 w-4 shrink-0 text-[#E7A33E]" aria-hidden="true" />
              <dt className="sr-only">Price indication</dt>
              <dd>₹1–₹200 / person</dd>
            </div>
          </dl>

          <div className="flex flex-wrap items-center gap-3 self-start md:self-auto">
            {/* Slide Progress Dots (min 24x24 touch target for WCAG 2.2 AA) */}
            <div className="flex items-center gap-1" role="group" aria-label="Hero dish slides">
              {HERO_SLIDES.map((slide, idx) => {
                const active = idx === slideIndex;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => setSlideIndex(idx)}
                    aria-label={`Show ${slide.label}`}
                    aria-pressed={active}
                    className="inline-flex min-h-7 min-w-7 items-center justify-center rounded-full focus-visible:outline-2"
                  >
                    <span
                      aria-hidden="true"
                      className={`h-2 rounded-full transition-all duration-300 ${
                        active ? 'w-6 bg-[#E7A33E]' : 'w-2 bg-[#FFFEFA]/45 hover:bg-[#FFFEFA]/75'
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            {/* Interactive Dish Switcher */}
            <div className="inline-flex items-center gap-1 rounded-full border border-[#FFFEFA]/25 bg-[#1A120E]/75 p-1 backdrop-blur-sm">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous featured dish"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full text-[#FFFEFA] transition-colors hover:bg-[#FFFEFA]/15"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onOpenMenuCategory(activeSlide.categoryId)}
                className="inline-flex min-h-9 min-w-36 items-center justify-center gap-1.5 rounded-full px-3 text-xs font-semibold text-[#FFF5E9] transition-colors hover:bg-[#B7472A] hover:text-[#FFFEFA]"
                title={`Open ${activeSlide.label} in menu`}
              >
                <span>{activeSlide.label}</span>
                <ArrowDownRight className="h-3.5 w-3.5 shrink-0 text-[#E7A33E]" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next featured dish"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full text-[#FFFEFA] transition-colors hover:bg-[#FFFEFA]/15"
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
