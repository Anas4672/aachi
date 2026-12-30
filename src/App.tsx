import { lazy, Suspense, useEffect, useState } from 'react';
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
} from 'framer-motion';
import { ArrowUp } from 'lucide-react';
import type { MenuCategoryId } from './data/menu';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { TrustBadges } from './components/TrustBadges';
import { MenuHighlights } from './components/MenuHighlights';
import type { DietaryFilter } from './components/MenuFilter';
import { Footer } from './components/Footer';
import { MobileActionBar } from './components/MobileActionBar';

const AboutHeritage = lazy(() =>
  import('./components/AboutHeritage').then((m) => ({ default: m.AboutHeritage })),
);
const Gallery = lazy(() =>
  import('./components/Gallery').then((m) => ({ default: m.Gallery })),
);
const Reviews = lazy(() =>
  import('./components/Reviews').then((m) => ({ default: m.Reviews })),
);
const LocationContact = lazy(() =>
  import('./components/LocationContact').then((m) => ({ default: m.LocationContact })),
);

function ScrollProgressAndTopButton() {
  const { scrollYProgress, scrollY } = useScroll();
  const shouldReduceMotion = useReducedMotion();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    return scrollY.on('change', (latest) => {
      setShowBackToTop(latest > 520);
    });
  }, [scrollY]);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: shouldReduceMotion ? 'auto' : 'smooth',
    });
  };

  return (
    <>
      <motion.div
        aria-hidden="true"
        style={{ scaleX: shouldReduceMotion ? scrollYProgress : scaleX }}
        className="fixed top-0 right-0 left-0 z-50 h-0.5 origin-left bg-gradient-to-r from-[#B7472A] via-[#E7A33E] to-[#B7472A]"
      />

      <AnimatePresence>
        {showBackToTop && (
          <motion.button
            type="button"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.18 }}
            whileHover={shouldReduceMotion ? undefined : { y: -2 }}
            whileTap={shouldReduceMotion ? undefined : { scale: 0.94 }}
            onClick={scrollToTop}
            aria-label="Scroll back to top"
            className="fixed right-5 bottom-20 z-30 hidden h-11 w-11 items-center justify-center rounded-full border border-[#E8DDD0] bg-[#FFFEFA]/95 text-[#29211D] shadow-md backdrop-blur-xs transition-colors hover:border-[#B7472A] hover:text-[#B7472A] sm:bottom-6 sm:inline-flex"
          >
            <ArrowUp className="h-4 w-4" aria-hidden="true" />
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
}

export function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState<MenuCategoryId>('all');
  const [dietaryFilter, setDietaryFilter] = useState<DietaryFilter>('all');

  const handleOpenMenuCategory = (category: MenuCategoryId) => {
    setActiveCategory(category);
    setDietaryFilter('all');
    setMobileMenuOpen(false);
    const menuEl = document.getElementById('menu');
    if (menuEl) {
      menuEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#FFFEFA] text-[#29211D]">
        <ScrollProgressAndTopButton />

        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-[#B7472A] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#FFFEFA]"
        >
          Skip to main content
        </a>

        <Navbar
          mobileMenuOpen={mobileMenuOpen}
          onToggleMobileMenu={() => setMobileMenuOpen((prev) => !prev)}
          onCloseMobileMenu={() => setMobileMenuOpen(false)}
        />

        <main id="main-content">
          <Hero onOpenMenuCategory={handleOpenMenuCategory} />
          <TrustBadges />
          <MenuHighlights
            activeCategory={activeCategory}
            onSelectCategory={setActiveCategory}
            dietaryFilter={dietaryFilter}
            onSelectDietary={setDietaryFilter}
          />
          <Suspense fallback={<div className="h-96 bg-[#FFFEFA]" aria-hidden="true" />}>
            <AboutHeritage />
            <Gallery onOpenMenuCategory={handleOpenMenuCategory} />
            <Reviews />
            <LocationContact />
          </Suspense>
        </main>

        <Footer />
        <MobileActionBar />
      </div>
    </MotionConfig>
  );
}

export default App;
