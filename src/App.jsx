import React, { useState, useEffect } from 'react';
import HeroSection from './components/HeroSection';
import OurCollection from './components/OurCollection';
import AboutSection from './components/AboutSection';
import TestimonialsSection from './components/TestimonialsSection';
import Footer from './components/Footer';
import Navbar from './components/Navbar';
import { SearchModal, ProductDetailModal } from './components/Overlays';

export default function App() {
  const [searchOpen, setSearchOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [showStickyNav, setShowStickyNav] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowStickyNav(window.scrollY > 620);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-[#F7EFE4] text-[#3B170B]">
      {/* Sticky Scrolled Navigation */}
      {showStickyNav && (
        <div className="fixed top-0 left-0 right-0 z-40">
          <Navbar
            variant="sticky"
            onOpenSearch={() => setSearchOpen(true)}
          />
        </div>
      )}

      {/* 1. Locked Hero Section */}
      <HeroSection onOpenSearch={() => setSearchOpen(true)} />

      {/* 2. Our Collection (Browse & Check Prices) */}
      <OurCollection onSelectProduct={setSelectedProduct} />

      {/* 3. About Seri's Hub */}
      <AboutSection />

      {/* 4. Customer Testimonials */}
      <TestimonialsSection />

      {/* 5. Contact & Footer */}
      <Footer />

      {/* Interactive Overlays */}
      <SearchModal
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
        onSelectProduct={setSelectedProduct}
      />

      <ProductDetailModal
        key={selectedProduct?.id || 'empty'}
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
    </div>
  );
}
