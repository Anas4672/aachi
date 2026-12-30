import { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { TrustBadges } from './components/TrustBadges';
import { MenuHighlights } from './components/MenuHighlights';
import { AboutHeritage } from './components/AboutHeritage';
import { Gallery } from './components/Gallery';
import { Reviews } from './components/Reviews';
import { LocationContact } from './components/LocationContact';
import { Footer } from './components/Footer';
import { MobileActionBar } from './components/MobileActionBar';

export function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#FFFEFA] text-[#29211D]">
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
          <Hero />
          <TrustBadges />
          <MenuHighlights />
          <AboutHeritage />
          <Gallery />
          <Reviews />
          <LocationContact />
        </main>

        <Footer />
        <MobileActionBar />
      </div>
    </MotionConfig>
  );
}

export default App;
