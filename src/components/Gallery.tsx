import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDownRight, ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import type { ImageKey, MenuCategoryId } from '../data/menu';
import { IMAGE_ASSETS } from '../lib/images';
import { SectionHeading } from './SectionHeading';

interface GalleryEntry {
  imageKey: ImageKey;
  categoryId: MenuCategoryId;
  title: string;
  tamilTitle: string;
  caption: string;
  alt: string;
}

const GALLERY_ITEMS: GalleryEntry[] = [
  {
    imageKey: 'hero-biryani',
    categoryId: 'biryani-rice',
    title: 'Chicken Biryani',
    tamilTitle: 'சிக்கன் பிரியாணி',
    caption: 'Aromatic spiced rice served with boiled egg, raita & salna',
    alt: 'Steaming South Indian chicken biryani in a brass handi with boiled egg and raita',
  },
  {
    imageKey: 'banana-leaf-meals',
    categoryId: 'signature-meals',
    title: 'Traditional Banana Leaf Meals',
    tamilTitle: 'சைவ சாப்பாடு',
    caption: 'Steamed rice, sambar, kara kuzhambu, rasam, poriyal & curd',
    alt: 'Traditional Tamil Nadu vegetarian meals served on a fresh green banana leaf',
  },
  {
    imageKey: 'parotta-salna',
    categoryId: 'tiffin-parotta',
    title: 'Parotta & Mutton Salna',
    tamilTitle: 'பரோட்டா & சால்னா',
    caption: 'Flaky layered parottas paired with spicy salna and pepper chukka',
    alt: 'Flaky layered Tamil Nadu parottas on a banana leaf with rich salna gravy and chukka',
  },
  {
    imageKey: 'chicken-65',
    categoryId: 'starters',
    title: 'Crispy Chicken 65',
    tamilTitle: 'சிக்கன் 65',
    caption: 'Fiery South Indian spiced chicken fried crisp with curry leaves',
    alt: 'Crispy deep-red Tamil Nadu style Chicken 65 garnished with curry leaves',
  },
  {
    imageKey: 'grill-chicken',
    categoryId: 'grill-tandoori',
    title: 'Flame-Grilled Chicken',
    tamilTitle: 'கிரில் சிக்கன்',
    caption: 'Char-roasted chicken from our Aachi Hot King grill counter',
    alt: 'Char-marked flame-grilled chicken served with fresh lime wedges',
  },
  {
    imageKey: 'chicken-tikka',
    categoryId: 'grill-tandoori',
    title: 'Smoky Chicken Tikka',
    tamilTitle: 'சிக்கன் டிக்கா',
    caption: 'Tender spiced chicken chunks roasted over high heat',
    alt: 'Roasted spiced chicken tikka garnished with coriander and lemon wedges',
  },
  {
    imageKey: 'chicken-shawarma',
    categoryId: 'shawarma-wraps',
    title: 'Chicken Shawarma Roll',
    tamilTitle: 'சிக்கன் ஷவர்மா',
    caption: 'Toasted wrap stuffed with spiced shredded chicken & garlic sauce',
    alt: 'Halved toasted chicken shawarma wrap showing spiced shredded chicken filling',
  },
  {
    imageKey: 'idli-dosa-tiffin',
    categoryId: 'tiffin-parotta',
    title: 'Idli & Masala Dosa Tiffin',
    tamilTitle: 'இட்லி & தோசை',
    caption: 'Golden crispy dosa and soft idlis with three chutneys & sambar',
    alt: 'Golden masala dosa and soft steamed idlis on a banana leaf with chutneys and sambar',
  },
  {
    imageKey: 'south-indian-beverages',
    categoryId: 'beverages',
    title: 'South Indian Filter Coffee',
    tamilTitle: 'பில்டர் காபி',
    caption: 'Traditional frothy degree coffee served in steel davara tumblers',
    alt: 'Frothy South Indian filter coffee in stainless steel davara tumbler sets',
  },
  {
    imageKey: 'south-indian-tea',
    categoryId: 'beverages',
    title: 'South Indian Hot Tea',
    tamilTitle: 'சுடச்சுட டீ',
    caption: 'Freshly brewed aromatic milk tea served piping hot',
    alt: 'Hot frothy South Indian milk tea in a classic glass tumbler on a steel saucer',
  },
];

interface GalleryProps {
  onOpenMenuCategory: (category: MenuCategoryId) => void;
}

export function Gallery({ onOpenMenuCategory }: GalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const trackRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const effectiveAutoPlay = isAutoPlaying && !shouldReduceMotion;

  useEffect(() => {
    if (!effectiveAutoPlay) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % GALLERY_ITEMS.length);
    }, 2500);
    return () => window.clearInterval(timer);
  }, [effectiveAutoPlay]);

  useEffect(() => {
    const container = trackRef.current;
    if (!container) return;
    const activeButton = container.querySelector<HTMLButtonElement>(
      `[data-slide-index="${activeIndex}"]`,
    );
    if (activeButton) {
      activeButton.scrollIntoView({
        behavior: shouldReduceMotion ? 'auto' : 'smooth',
        block: 'nearest',
        inline: 'center',
      });
    }
  }, [activeIndex, shouldReduceMotion]);

  const goPrev = () =>
    setActiveIndex(
      (prev) => (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length,
    );
  const goNext = () =>
    setActiveIndex((prev) => (prev + 1) % GALLERY_ITEMS.length);

  return (
    <section
      id="gallery"
      aria-labelledby="gallery-heading"
      className="bg-[#FFFEFA] py-14 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            headingId="gallery-heading"
            eyebrow="Interactive Showcase"
            tamilEyebrow="சுவை காட்சிகள்"
            title="Full-Frame Food Showcase"
            description="Swipe, slide, or let our kitchen showcase glide through every dish—from banana-leaf meals and tiffin to parotta, biryani, grill specials, coffee, and tea."
          />

          {/* Slider Controls */}
          <div className="flex items-center gap-2 self-start sm:self-auto">
            <motion.button
              type="button"
              whileTap={shouldReduceMotion ? undefined : { scale: 0.95 }}
              onClick={() => setIsAutoPlaying((prev) => !prev)}
              aria-pressed={effectiveAutoPlay}
              aria-label={effectiveAutoPlay ? 'Pause slideshow' : 'Play slideshow'}
              className="inline-flex h-11 items-center gap-1.5 rounded-full border border-[#E8DDD0] bg-[#FFF5E9] px-3.5 text-xs font-semibold text-[#29211D] transition-colors hover:border-[#B7472A] hover:text-[#B7472A]"
            >
              {effectiveAutoPlay ? (
                <>
                  <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Pause</span>
                </>
              ) : (
                <>
                  <Play className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Play</span>
                </>
              )}
            </motion.button>

            <motion.button
              type="button"
              whileTap={shouldReduceMotion ? undefined : { scale: 0.92 }}
              onClick={goPrev}
              aria-label="Previous dish photo"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#E8DDD0] bg-[#FFFEFA] text-[#29211D] transition-colors hover:border-[#B7472A] hover:bg-[#FFF5E9]"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </motion.button>
            <motion.button
              type="button"
              whileTap={shouldReduceMotion ? undefined : { scale: 0.92 }}
              onClick={goNext}
              aria-label="Next dish photo"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#E8DDD0] bg-[#FFFEFA] text-[#29211D] transition-colors hover:border-[#B7472A] hover:bg-[#FFF5E9]"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </motion.button>
          </div>
        </div>

        {/* Main Full-Frame Slidable Viewport */}
        <div
          className="relative mt-8 overflow-hidden rounded-3xl bg-[#1E1512] shadow-lg"
          onMouseEnter={() => setIsAutoPlaying(false)}
          onMouseLeave={() => setIsAutoPlaying(true)}
        >
          <motion.div
            animate={{ x: `-${activeIndex * 100}%` }}
            transition={{
              duration: shouldReduceMotion ? 0 : 0.38,
              ease: [0.22, 1, 0.36, 1],
            }}
            drag={shouldReduceMotion ? false : 'x'}
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.18}
            onDragEnd={(_event, info) => {
              if (info.offset.x < -40) goNext();
              else if (info.offset.x > 40) goPrev();
            }}
            className="flex cursor-grab active:cursor-grabbing"
          >
            {GALLERY_ITEMS.map((entry) => {
              const asset = IMAGE_ASSETS[entry.imageKey];
              return (
                <figure
                  key={entry.imageKey}
                  className="relative aspect-[4/3] w-full shrink-0 select-none sm:aspect-[16/9] lg:h-[520px]"
                >
                  <picture className="block h-full w-full">
                    <source
                      srcSet={asset.webpSrc}
                      type="image/webp"
                      sizes="(max-width: 1024px) 100vw, 1152px"
                    />
                    <img
                      src={asset.fallbackSrc}
                      alt={entry.alt}
                      width={asset.width}
                      height={asset.height}
                      loading="lazy"
                      decoding="async"
                      draggable={false}
                      className="h-full w-full object-cover object-center"
                    />
                  </picture>

                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#1A120E]/92 via-[#1A120E]/50 to-transparent"
                  />

                  <figcaption className="absolute inset-x-0 bottom-0 flex flex-col gap-3 p-5 text-[#FFFEFA] sm:flex-row sm:items-end sm:justify-between sm:p-8">
                    <div>
                      <span
                        lang="ta"
                        className="font-tamil text-xs font-medium text-[#E7A33E] sm:text-sm"
                      >
                        {entry.tamilTitle}
                      </span>
                      <h3 className="font-display text-xl font-bold sm:text-3xl">
                        {entry.title}
                      </h3>
                      <p className="mt-1 max-w-xl text-xs text-[#FFF5E9]/90 sm:text-sm">
                        {entry.caption}
                      </p>
                    </div>

                    <div className="flex items-center gap-2 self-start sm:self-auto">
                      <button
                        type="button"
                        onClick={() => onOpenMenuCategory(entry.categoryId)}
                        className="inline-flex min-h-10 items-center gap-1.5 rounded-full bg-[#B7472A] px-4 py-1.5 text-xs font-semibold text-[#FFFEFA] shadow-xs transition-colors hover:bg-[#97371E]"
                      >
                        <span>View in Menu</span>
                        <ArrowDownRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                      <span className="rounded-full bg-[#FFFEFA]/15 px-3 py-1.5 text-xs font-semibold text-[#FFFEFA] backdrop-blur-xs">
                        {activeIndex + 1} / {GALLERY_ITEMS.length}
                      </span>
                    </div>
                  </figcaption>
                </figure>
              );
            })}
          </motion.div>
        </div>

        {/* Slidable Horizontal Filmstrip Thumbnails */}
        <div
          ref={trackRef}
          aria-label="Choose a dish photo"
          className="mt-4 flex gap-3 overflow-x-auto pb-2 snap-x snap-mandatory"
        >
          {GALLERY_ITEMS.map((entry, idx) => {
            const asset = IMAGE_ASSETS[entry.imageKey];
            const isActive = idx === activeIndex;
            return (
              <button
                key={entry.imageKey}
                type="button"
                data-slide-index={idx}
                onClick={() => setActiveIndex(idx)}
                aria-current={isActive ? 'true' : undefined}
                aria-label={`View ${entry.title}`}
                className={`group relative aspect-[4/3] w-28 shrink-0 snap-center overflow-hidden rounded-2xl transition-all duration-200 sm:w-36 ${
                  isActive
                    ? 'ring-3 ring-[#B7472A] ring-offset-2 ring-offset-[#FFFEFA] opacity-100'
                    : 'opacity-70 hover:opacity-100'
                }`}
              >
                <picture className="block h-full w-full">
                  <source srcSet={asset.webpSrc} type="image/webp" />
                  <img
                    src={asset.fallbackSrc}
                    alt=""
                    width={asset.width}
                    height={asset.height}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </picture>
                <span className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#1A120E]/85 to-transparent px-2 py-1.5 text-left text-[11px] font-semibold text-[#FFFEFA] line-clamp-1">
                  {entry.title}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
