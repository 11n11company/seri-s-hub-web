import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';
import Navbar from './Navbar';
import { COLLECTION_CATEGORIES } from '../data/dessertsData';

const HERO_SLIDES = [
  {
    id: 'cookies',
    bgWord: 'COOKIES',
    titleLine1: 'Classic',
    titleLine2: 'Cookies',
    description:
      'Experience true warmth and comfort, where artisan craft meets premium taste.',
    image: '/images/hero-cookie-pouch.webp',
    alt: "Seri's Hub Classic Chocolate Chip Cookie in Branded Kraft Pouch",
    isPouch: true,
    category: 'Cookies',
  },
  {
    id: 'brownies',
    bgWord: 'BROWNIES',
    titleLine1: 'Fudge',
    titleLine2: 'Brownies',
    description:
      'Dense, crackle-top dark chocolate brownies crafted daily with Belgian cocoa.',
    image: '/images/brownie-stack.webp',
    alt: "Seri's Hub Salted Espresso Brownies",
    isPouch: false,
    category: 'Brownies',
  },
  {
    id: 'cakes',
    bgWord: 'CAKES',
    titleLine1: 'Signature',
    titleLine2: 'Cakes',
    description:
      'Three layers of moist cocoa sponge drenched in warm 70% dark chocolate ganache.',
    image: '/images/chocolate-fudge-cake.webp',
    alt: "Seri's Hub Belgian Dark Fudge Cake",
    isPouch: false,
    category: 'Cakes',
  },
];

export default function HeroSection({
  onOpenSearch,
  activeCategory,
  onSelectCategory,
}) {
  const [slideIdx, setSlideIdx] = useState(0);
  const slide = HERO_SLIDES[slideIdx];

  const handlePrev = () => {
    setSlideIdx((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  const handleNext = () => {
    setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  const handleCategoryClick = (cat) => {
    if (onSelectCategory) onSelectCategory(cat);
    const el = document.getElementById('collection');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="w-full bg-[#310E05] pt-2.5 sm:pt-4 lg:pt-6 px-2.5 sm:px-4 lg:px-6">
      {/* Large Warm-Cream Rounded Website Container (Top Half) */}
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
              {slide.bgWord}
            </span>
          </div>

          {/* Left & Right Carousel Navigation Arrows */}
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous slide"
            className="hidden sm:flex absolute left-4 lg:left-6 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full border border-[#431707]/40 bg-[#FFF5EB]/80 text-[#431707] items-center justify-center hover:bg-[#431707] hover:text-white transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={handleNext}
            aria-label="Next slide"
            className="hidden sm:flex absolute right-4 lg:right-6 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full border border-[#431707]/40 bg-[#FFF5EB]/80 text-[#431707] items-center justify-center hover:bg-[#431707] hover:text-white transition-colors cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>

          {/* 3-Column Hero Grid: Left Copy | Center Cookie Pouch | Right Indicator */}
          <div className="relative z-10 flex-1 grid grid-cols-1 lg:grid-cols-12 items-end gap-6 pt-8 sm:pt-12">
            {/* Left Content */}
            <div className="lg:col-span-4 pb-6 lg:pb-14 text-left">
              <h1 className="font-heading-rounded font-extrabold text-4xl sm:text-5xl lg:text-[54px] text-[#431707] leading-[0.98] tracking-tight">
                <span className="block">{slide.titleLine1}</span>
                <span className="block">{slide.titleLine2}</span>
              </h1>

              <p className="mt-4 text-sm sm:text-[15px] text-[#431707]/85 max-w-[280px] leading-relaxed font-medium">
                {slide.description}
              </p>

              <div className="mt-6 flex items-center gap-3">
                <a
                  href="#collection"
                  onClick={() => onSelectCategory && onSelectCategory(slide.category)}
                  className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-[#FFD21C] text-[#310E05] text-sm font-bold hover:bg-[#431707] hover:text-white transition-colors"
                >
                  Order Now
                  <ArrowRight className="w-4 h-4" />
                </a>

                {/* Mobile Carousel Controls */}
                <div className="flex sm:hidden items-center gap-2 ml-2">
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous slide"
                    className="w-8 h-8 rounded-full border border-[#431707]/40 text-[#431707] flex items-center justify-center cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next slide"
                    className="w-8 h-8 rounded-full border border-[#431707]/40 text-[#431707] flex items-center justify-center cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Center Product Photography (Anchored to Bottom Strip) */}
            <div className="lg:col-span-5 flex items-end justify-center relative">
              {slide.isPouch ? (
                <img
                  src={slide.image}
                  alt={slide.alt}
                  className="w-[260px] sm:w-[320px] lg:w-[360px] xl:w-[390px] h-auto object-contain block"
                />
              ) : (
                <div className="mb-6 lg:mb-10 w-[260px] sm:w-[310px] lg:w-[340px] aspect-square rounded-[28px] overflow-hidden border-4 border-white shadow-xl bg-white">
                  <img
                    src={slide.image}
                    alt={slide.alt}
                    className="w-full h-full object-cover"
                  />
                </div>
              )}
            </div>

            {/* Right Side: Generous Whitespace + Slide Indicator 01/03 */}
            <div className="lg:col-span-3 pb-6 lg:pb-14 flex justify-end items-end">
              <div className="font-heading-rounded font-extrabold tracking-tight leading-none select-none">
                <span className="text-3xl sm:text-4xl text-[#431707]">
                  0{slideIdx + 1}
                </span>
                <span className="text-lg sm:text-xl text-[#431707]/40">
                  /0{HERO_SLIDES.length}
                </span>
              </div>
            </div>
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

        {/* Following Section Opening: The Artisanal Bakery */}
        <div className="bg-[#FFF5EB] px-5 sm:px-10 lg:px-14 pt-12 sm:pt-16 pb-6">
          <div className="max-w-3xl">
            <div className="flex items-start gap-2">
              <h2 className="font-heading-rounded font-extrabold text-3xl sm:text-4xl lg:text-[44px] text-[#431707] leading-tight">
                The{' '}
                <span className="relative inline-block px-3 py-0.5 mx-0.5">
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 bg-[#FFD21C] rounded-xl -rotate-2"
                  />
                  <span className="relative z-10 font-handwritten italic font-bold text-4xl sm:text-5xl text-[#310E05]">
                    Artisanal
                  </span>
                </span>{' '}
                Bakery
              </h2>
              <svg
                width="24"
                height="24"
                viewBox="0 0 28 28"
                fill="none"
                aria-hidden="true"
                className="text-[#FFD21C] shrink-0 -mt-1"
              >
                <path d="M6 22L14 6M14 24L24 12" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
              </svg>
            </div>
            <p className="mt-3 text-sm sm:text-base text-[#431707]/80 leading-relaxed max-w-xl font-medium">
              Experience true warmth and comfort, where artisan craft meets premium taste.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
