import React from 'react';
import { motion } from 'framer-motion';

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
    title: 'Single-Origin Chocolate & Real Butter',
    detail: '70% Belgian dark couverture, Madagascar vanilla bean, and cultured butter—never compound substitutes.',
  },
  {
    title: 'Baked Fresh Every Morning',
    detail: 'Small-batch sponges, crackle-top brownies, and sablé cookies pulled warm from our ovens daily.',
  },
  {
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
              <span className="inline-block bg-[#FDDD22] text-[#3B170B] border border-[#3B170B]/20 text-[11px] uppercase tracking-[0.2em] font-extrabold px-3.5 py-1 rounded-full">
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
              <p className="text-[10px] uppercase tracking-[0.2em] text-[#1BA94C] font-extrabold">
                Fresh Baking Philosophy
              </p>
              <p className="mt-1 text-xs sm:text-sm font-medium text-[#3B170B] leading-relaxed">
                Small-batch recipes prepared daily with real butter, Belgian cocoa, and zero artificial shortcuts.
              </p>
            </div>
          </div>
        </div>

        {/* Timeline Chapters */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {STORY_CHAPTERS.map((ch, idx) => (
            <motion.article
              key={ch.year}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              className="bg-white rounded-[28px] border border-[#3B170B]/10 p-7 sm:p-8 shadow-xs"
            >
              <div className="flex items-center justify-between gap-2 pb-4 border-b border-[#3B170B]/10">
                <span className="font-chunky text-4xl sm:text-5xl text-[#3B170B] leading-none">
                  {ch.year}
                </span>
                <span className={`text-[10px] uppercase tracking-wider font-extrabold px-3 py-1 rounded-full ${ch.badge}`}>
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

        {/* Ingredients & Philosophy Strip */}
        <div className="bg-[#3B170B] text-[#F7EFE4] rounded-[28px] sm:rounded-[36px] p-8 sm:p-10 lg:p-12 grid grid-cols-1 md:grid-cols-3 gap-8">
          {PHILOSOPHY.map((item) => (
            <div key={item.title} className="space-y-3">
              <span className="inline-block w-10 h-1.5 rounded-full bg-[#FDDD22]" />
              <h4 className="font-display-round font-bold text-xl sm:text-2xl text-white leading-snug">
                {item.title}
              </h4>
              <p className="text-sm text-[#F7EFE4]/80 leading-relaxed">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
