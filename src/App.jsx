import React, { useState, useEffect } from 'react';
import HeroSection from './components/HeroSection';
import SignatureDesserts from './components/SignatureDesserts';
import ProductCollection from './components/ProductCollection';
import BrowniesCookies from './components/BrowniesCookies';
import AboutSection from './components/AboutSection';
import TestimonialsSection from './components/TestimonialsSection';
import Footer from './components/Footer';
import Navbar from './components/Navbar';
import { SearchModal } from './components/Overlays';

export default function App() {
  const [searchOpen, setSearchOpen] = useState(false);
  const [showStickyNav, setShowStickyNav] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowStickyNav(window.scrollY > 560);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-[#FAF8F3] text-[#29170F]">
      {/* Sticky scrolled navigation */}
      {showStickyNav && (
        <div className="fixed top-0 left-0 right-0 z-40">
          <Navbar
            variant="sticky"
            onOpenSearch={() => setSearchOpen(true)}
          />
        </div>
      )}

      {/* 1. Hero / Brand Introduction */}
      <HeroSection
        onOpenSearch={() => setSearchOpen(true)}
      />

      {/* 2. Signature Desserts */}
      <SignatureDesserts />

      {/* 3. Explore Our Menu */}
      <ProductCollection />

      {/* 4. Brownies and Cookies */}
      <BrowniesCookies />

      {/* 5. Our Story */}
      <AboutSection />

      {/* 6. Customer Testimonials */}
      <TestimonialsSection />

      {/* 7. Contact & Footer */}
      <Footer />

      {/* Interactive Overlays */}
      <SearchModal
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
      />
    </div>
  );
}
