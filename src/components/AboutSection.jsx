import React from 'react';
import { motion } from 'framer-motion';

const STORY_CHAPTERS = [
  {
    year: '2014',
    location: 'Jeddah, Saudi Arabia',
    title: 'Where Passion Began',
    body: 'SERIS.HUB began with Sareena and her love for home-baked cakes and classes, supported every step of the way by her friends Fathima and Rubeena.',
  },
  {
    year: '2018',
    location: 'Kottakkal, Kerala',
    title: 'Home Kitchen Roots',
    body: 'Returning to Kerala, Sareena brought her craft home to Kottakkal—building lasting trust with every celebration cake baked from scratch.',
  },
  {
    year: '2026',
    location: 'SERIS.HUB, Kottakkal',
    title: 'Our Dedicated Atelier',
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
      className="w-full bg-[#EFE0D2] text-[#310300] border-t border-[#310300]/15"
    >
      <div className="max-w-[1600px] mx-auto">
        {/* Top Brand Introduction + Original Logo + Bakery Photography */}
        <div className="grid grid-cols-1 lg:grid-cols-12 border-b border-[#310300]/15">
          <div className="lg:col-span-7 p-8 sm:p-12 lg:p-16 flex flex-col justify-between">
            <div>
              <span className="text-[11px] uppercase tracking-[0.26em] font-bold text-[#A95329]">
                About Seri&apos;s Hub
              </span>
              <h2 className="mt-2 font-editorial text-7xl sm:text-8xl lg:text-[104px] uppercase text-[#310300] leading-[0.82]">
                A JOURNEY OF PASSION &amp; HOMEMADE GOODNESS
              </h2>
              <p className="mt-5 text-base text-[#310300]/80 max-w-2xl leading-relaxed">
                Every dessert at Seri&apos;s Hub carries a decade-long story of friendship, patience, and honest ingredients—from our first home oven in 2014 to our Kottakkal dessert house today.
              </p>
            </div>

            {/* Original Seri's Hub Brand Emblem */}
            <div className="mt-10 pt-8 border-t border-[#310300]/15 flex items-center gap-5">
              <div className="w-24 h-24 bg-white rounded-full p-0.5 flex items-center justify-center shrink-0 shadow-md border border-[#C9AE49]/40">
                <img
                  src="/images/seris-logo.png"
                  alt="Seri's Hub Original Logo"
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <p className="font-condensed text-3xl uppercase text-[#310300] leading-none">
                  Seri&apos;s Hub — Desserts and Cakes
                </p>
                <p className="mt-1 text-xs uppercase tracking-[0.2em] text-[#6A2810] font-semibold">
                  Homemade Goodness. Made to be Shared.
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 bg-[#6A2810] relative min-h-[360px] overflow-hidden">
            <img
              src="/images/pastry-assortment.webp"
              alt="Seri's Hub Artisan Patisserie Craft"
              loading="lazy"
              className="w-full h-full object-cover"
            />
            <div className="absolute bottom-6 left-6 right-6 bg-[#310300]/90 text-[#EFE0D2] p-5 border-l-4 border-[#C9AE49]">
              <p className="text-[10px] uppercase tracking-[0.22em] text-[#C9AE49] font-bold">
                Fresh Baking Philosophy
              </p>
              <p className="mt-1 text-sm leading-relaxed">
                Small-batch recipes prepared daily with real butter, Belgian cocoa, and zero artificial shortcuts.
              </p>
            </div>
          </div>
        </div>

        {/* Timeline Chapters */}
        <div className="grid grid-cols-1 lg:grid-cols-3 divide-y lg:divide-y-0 lg:divide-x divide-[#310300]/15 bg-[#FAF6F0]">
          {STORY_CHAPTERS.map((ch, idx) => (
            <motion.article
              key={ch.year}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              className="p-8 sm:p-10"
            >
              <div className="flex items-baseline justify-between border-b border-[#310300]/15 pb-3">
                <span className="font-editorial text-6xl text-[#6A2810] leading-none">
                  {ch.year}
                </span>
                <span className="text-[11px] uppercase tracking-[0.2em] font-bold text-[#A95329]">
                  {ch.location}
                </span>
              </div>
              <h3 className="mt-5 font-condensed text-3xl uppercase text-[#310300] leading-none">
                {ch.title}
              </h3>
              <p className="mt-3 text-sm text-[#310300]/80 leading-relaxed">
                {ch.body}
              </p>
            </motion.article>
          ))}
        </div>

        {/* Ingredients & Philosophy Strip */}
        <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#EFE0D2]/15 bg-[#310300] text-[#EFE0D2]">
          {PHILOSOPHY.map((item) => (
            <div key={item.title} className="p-8 sm:p-10 lg:p-12">
              <span className="inline-block w-8 h-0.5 bg-[#C9AE49] mb-4" />
              <h4 className="font-condensed text-2xl sm:text-3xl uppercase text-[#EFE0D2] leading-none">
                {item.title}
              </h4>
              <p className="mt-2.5 text-sm text-[#EFE0D2]/80 leading-relaxed">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
