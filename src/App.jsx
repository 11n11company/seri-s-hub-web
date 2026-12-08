import React, { useState, useEffect } from 'react';
import HeroSection from './components/HeroSection';
import FeaturedProducts from './components/FeaturedProducts';
import SignatureDesserts from './components/SignatureDesserts';
import OurCollection from './components/OurCollection';
import BrowniesCookies from './components/BrowniesCookies';
import SignatureCakes from './components/SignatureCakes';
import Bestsellers from './components/Bestsellers';
import CustomOrders from './components/CustomOrders';
import AboutSection from './components/AboutSection';
import TestimonialsSection from './components/TestimonialsSection';
import Footer from './components/Footer';
import Navbar from './components/Navbar';
import {
  SearchModal,
  ProductDetailModal,
  CartDrawer,
} from './components/Overlays';

export default function App() {
  const [searchOpen, setSearchOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [cartItems, setCartItems] = useState([]);
  const [showStickyNav, setShowStickyNav] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowStickyNav(window.scrollY > 620);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const cartCount = cartItems.reduce((sum, item) => sum + item.qty, 0);

  const handleAddToCart = (product, qty = 1) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + qty } : item
        );
      }
      return [...prev, { ...product, qty }];
    });
    setCartOpen(true);
  };

  const handleUpdateQty = (id, newQty) => {
    if (newQty <= 0) {
      setCartItems((prev) => prev.filter((item) => item.id !== id));
      return;
    }
    setCartItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, qty: newQty } : item))
    );
  };

  const handleRemoveItem = (id) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-[#EFE0D2] text-[#310300]">
      {/* Sticky Scrolled Navigation */}
      {showStickyNav && (
        <div className="fixed top-0 left-0 right-0 z-40">
          <Navbar
            variant="sticky"
            onOpenSearch={() => setSearchOpen(true)}
            onOpenCart={() => setCartOpen(true)}
            cartCount={cartCount}
          />
        </div>
      )}

      {/* 1. Locked Hero Section (Reference 1: CrumbleMagic-style) */}
      <HeroSection
        onOpenSearch={() => setSearchOpen(true)}
        onOpenCart={() => setCartOpen(true)}
        cartCount={cartCount}
      />

      {/* 2. Featured Products */}
      <FeaturedProducts
        onAddToCart={handleAddToCart}
        onSelectProduct={setSelectedProduct}
      />

      {/* 3. Signature Desserts (Restored from previous version) */}
      <SignatureDesserts
        onAddToCart={handleAddToCart}
        onSelectProduct={setSelectedProduct}
      />

      {/* 4. Our Collection (All 6 Categories + INR Pricing + Add to Cart) */}
      <OurCollection
        onAddToCart={handleAddToCart}
        onSelectProduct={setSelectedProduct}
      />

      {/* 5. Brownies & Cream Cookies (Restored from previous version) */}
      <BrowniesCookies
        onAddToCart={handleAddToCart}
        onSelectProduct={setSelectedProduct}
      />

      {/* 6. Signature Cakes ("Made to Celebrate Every Moment.") */}
      <SignatureCakes onAddToCart={handleAddToCart} />

      {/* 7. Bestsellers */}
      <Bestsellers
        onAddToCart={handleAddToCart}
        onSelectProduct={setSelectedProduct}
      />

      {/* 8. Custom Orders (Birthday, Anniversary, Wedding, Celebration + Form) */}
      <CustomOrders />

      {/* 9. About Seri's Hub */}
      <AboutSection />

      {/* 10. Customer Testimonials (Restored from previous version) */}
      <TestimonialsSection />

      {/* 11. Contact & Footer */}
      <Footer />

      {/* Interactive Overlays */}
      <SearchModal
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
        onSelectProduct={setSelectedProduct}
        onAddToCart={handleAddToCart}
      />

      <ProductDetailModal
        key={selectedProduct?.id || 'empty'}
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={handleAddToCart}
      />

      <CartDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        items={cartItems}
        onUpdateQty={handleUpdateQty}
        onRemove={handleRemoveItem}
        onClearCart={() => setCartItems([])}
      />
    </div>
  );
}
