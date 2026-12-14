import React from 'react';
import { motion } from 'framer-motion';

const STORY_CHAPTERS = [
  {
    year: '2014',
    title: 'Where Passion Began',
    image: '/images/story-2014.webp',
    alt: 'Sifted flour, whisk, and fresh farm eggs from our 2014 beginnings',
    body: "SERI'S HUB began with Sareena and her love for home-baked cakes and classes, supported every step of the way by her friends Fathima and Rubeena.",
  },
  {
    year: '2018',
    title: 'Home Kitchen Roots',
    image: '/images/story-2018.webp',
    alt: 'Handcrafting celebration cakes in Kottakkal in 2018',
    body: 'Returning to Kerala, Sareena brought her craft home to Kottakkal—building lasting trust with every celebration cake baked from scratch.',
  },
  {
    year: '2026',
    title: 'Our Dedicated Atelier',
    image: '/images/story-2026-atelier.webp',
    alt: "Seri's Hub Atelier storefront in Kottakkal",
    body: 'Sareena, Fathima, and Rubeena united to open a dedicated dessert and cake space rooted in warmth, friendship, and homemade care.',
  },
  {
    year: '2026',
    title: 'Collaboration with 8It Cafe',
    image: '/images/story-2026-8it.webp',
    alt: "Seri's Hub x 8It Cafe collaboration",
    isCollab: true,
    body: "A new collaboration bringing Seri's Hub desserts and cakes to the 8It Cafe experience.",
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
      className="w-full bg-[#FFF5EB] text-[#431707] py-12 sm:py-16 lg:py-20"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 space-y-10">
        {/* Top Brand Intro Panel */}
        <div className="bg-white rounded-[28px] sm:rounded-[36px] border border-[#431707]/10 shadow-sm p-6 sm:p-10 lg:p-14 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div>
              <span className="text-[11px] uppercase tracking-[0.22em] font-extrabold text-[#431707]/70">
                About Seri&apos;s Hub
              </span>
              <h2 className="mt-4 font-heading-rounded font-extrabold text-3xl sm:text-5xl lg:text-[54px] uppercase text-[#431707] leading-[0.98]">
                A JOURNEY OF PASSION &amp; HOMEMADE GOODNESS
              </h2>
              <p className="mt-5 text-sm sm:text-base text-[#431707]/80 max-w-2xl leading-relaxed font-medium">
                Every dessert at Seri&apos;s Hub carries a decade-long story of friendship, patience, and honest ingredients—from our first home oven in 2014 to our Kottakkal dessert house today.
              </p>
            </div>

            {/* Original Seri's Hub Brand Emblem */}
            <div className="mt-8 pt-6 border-t border-[#431707]/10 flex items-center gap-4">
              <div className="w-20 h-20 sm:w-24 sm:h-24 bg-[#FFF5EB] rounded-full p-1 flex items-center justify-center shrink-0 border-2 border-[#431707]/15 shadow-xs">
                <img
                  src="/images/seris-logo.png"
                  alt="Seri's Hub Original Logo"
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <p className="font-heading-rounded font-extrabold text-2xl sm:text-3xl text-[#431707] leading-none">
                  Seri&apos;s Hub.
                </p>
                <p className="mt-1.5 text-xs uppercase tracking-[0.18em] text-[#431707]/70 font-bold">
                  Homemade Goodness. Made to be Shared.
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 relative rounded-[24px] overflow-hidden min-h-[320px] sm:min-h-[380px] bg-[#FFD21C] p-3">
            <img
              src="/images/pastry-assortment.webp"
              alt="Seri's Hub Artisan Patisserie Craft"
              loading="lazy"
              className="w-full h-full min-h-[300px] sm:min-h-[360px] object-cover rounded-[18px]"
            />
            <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-xs text-[#431707] p-4 rounded-2xl border border-[#431707]/15 shadow-sm">
              <p className="text-[10px] uppercase tracking-[0.2em] text-[#431707]/70 font-extrabold">
                Fresh Baking Philosophy
              </p>
              <p className="mt-1 text-xs sm:text-sm font-medium text-[#431707] leading-relaxed">
                Small-batch recipes prepared daily with real butter, Belgian cocoa, and zero artificial shortcuts.
              </p>
            </div>
          </div>
        </div>

        {/* Horizontal Story Timeline (2014 -> 2018 -> 2026 -> 2026 8IT Cafe) */}
        <div className="bg-white rounded-[28px] sm:rounded-[36px] border border-[#431707]/10 shadow-sm px-6 sm:px-10 lg:px-14 py-6 sm:py-10">
          <div className="divide-y divide-[#431707]/10">
            {STORY_CHAPTERS.map((ch, idx) => (
              <motion.article
                key={`${ch.year}-${ch.title}`}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                className={`py-7 sm:py-8 grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 items-center ${
                  ch.isCollab
                    ? 'bg-[#0B4628] text-[#FAF3E0] rounded-2xl px-6 sm:px-8 mt-4'
                    : ''
                }`}
              >
                {/* Left Photo */}
                <div className="md:col-span-4 lg:col-span-3">
                  <div className="rounded-2xl overflow-hidden aspect-[16/10] bg-[#F2D9C2] shadow-xs">
                    <img
                      src={ch.image}
                      alt={ch.alt}
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>

                {/* Middle Pill + Year */}
                <div
                  className={`md:col-span-3 lg:col-span-2 flex md:flex-col items-center md:items-start gap-4 md:gap-2 md:border-r md:pr-6 ${
                    ch.isCollab ? 'md:border-[#FAF3E0]/20' : 'md:border-[#431707]/15'
                  }`}
                >
                  <span
                    className={`w-10 h-1.5 rounded-full block ${
                      ch.isCollab ? 'bg-[#FAF3E0]' : 'bg-[#FFD21C]'
                    }`}
                  />
                  <span
                    className={`font-heading-rounded font-extrabold text-3xl sm:text-4xl leading-none ${
                      ch.isCollab ? 'text-[#FAF3E0]' : 'text-[#431707]'
                    }`}
                  >
                    {ch.year}
                  </span>
                </div>

                {/* Right Title & Description */}
                <div className="md:col-span-5 lg:col-span-7">
                  <h3
                    className={`font-heading-rounded font-bold text-2xl sm:text-[26px] leading-tight ${
                      ch.isCollab ? 'text-[#FAF3E0]' : 'text-[#431707]'
                    }`}
                  >
                    {ch.title}
                  </h3>
                  <p
                    className={`mt-2 text-sm sm:text-[15px] leading-relaxed max-w-2xl ${
                      ch.isCollab ? 'text-[#FAF3E0]/85' : 'text-[#431707]/80'
                    }`}
                  >
                    {ch.body}
                  </p>
                </div>
              </motion.article>
            ))}
          </div>

          {/* Bottom Collaboration Lockup: Seri's Hub x 8It */}
          <div className="mt-6 pt-8 border-t border-[#431707]/10 flex items-center justify-center gap-6 sm:gap-10">
            <span className="hidden sm:block h-px flex-1 max-w-[140px] bg-[#431707]/20" />

            <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-7">
              <div className="flex items-center gap-2.5">
                <div className="w-11 h-11 bg-[#FFF5EB] rounded-full p-0.5 flex items-center justify-center overflow-hidden border border-[#431707]/15">
                  <img
                    src="/images/seris-logo.png"
                    alt="Seri's Hub"
                    className="w-full h-full object-contain"
                  />
                </div>
                <div className="leading-none">
                  <span className="font-handwritten font-bold text-2xl sm:text-3xl text-[#431707] block">
                    Seri&apos;s Hub
                  </span>
                  <span className="text-[8px] sm:text-[9px] uppercase tracking-[0.26em] font-bold text-[#431707]/70 block mt-0.5">
                    DESSERTS
                  </span>
                </div>
              </div>

              <span className="text-xl sm:text-2xl font-light text-[#431707]/70 select-none">
                ×
              </span>

              <div className="flex items-center gap-3 bg-[#0B4628] text-[#FAF3E0] px-4 py-2 rounded-full shadow-xs">
                <img
                  src="/images/8it-logo.webp"
                  alt="8It Cafe Logo"
                  className="w-10 h-10 rounded-full object-cover shrink-0"
                />
                <div className="leading-none text-left pr-1">
                  <span className="font-heading-rounded font-extrabold text-lg sm:text-xl text-[#FAF3E0] tracking-tight block">
                    8It Cafe
                  </span>
                  <span className="text-[9px] text-[#FAF3E0]/85 font-medium block mt-0.5">
                    Ate It. Loved It. <em className="font-bold">That&apos;s It</em>
                  </span>
                </div>
              </div>
            </div>

            <span className="hidden sm:block h-px flex-1 max-w-[140px] bg-[#431707]/20" />
          </div>
        </div>

        {/* Ingredients & Philosophy Strip */}
        <div className="bg-[#431707] text-[#FFF5EB] rounded-[28px] sm:rounded-[36px] p-8 sm:p-10 lg:p-12 grid grid-cols-1 md:grid-cols-3 gap-8">
          {PHILOSOPHY.map((item) => (
            <div key={item.title} className="space-y-3">
              <span className="inline-block w-10 h-1.5 rounded-full bg-[#FFD21C]" />
              <h4 className="font-heading-rounded font-bold text-xl sm:text-2xl text-white leading-snug">
                {item.title}
              </h4>
              <p className="text-sm text-[#FFF5EB]/80 leading-relaxed">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
