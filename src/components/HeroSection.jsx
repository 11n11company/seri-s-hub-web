import React from 'react';
import { motion } from 'framer-motion';
import Navbar from './Navbar';

export default function HeroSection({ onOpenSearch }) {
  return (
    <section
      id="home"
      className="relative w-full min-h-[640px] lg:min-h-[700px] xl:min-h-[740px] bg-[#C89F72] overflow-hidden flex flex-col justify-between"
    >
      {/* Right Deep Chocolate Vertical Panel (Desktop Split-Screen) */}
      <div
        aria-hidden="true"
        className="hidden lg:block absolute top-0 right-0 bottom-0 w-[33%] bg-[#310300] z-0"
      />

      {/* Top Navigation */}
      <Navbar variant="hero" onOpenSearch={onOpenSearch} />

      {/* Main Split-Screen Content */}
      <div className="relative z-10 max-w-[1600px] w-full mx-auto flex-1 grid grid-cols-1 lg:grid-cols-12 items-center px-5 sm:px-8 lg:px-12 py-8 lg:py-0">
        {/* Left Column: Headline, Copy & CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-6 py-4 lg:py-16 pr-0 lg:pr-8"
        >
          <h1 className="text-4xl sm:text-5xl lg:text-[54px] xl:text-[62px] font-bold leading-[1.1] tracking-tight">
            <span className="text-white block">
              Craving <span className="text-[#310300]">Desserts?</span>
            </span>
            <span className="text-white block mt-1">
              We&apos;ve Got the Sweetness!
            </span>
          </h1>

          <p className="mt-5 text-sm sm:text-base text-[#310300]/90 max-w-md leading-relaxed font-medium">
            From warm ovens to happy moments! Our cakes, brownies, and cookies are crafted with rich Belgian chocolate, real butter, and homemade love in every batch.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#collection"
              className="px-8 py-3.5 rounded-full bg-[#310300] text-[#EFE0D2] text-sm font-semibold hover:bg-[#6A2810] transition-colors shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              Explore Menu
            </a>
            <a
              href="#about"
              className="px-8 py-3.5 rounded-full border border-[#310300] text-[#310300] text-sm font-semibold hover:bg-[#310300] hover:text-[#EFE0D2] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#310300]"
            >
              Our Story
            </a>
          </div>
        </motion.div>

        {/* Center-Right: Large Dessert Photography Overlapping the Split */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.12 }}
          className="lg:col-span-4 flex items-center justify-center relative py-4 lg:py-0"
        >
          <img
            src="/images/hero-dessert.webp"
            alt="Seri's Hub Signature Chocolate-Filled Butter Cookie"
            className="w-[270px] sm:w-[340px] lg:w-[400px] xl:w-[440px] h-auto object-contain drop-shadow-[0_28px_40px_rgba(49,3,0,0.45)]"
          />
        </motion.div>

        {/* Right Deep Chocolate Panel: Oversized Vertical Typography */}
        <div className="hidden lg:flex lg:col-span-2 items-center justify-end pr-2 xl:pr-4 select-none">
          <span className="font-condensed uppercase text-[110px] xl:text-[132px] leading-none tracking-[0.04em] text-[#C89F72] writing-vertical-rl rotate-180">
            DESSERTS
          </span>
        </div>
      </div>

      {/* Mobile Chocolate Bottom Accent Strip (preserves split palette on small screens) */}
      <div className="lg:hidden w-full bg-[#310300] text-[#C89F72] px-5 py-3 flex items-center justify-between">
        <span className="font-condensed uppercase text-2xl tracking-[0.12em]">
          SERI&apos;S HUB • DESSERTS &amp; CAKES
        </span>
        <span className="text-[11px] uppercase tracking-[0.2em] text-[#EFE0D2]/80 font-semibold">
          Fresh Daily
        </span>
      </div>
    </section>
  );
}
