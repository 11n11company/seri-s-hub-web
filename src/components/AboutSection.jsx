import React from 'react';
import { motion } from 'framer-motion';
import { Award, Flame, HeartHandshake } from 'lucide-react';

const STORY_CHAPTERS = [
  {
    year: '2014',
    location: 'Jeddah, Saudi Arabia',
    title: 'Where Passion Began',
    badge: 'bg-[#1BA94C] text-white',
    body: 'SERIS.HUB began with Sareena and her love for home-baked cakes and classes, supported every step of the way by her friends Fathima and Rubeena.',
  },
  {
    year: '2018',
    location: 'Kottakkal, Kerala',
    title: 'Home Kitchen Roots',
    badge: 'bg-[#FF6B1A] text-white',
    body: 'Returning to Kerala, Sareena brought her craft home to Kottakkal—building lasting trust with every celebration cake baked from scratch.',
  },
  {
    year: '2026',
    location: 'SERIS.HUB, Kottakkal',
    title: 'Our Dedicated Atelier',
    badge: 'bg-[#FDDD22] text-[#3B170B]',
    body: 'Sareena, Fathima, and Rubeena united to open a dedicated dessert and cake space rooted in warmth, friendship, and homemade care.',
  },
];

const PHILOSOPHY = [
  {
    icon: Award,
    step: '01',
    title: 'Single-Origin Chocolate & Real Butter',
    detail: '70% Belgian dark couverture, Madagascar vanilla bean, and cultured butter—never compound substitutes.',
  },
  {
    icon: Flame,
    step: '02',
    title: 'Baked Fresh Every Morning',
    detail: 'Small-batch sponges, crackle-top brownies, and sablé cookies pulled warm from our ovens daily.',
  },
  {
    icon: HeartHandshake,
    step: '03',
    title: 'Homemade Care & Honest Value',
    detail: 'Crafted to turn everyday cravings and milestone celebrations into memories worth sharing.',
  },
];

export default function AboutSection() {
  return (
    <section
      id="about"
      className="w-full bg-[#F7EFE4] text-[#3B170B] py-12 sm:py-16 lg:py-20"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 space-y-8">
        {/* Top Rounded White Story Panel */}
        <div className="bg-white rounded-[28px] sm:rounded-[36px] border border-[#3B170B]/10 shadow-sm p-6 sm:p-10 lg:p-14 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div>
              <span className="text-[11px] uppercase tracking-[0.22em] font-extrabold text-[#6A331C]">
                About Seri&apos;s Hub
              </span>
              <h2 className="mt-4 font-chunky text-4xl sm:text-5xl lg:text-6xl uppercase text-[#3B170B] leading-[0.98]">
                A JOURNEY OF PASSION &amp; HOMEMADE GOODNESS
              </h2>
              <p className="mt-5 text-sm sm:text-base text-[#6A331C] max-w-2xl leading-relaxed font-medium">
                Every dessert at Seri&apos;s Hub carries a decade-long story of friendship, patience, and honest ingredients—from our first home oven in 2014 to our Kottakkal dessert house today.
              </p>
            </div>

            {/* Original Seri's Hub Brand Emblem */}
            <div className="mt-8 pt-6 border-t border-[#3B170B]/10 flex items-center gap-4">
              <div className="w-20 h-20 sm:w-24 sm:h-24 bg-[#F7EFE4] rounded-full p-1 flex items-center justify-center shrink-0 border-2 border-[#3B170B]/15 shadow-xs">
                <img
                  src="/images/seris-logo.png"
                  alt="Seri's Hub Original Logo"
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <p className="font-chunky text-2xl sm:text-3xl text-[#3B170B] leading-none">
                  Seri&apos;s Hub<span className="text-[#FF6B1A]">.</span>
                </p>
                <p className="mt-1.5 text-xs uppercase tracking-[0.18em] text-[#6A331C] font-bold">
                  Homemade Goodness. Made to be Shared.
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 relative rounded-[24px] overflow-hidden min-h-[320px] sm:min-h-[380px] bg-[#FDDD22] p-3">
            <img
              src="/images/pastry-assortment.webp"
              alt="Seri's Hub Artisan Patisserie Craft"
              loading="lazy"
              className="w-full h-full min-h-[300px] sm:min-h-[360px] object-cover rounded-[18px]"
            />
            <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-xs text-[#3B170B] p-4 rounded-2xl border border-[#3B170B]/15 shadow-sm">
              <p className="text-[10px] uppercase tracking-[0.2em] text-[#6A331C] font-extrabold">
                Fresh Baking Philosophy
              </p>
              <p className="mt-1 text-xs sm:text-sm font-medium text-[#3B170B] leading-relaxed">
                Small-batch recipes prepared daily with real butter, Belgian cocoa, and zero artificial shortcuts.
              </p>
            </div>
          </div>
        </div>

        {/* Timeline Chapters with Subtle Choco-Chip Bakery Backdrop */}
        <div className="relative rounded-[28px] sm:rounded-[36px] bg-[#EFE0D2] border border-[#3B170B]/10 p-5 sm:p-8 overflow-hidden">
          {/* Subtle Scattered Chocolate Chips Pattern */}
          <svg
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 w-full h-full opacity-[0.09] text-[#3B170B]"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <pattern
                id="choco-chips-pattern"
                width="140"
                height="140"
                patternUnits="userSpaceOnUse"
              >
                {/* Chocolate Chip 1 */}
                <path d="M24 28 C24 20, 32 14, 34 10 C36 15, 44 20, 44 28 C44 33, 39 36, 34 36 C29 36, 24 33, 24 28 Z" fill="currentColor" />
                {/* Chocolate Chunk 2 */}
                <rect x="92" y="22" width="16" height="13" rx="3" transform="rotate(18 100 28)" fill="currentColor" />
                {/* Chocolate Chip 3 */}
                <path d="M62 82 C62 75, 68 70, 70 66 C72 70, 78 75, 78 82 C78 86, 74 89, 70 89 C66 89, 62 86, 62 82 Z" fill="currentColor" />
                {/* Cocoa Nib 4 */}
                <ellipse cx="22" cy="108" rx="7" ry="5" transform="rotate(-24 22 108)" fill="currentColor" />
                {/* Chocolate Chunk 5 */}
                <rect x="104" y="96" width="14" height="12" rx="3" transform="rotate(-14 111 102)" fill="currentColor" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#choco-chips-pattern)" />
          </svg>

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-3 gap-6">
            {STORY_CHAPTERS.map((ch, idx) => (
              <motion.article
                key={ch.year}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                className="relative bg-white/95 backdrop-blur-xs rounded-[24px] border border-[#3B170B]/10 p-7 sm:p-8 shadow-sm hover:-translate-y-1 transition-transform duration-300 overflow-hidden"
              >
                <div className="flex items-center justify-between gap-2 pb-4 border-b border-[#3B170B]/10">
                  <div>
                    <span className="font-chunky text-4xl sm:text-5xl text-[#3B170B] leading-none block">
                      {ch.year}
                    </span>
                    <span className="mt-2 block w-10 h-1 rounded-full bg-[#FDDD22]" />
                  </div>
                  <span className="text-[11px] uppercase tracking-wider font-bold text-[#6A331C]">
                    {ch.location}
                  </span>
                </div>
                <h3 className="mt-5 font-display-round font-bold text-2xl text-[#3B170B]">
                  {ch.title}
                </h3>
                <p className="mt-2.5 text-sm text-[#6A331C] leading-relaxed">
                  {ch.body}
                </p>
              </motion.article>
            ))}
          </div>
        </div>

        {/* Ingredients & Philosophy Strip */}
        <div className="relative bg-[#3B170B] text-[#F7EFE4] rounded-[28px] sm:rounded-[36px] p-6 sm:p-10 lg:p-12 overflow-hidden">
          {/* Subtle Warm Radial Glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 w-80 h-80 rounded-full opacity-15"
            style={{
              background: 'radial-gradient(circle, #FDDD22 0%, rgba(59,23,11,0) 70%)',
            }}
          />

          <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
            {PHILOSOPHY.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="bg-[#4B2011]/85 border border-[#F7EFE4]/10 rounded-[24px] p-6 sm:p-7 flex flex-col justify-between hover:border-[#FDDD22]/50 transition-colors"
                >
                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <div className="w-11 h-11 rounded-2xl bg-[#FDDD22] text-[#3B170B] flex items-center justify-center shadow-xs">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="font-chunky text-2xl text-[#FDDD22]/40">
                        {item.step}
                      </span>
                    </div>

                    <h4 className="font-display-round font-bold text-xl sm:text-2xl text-white leading-snug">
                      {item.title}
                    </h4>
                    <p className="mt-2.5 text-sm text-[#F7EFE4]/80 leading-relaxed">
                      {item.detail}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
