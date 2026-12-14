import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import Navbar from './Navbar';

export default function HeroSection({ onOpenSearch, onSelectCategory }) {
  return (
    <section id="home" className="w-full bg-[#FFF5EB] overflow-hidden">
      {/* Rounded Dark-Chocolate Navigation Bar */}
      <Navbar variant="hero" onOpenSearch={onOpenSearch} />

      {/* Wide Horizontal Hero Composition */}
      <div className="max-w-[1440px] mx-auto relative px-5 sm:px-10 lg:px-14 pt-6 sm:pt-10 pb-8 lg:pb-12 min-h-[440px] sm:min-h-[500px] lg:min-h-[560px] flex flex-col justify-center overflow-hidden">
        {/* Desktop Oversized Pale-Beige Background Typography (Centered Behind Cookie Pouch) */}
        <div
          aria-hidden="true"
          className="hidden lg:flex pointer-events-none select-none absolute inset-x-0 top-10 justify-center z-0 overflow-hidden"
        >
          <span className="font-heading-rounded font-extrabold uppercase text-[#F2D9C2]/80 text-[195px] xl:text-[225px] leading-[0.85] tracking-tight">
            COOKIES
          </span>
        </div>

        {/* Hero Grid: Left Copy | Center Cookie Pouch | Right Whitespace */}
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 items-center lg:items-end gap-8 lg:gap-6 pt-4 sm:pt-8">
          {/* Left Content */}
          <div className="lg:col-span-4 pb-2 lg:pb-12 text-left">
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

          {/* Center Product Photography (with Mobile "COOKIES" Text Behind the Cookie Pouch) */}
          <div className="lg:col-span-5 flex items-end justify-center relative pt-6 lg:pt-0">
            <div
              aria-hidden="true"
              className="lg:hidden pointer-events-none select-none absolute inset-x-0 top-2 flex justify-center z-0"
            >
              <span className="font-heading-rounded font-extrabold uppercase text-[#F2D9C2]/85 text-[21vw] sm:text-[130px] leading-[0.85] tracking-tight">
                COOKIES
              </span>
            </div>

            <div className="relative z-10 w-[250px] sm:w-[310px] lg:w-[360px] xl:w-[390px]">
              {/* Floating Cookie Layer (Only the cookie + crumbs float) */}
              <motion.img
                src="/images/hero-cookie-only.webp"
                alt=""
                aria-hidden="true"
                animate={{
                  y: [0, -7, 0],
                  rotate: [0, 0.5, 0, -0.5, 0],
                }}
                transition={{
                  duration: 3.8,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                style={{ transformOrigin: '50% 32%' }}
                className="relative z-10 w-full h-auto object-contain block pointer-events-none select-none will-change-transform"
              />
              {/* Static Kraft Pouch Layer in Front */}
              <img
                src="/images/hero-pouch-only.webp"
                alt="Seri's Hub Classic Chocolate Chip Cookie in Branded Kraft Pouch"
                className="absolute inset-0 z-20 w-full h-auto object-contain block pointer-events-none select-none"
              />
            </div>
          </div>

          {/* Right Side Whitespace */}
          <div className="hidden lg:block lg:col-span-3" />
        </div>
      </div>
    </section>
  );
}
