import React from 'react';
import { ArrowRight } from 'lucide-react';
import Navbar from './Navbar';
import { COLLECTION_CATEGORIES } from '../data/dessertsData';

export default function HeroSection({
  onOpenSearch,
  activeCategory,
  onSelectCategory,
}) {
  const handleCategoryClick = (cat) => {
    if (onSelectCategory) onSelectCategory(cat);
    const el = document.getElementById('collection');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="w-full bg-[#310E05] pt-2.5 sm:pt-4 lg:pt-6 px-2.5 sm:px-4 lg:px-6">
      {/* Large Warm-Cream Rounded Website Container */}
      <div className="max-w-[1440px] mx-auto bg-[#FFF5EB] rounded-t-[24px] sm:rounded-t-[36px] overflow-hidden">
        {/* Rounded Dark-Chocolate Navigation Bar */}
        <Navbar variant="hero" onOpenSearch={onOpenSearch} />

        {/* Wide Horizontal Hero Composition */}
        <div className="relative px-5 sm:px-10 lg:px-14 pt-6 sm:pt-10 pb-0 min-h-[440px] sm:min-h-[500px] lg:min-h-[540px] flex flex-col justify-between overflow-hidden">
          {/* Oversized Pale-Beige Background Typography */}
          <div
            aria-hidden="true"
            className="pointer-events-none select-none absolute inset-x-0 top-6 sm:top-10 flex justify-center z-0 overflow-hidden"
          >
            <span className="font-heading-rounded font-extrabold uppercase text-[#F2D9C2]/80 text-[20vw] sm:text-[150px] lg:text-[195px] xl:text-[225px] leading-[0.85] tracking-tight">
              COOKIES
            </span>
          </div>

          {/* Hero Grid: Left Copy | Center Cookie Pouch | Right Whitespace */}
          <div className="relative z-10 flex-1 grid grid-cols-1 lg:grid-cols-12 items-end gap-6 pt-8 sm:pt-12">
            {/* Left Content */}
            <div className="lg:col-span-4 pb-6 lg:pb-14 text-left">
              <h1 className="font-heading-rounded font-extrabold text-4xl sm:text-5xl lg:text-[54px] text-[#431707] leading-[0.98] tracking-tight">
                <span className="block">Classic</span>
                <span className="block">Cookies</span>
              </h1>

              <p className="mt-4 text-sm sm:text-[15px] text-[#431707]/85 max-w-[280px] leading-relaxed font-medium">
                Experience true warmth and comfort, where artisan craft meets premium taste.
              </p>

              <div className="mt-6">
                <a
                  href="#collection"
                  onClick={() => onSelectCategory && onSelectCategory('Cookies')}
                  className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-[#FFD21C] text-[#310E05] text-sm font-bold hover:bg-[#431707] hover:text-white transition-colors"
                >
                  Order Now
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Center Product Photography (Anchored to Bottom Strip) */}
            <div className="lg:col-span-5 flex items-end justify-center relative">
              <img
                src="/images/hero-cookie-pouch.webp"
                alt="Seri's Hub Classic Chocolate Chip Cookie in Branded Kraft Pouch"
                className="w-[260px] sm:w-[320px] lg:w-[360px] xl:w-[390px] h-auto object-contain block"
              />
            </div>

            {/* Right Side Whitespace */}
            <div className="hidden lg:block lg:col-span-3" />
          </div>
        </div>

        {/* Full-Width Dark-Chocolate Category Navigation Strip */}
        <div className="w-full bg-[#431707] text-white py-3.5 px-4 sm:px-8">
          <div className="max-w-[1280px] mx-auto flex flex-wrap items-center justify-center gap-x-3 sm:gap-x-5 gap-y-2">
            {COLLECTION_CATEGORIES.map((cat, idx) => {
              const isActive = activeCategory === cat;
              return (
                <React.Fragment key={cat}>
                  {idx > 0 && (
                    <span aria-hidden="true" className="text-[#F2D9C2]/50 text-xs">
                      •
                    </span>
                  )}
                  <button
                    type="button"
                    onClick={() => handleCategoryClick(cat)}
                    className={`italic uppercase tracking-wider text-xs sm:text-sm transition-colors cursor-pointer px-3.5 py-1 rounded-full ${
                      isActive
                        ? 'bg-[#FFD21C] text-[#310E05] font-extrabold not-italic'
                        : 'text-white/90 hover:text-[#FFD21C] font-semibold'
                    }`}
                  >
                    {cat}
                  </button>
                </React.Fragment>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
