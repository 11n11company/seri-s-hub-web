import React from 'react';
import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';
import { FacebookIcon, TwitterIcon, InstagramIcon } from './SocialIcons';
import Navbar from './Navbar';
import PromotionalStrip from './PromotionalStrip';
import EditorialPanel from './EditorialPanel';

export default function HeroSection({
  onOpenSearch,
}) {
  return (
    <section id="home" className="w-full bg-[#FAF8F3] border-b border-[#29170F]/10">
      {/* Main Asymmetric Editorial Collage Grid */}
      <div className="max-w-[1600px] mx-auto grid grid-cols-1 lg:grid-cols-12">
        {/* LEFT 8 COLUMNS: PANEL A + PANEL B + PANEL C */}
        <div className="lg:col-span-8 flex flex-col min-w-0">
          {/* PANEL A: Main Cobalt-Blue Hero Panel */}
          <div className="relative bg-gradient-to-br from-[#2455D6] via-[#2455D6] to-[#1743B5] text-white overflow-hidden flex flex-col justify-between min-h-[540px] sm:min-h-[600px] lg:min-h-[560px]">
            {/* Subtle radial highlight behind floating dessert */}
            <div
              className="pointer-events-none absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[480px] h-[480px] rounded-full opacity-35"
              style={{
                background: 'radial-gradient(circle, rgba(255,240,218,0.28) 0%, rgba(36,85,214,0) 70%)',
              }}
            />

            {/* Integrated Top Navigation */}
            <Navbar
              variant="hero"
              onOpenSearch={onOpenSearch}
            />

            {/* Middle Editorial Layer: Left Copy + Floating Dessert + Right Thumbnails */}
            <div className="relative flex-1 px-4 sm:px-8 pt-3 sm:pt-4 pb-2 grid grid-cols-12 items-start z-20">
              {/* Left Copy & Social Icons */}
              <div className="col-span-7 sm:col-span-4 flex flex-col justify-between h-full pt-1 sm:pt-4 pb-2 sm:pb-6">
                <div>
                  <p className="text-[12px] sm:text-[13px] leading-relaxed text-white/90 max-w-[180px] sm:max-w-[190px] font-normal">
                    From our oven to your heart, crafting sweet memories
                  </p>
                  <div className="mt-3 sm:mt-4 w-7 h-7 rounded-full border border-[#FFF0DA]/60 bg-[#FFF0DA]/15 flex items-center justify-center">
                    <Heart className="w-3.5 h-3.5 fill-[#FFF0DA] text-[#FFF0DA]" />
                  </div>
                </div>

                {/* Social Icons */}
                <div className="mt-6 sm:mt-16 flex items-center gap-2.5">
                  {[
                    { icon: FacebookIcon, label: 'Facebook' },
                    { icon: TwitterIcon, label: 'Twitter' },
                    { icon: InstagramIcon, label: 'Instagram' },
                  ].map(({ icon: Icon, label }) => (
                    <a
                      key={label}
                      href="#contact"
                      aria-label={label}
                      className="w-6 h-6 rounded-full bg-white text-[#2455D6] flex items-center justify-center hover:bg-[#FFF0DA] hover:text-[#29170F] transition-colors"
                    >
                      <Icon className="w-3 h-3" />
                    </a>
                  ))}
                </div>
              </div>

              {/* Center Spacer for Floating Dessert + Hand-Drawn Arrows */}
              <div className="hidden sm:block sm:col-span-4 relative h-full">
                {/* Left curved decorative arrow */}
                <svg
                  viewBox="0 0 80 50"
                  className="w-14 h-9 text-white/70 absolute top-14 -left-8 pointer-events-none"
                  fill="none"
                >
                  <path
                    d="M4 34 C 24 44, 48 26, 68 16"
                    stroke="currentColor"
                    strokeWidth="1.3"
                    strokeLinecap="round"
                  />
                  <path
                    d="M60 13 L70 16 L64 25"
                    stroke="currentColor"
                    strokeWidth="1.3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>

                {/* Right curved decorative arrow */}
                <svg
                  viewBox="0 0 80 50"
                  className="w-14 h-9 text-white/70 absolute top-14 -right-6 pointer-events-none"
                  fill="none"
                >
                  <path
                    d="M72 10 C 64 34, 34 38, 12 22"
                    stroke="currentColor"
                    strokeWidth="1.3"
                    strokeLinecap="round"
                  />
                  <path
                    d="M19 19 L10 21 L14 30"
                    stroke="currentColor"
                    strokeWidth="1.3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>

              {/* Right Thumbnails & Copy */}
              <div className="col-span-5 sm:col-span-4 flex flex-col items-end text-right pt-1 sm:pt-3">
                <div className="flex items-center gap-1.5 sm:gap-3">
                  {[
                    { src: '/images/hero-dessert.png', alt: 'Cookie Sandwich' },
                    { src: '/images/chocolate-fudge-cake.jpg', alt: 'Fudge Cake' },
                    { src: '/images/brownie-stack.jpg', alt: 'Brownies' },
                  ].map((thumb) => (
                    <div
                      key={thumb.alt}
                      className="w-8 h-8 sm:w-11 sm:h-11 rounded-full bg-[#1743B5] border border-white/35 overflow-hidden p-0.5 shadow-md"
                    >
                      <img
                        src={thumb.src}
                        alt={thumb.alt}
                        className="w-full h-full object-cover rounded-full"
                      />
                    </div>
                  ))}
                </div>

                <p className="mt-4 sm:mt-10 text-[11px] sm:text-[13px] leading-relaxed text-white/90 max-w-[140px] sm:max-w-[195px]">
                  Homemade happiness, delivered, we create art of dessert bliss
                </p>
              </div>
            </div>

            {/* Mobile-only inline floating dessert (prevents overlap on 390px) */}
            <div className="sm:hidden flex justify-center my-2 z-20 px-6">
              <img
                src="/images/hero-dessert.png"
                alt="Seri's Hub Signature Chocolate-Filled Butter Cookie Sandwich"
                className="w-[210px] h-auto object-contain drop-shadow-[0_20px_28px_rgba(12,24,68,0.5)]"
              />
            </div>

            {/* Bottom Headline: SAVOR THE SWEETNESS */}
            <div className="relative px-3 sm:px-5 pb-0 pt-2 sm:pt-14 z-10 select-none">
              <motion.h1
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7 }}
                className="font-editorial text-white uppercase text-[12vw] sm:text-[14.5vw] lg:text-[10.8vw] xl:text-[168px] leading-[0.78] tracking-[0.01em] text-center sm:whitespace-nowrap translate-y-[4%]"
              >
                SAVOR THE SWEETNESS
              </motion.h1>
            </div>

            {/* PANEL B: Large Floating Dessert Product Visual Overlapping Headline (Tablet & Desktop) */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: -16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.15, ease: 'easeOut' }}
              className="hidden sm:block pointer-events-none absolute left-1/2 -translate-x-1/2 sm:top-[13%] lg:top-[14%] sm:w-[290px] lg:w-[325px] xl:w-[360px] z-20"
            >
              <img
                src="/images/hero-dessert.png"
                alt="Seri's Hub Signature Chocolate-Filled Butter Cookie Sandwich"
                className="w-full h-auto object-contain drop-shadow-[0_28px_36px_rgba(12,24,68,0.52)]"
              />
            </motion.div>
          </div>

          {/* PANEL C: Cream & Chocolate Promotional Strips */}
          <PromotionalStrip />
        </div>

        {/* RIGHT 4 COLUMNS: PANEL D + PANEL E */}
        <div className="lg:col-span-4 min-w-0">
          <EditorialPanel />
        </div>
      </div>
    </section>
  );
}
