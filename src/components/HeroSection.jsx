import React from 'react';
import { motion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';
import Navbar from './Navbar';

export default function HeroSection({ onOpenSearch }) {
  return (
    <section id="home" className="w-full bg-[#F7EFE4] pb-10 sm:pb-14">
      {/* Top Navigation */}
      <Navbar variant="hero" onOpenSearch={onOpenSearch} />

      {/* Rounded White Hero Content Panel */}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 pt-2">
        <div className="bg-white rounded-[28px] sm:rounded-[40px] border border-[#3B170B]/10 shadow-sm px-6 sm:px-10 lg:px-14 py-8 sm:py-12 lg:py-14 relative overflow-hidden">
          {/* Playful Top Doodles */}
          <div className="hidden sm:flex justify-between items-center px-12 mb-2 pointer-events-none select-none">
            <svg width="36" height="24" viewBox="0 0 36 24" fill="none" className="text-[#FF6B1A]">
              <path d="M6 20C3 14 9 10 6 4M18 20C15 14 21 10 18 4M30 20C27 14 33 10 30 4" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
            </svg>
            <svg width="28" height="28" viewBox="0 0 28 28" fill="none" className="text-[#FDDD22]">
              <path d="M6 22L14 6M14 24L24 12" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
            </svg>
          </div>

          {/* Oversized Chunky Headline + Tilted Green & Orange Badges */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="relative text-center"
          >
            <h1 className="font-chunky uppercase text-[#3B170B] text-[10vw] sm:text-[62px] lg:text-[84px] xl:text-[98px] leading-[0.95] tracking-tight inline-block relative">
              BAKE THE HAPPINESS
              <span className="hidden md:inline-block absolute -top-2 left-[22%] -rotate-12 bg-[#1BA94C] text-white font-sans text-[11px] font-extrabold uppercase tracking-wider px-3 py-1 rounded-full shadow-xs">
                FRESH
              </span>
              <span className="hidden md:inline-block absolute top-1/2 -translate-y-1/2 right-[8%] rotate-6 bg-[#FF6B1A] text-white font-sans text-[11px] font-extrabold uppercase tracking-wider px-3 py-1 rounded-full shadow-xs">
                DELICIOUS
              </span>
            </h1>
          </motion.div>

          {/* Lower Split: Copy & CTAs on Left + Yellow Shape & Pop-Out Dessert on Right */}
          <div className="mt-8 sm:mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left Copy & Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08 }}
              className="lg:col-span-5"
            >
              <div className="flex flex-wrap gap-2 mb-4 md:hidden">
                <span className="bg-[#1BA94C] text-white text-[10px] font-extrabold uppercase tracking-wider px-3 py-1 rounded-full">
                  FRESH
                </span>
                <span className="bg-[#FF6B1A] text-white text-[10px] font-extrabold uppercase tracking-wider px-3 py-1 rounded-full">
                  DELICIOUS
                </span>
              </div>

              <h2 className="font-chunky uppercase text-2xl sm:text-3xl lg:text-[34px] text-[#3B170B] leading-[1.05]">
                HANDCRAFTED CAKES &amp; DESSERTS FOR EVERY OCCASION
              </h2>

              <p className="mt-4 text-sm sm:text-base text-[#6A331C] leading-relaxed max-w-md font-medium">
                From rich Belgian fudge cakes to freshly brewed coffee and tiramisu, we craft desserts that bring people together.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-5">
                <a
                  href="#collection"
                  className="px-8 py-3.5 rounded-full bg-[#FDDD22] text-[#3B170B] text-sm font-extrabold uppercase tracking-wider hover:bg-[#3B170B] hover:text-[#FDDD22] transition-all duration-300 hover:scale-105 active:scale-95 shadow-xs"
                >
                  Explore Menu
                </a>

                <a
                  href="#about"
                  className="inline-flex items-center gap-1 text-sm font-extrabold uppercase tracking-wider text-[#3B170B] hover:text-[#FF6B1A] transition-colors group"
                >
                  Our Story
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </a>
              </div>
            </motion.div>

            {/* Right: Bright Yellow Rounded Backdrop Shape + Pop-Out Dessert */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.12 }}
              className="lg:col-span-7 relative flex items-center justify-center pt-10 pb-6 lg:pt-8 lg:pb-4"
            >
              <div className="relative w-full max-w-[540px] h-[210px] sm:h-[250px] bg-[#FDDD22] rounded-[28px] sm:rounded-[36px] flex items-center justify-center">
                {/* Warm Radial Sunlight Glow */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-[28px] sm:rounded-[36px] opacity-60"
                  style={{
                    background: 'radial-gradient(circle at 50% 45%, rgba(255,255,255,0.65) 0%, rgba(253,221,34,0) 68%)',
                  }}
                />

                {/* Playful Hand-Drawn Cake Sketch Accent */}
                <svg
                  width="54"
                  height="54"
                  viewBox="0 0 64 64"
                  fill="none"
                  aria-hidden="true"
                  className="hidden sm:block absolute top-5 left-5 text-[#3B170B]/75"
                >
                  <path d="M12 36L52 24L56 46L12 52V36Z" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" />
                  <path d="M12 36C22 30 34 24 52 24" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
                  <circle cx="34" cy="18" r="5" stroke="currentColor" strokeWidth="2.5" />
                </svg>

                {/* Pop-Out Dessert Photography (Smooth Hover Only) */}
                <img
                  src="/images/hero-tiramisu.webp"
                  alt="Seri's Hub Handcrafted Espresso Tiramisu"
                  className="relative z-10 h-[255px] sm:h-[315px] lg:h-[340px] w-auto object-contain -mt-6 transition-transform duration-500 ease-out hover:scale-105 drop-shadow-[0_24px_30px_rgba(59,23,11,0.3)]"
                />

                {/* Playful Spark Lines */}
                <svg
                  width="36"
                  height="42"
                  viewBox="0 0 36 42"
                  fill="none"
                  aria-hidden="true"
                  className="hidden sm:block absolute bottom-6 right-5 text-[#3B170B]"
                >
                  <path d="M6 12L22 6M8 22L28 22M6 32L22 38" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                </svg>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
