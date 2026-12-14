import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';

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

const BOOK_SPREADS = [
  {
    id: 'spread-1',
    pagesLabel: 'Pages 1 – 2',
    left: {
      eyebrow: 'Chapter I • 2014, Jeddah',
      heading: 'OUR STORY',
      subtitle: 'A journey of passion, friendship and homemade goodness.',
      paragraphs: [
        'Every brand has a story. Some begin with a business plan, while others grow from a passion that slowly becomes a dream.',
        'The story of SERIS.HUB began in 2014, in Jeddah, Saudi Arabia, with Sareena and her passion for baking.',
        'What started as a personal interest soon grew into a homemade cake business. Sareena began creating cakes, exploring new flavours and sharing her baking skills with others through baking classes. Her dedication and enthusiasm gradually helped her turn a passion into something more meaningful.',
        'Throughout this journey, her friends Fathima and Rubeena stood by her, offering their encouragement and support. Their friendship became an important part of the journey as Sareena continued to develop her skills and grow her business.',
      ],
    },
    right: {
      eyebrow: 'Chapter II • 2018, Kerala',
      heading: 'A NEW CHAPTER IN KOTTAKKAL',
      paragraphs: [
        'In 2018, after returning to Kerala, Sareena brought her baking journey back home to Kottakkal.',
        'Starting from her own kitchen, she continued her homemade cake business, preparing cakes for customers and building connections through every order. With patience, dedication and a commitment to quality, what began as a small home-based venture continued to grow.',
        'Every cake carried the care of homemade preparation and the experience she had gained over the years.',
      ],
    },
  },
  {
    id: 'spread-2',
    pagesLabel: 'Pages 3 – 4',
    left: {
      eyebrow: 'Chapter III • 2026, SERIS.HUB',
      heading: 'FROM A HOME KITCHEN TO A PLACE OF OUR OWN',
      paragraphs: [
        'Years passed, experiences grew, and a new dream began to take shape.',
        'In 2026, Sareena, Fathima and Rubeena came together with a vision to take this journey one step further — transforming the homemade cake and dessert business into a dedicated space in Kottakkal.',
        'And that is how SERIS.HUB came to life.',
        'It is a new chapter built upon years of experience, the strength of friendship and the desire to bring homemade cakes and desserts closer to people.',
        'While the business is growing into a new space, the heart of what we do remains connected to our beginnings: creating quality cakes and desserts with the care and attention of homemade preparation.',
      ],
    },
    right: {
      eyebrow: 'Chapter IV • Our Promise',
      heading: 'WHAT WE BELIEVE IN',
      paragraphs: [
        'At SERIS.HUB, we believe that good food should bring happiness without making people spend more than they need to.',
        'Our philosophy is simple: homemade quality, great taste and value for money.',
        'From cakes and brownies to a variety of desserts, we focus on quality ingredients, careful preparation and flavours worth coming back for.',
        'We want every customer to find something special, whether it is a dessert for an everyday craving, a cake for a celebration or something to share with the people they love.',
        "For us, it is not just about making and selling desserts. It is about creating experiences, building trust and becoming a part of people's little moments of happiness.",
      ],
    },
  },
  {
    id: 'spread-3',
    pagesLabel: 'Pages 5 – 6',
    left: {
      eyebrow: 'Chapter V • Looking Ahead',
      heading: 'THE STORY CONTINUES…',
      paragraphs: [
        'From Jeddah in 2014, to a home-based cake business in Kottakkal in 2018, and now to a new beginning in 2026, every chapter has brought us closer to where we are today.',
        "What began with Sareena's passion for baking, supported by friendship, has grown into something bigger.",
        'We are proud of our beginnings, grateful for the journey and excited to welcome everyone into the next chapter.',
      ],
    },
    right: {
      isClosingSeal: true,
    },
  },
];

function CornerFlourish({ className = '' }) {
  return (
    <svg
      viewBox="0 0 80 80"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none w-14 h-14 text-[#9B6E32]/30 ${className}`}
    >
      <path
        d="M8 72 C12 44, 24 22, 68 10 M16 58 C28 54, 34 42, 30 30 M32 40 C46 42, 56 32, 60 20"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <circle cx="68" cy="10" r="3" fill="currentColor" />
      <circle cx="30" cy="30" r="2.5" fill="currentColor" />
      <circle cx="60" cy="20" r="2.5" fill="currentColor" />
    </svg>
  );
}

export default function AboutSection() {
  const [[spreadIdx, direction], setSpreadState] = useState([0, 1]);
  const current = BOOK_SPREADS[spreadIdx];

  const paginate = (newDirection) => {
    setSpreadState(([prev]) => [
      (prev + newDirection + BOOK_SPREADS.length) % BOOK_SPREADS.length,
      newDirection,
    ]);
  };

  const goToSpread = (targetIdx) => {
    setSpreadState(([prev]) => [targetIdx, targetIdx >= prev ? 1 : -1]);
  };

  const handleDragEnd = (_, info) => {
    if (info.offset.x < -45) paginate(1);
    else if (info.offset.x > 45) paginate(-1);
  };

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

        {/* Single Bound Hardcover 3D Page-Flipping Storybook */}
        <div className="max-w-[960px] mx-auto space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-4 px-1">
            <span className="text-xs uppercase tracking-[0.2em] font-bold text-[#431707]/70">
              {current.pagesLabel} • Swipe or click to flip pages
            </span>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => paginate(-1)}
                aria-label="Previous story pages"
                className="w-10 h-10 rounded-full bg-white border border-[#431707]/15 text-[#431707] flex items-center justify-center hover:bg-[#FFD21C] transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() => paginate(1)}
                aria-label="Next story pages"
                className="w-10 h-10 rounded-full bg-[#FFD21C] text-[#310E05] flex items-center justify-center hover:bg-[#431707] hover:text-white transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Dark-Chocolate Leather Hardcover Binding */}
          <div
            className="relative rounded-[22px] p-3 sm:p-4 lg:p-5 bg-[#431707] shadow-[0_24px_48px_rgba(49,14,5,0.28)] border-2 border-[#310E05]"
            style={{ perspective: '1800px' }}
          >
            {/* Subtle Gold Foil Inner Cover Trim */}
            <div className="relative rounded-[14px] p-1 sm:p-1.5 bg-[#E6CE9F] border border-[#C9AE49]/50 shadow-inner">
              {/* Layered Paper Stack Edge Effect */}
              <div className="relative rounded-[10px] bg-[#D8BC88] p-[3px] shadow-md">
                <AnimatePresence mode="wait" custom={direction}>
                  <motion.div
                    key={current.id}
                    custom={direction}
                    drag="x"
                    dragConstraints={{ left: 0, right: 0 }}
                    dragElastic={0.14}
                    onDragEnd={handleDragEnd}
                    initial={{
                      rotateY: direction > 0 ? 55 : -55,
                      opacity: 0,
                      scale: 0.97,
                    }}
                    animate={{
                      rotateY: 0,
                      opacity: 1,
                      scale: 1,
                    }}
                    exit={{
                      rotateY: direction > 0 ? -55 : 55,
                      opacity: 0,
                      scale: 0.97,
                    }}
                    transition={{
                      duration: 0.42,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    style={{ transformStyle: 'preserve-3d', transformOrigin: 'center center' }}
                    className="relative grid grid-cols-1 lg:grid-cols-2 rounded-[8px] overflow-hidden border border-[#9B6E32]/40 bg-[#F6E6C6] cursor-grab active:cursor-grabbing select-none"
                  >
                    {/* Center Bound Spine Shadow Overlay (Desktop) */}
                    <div
                      aria-hidden="true"
                      className="hidden lg:block pointer-events-none absolute inset-y-0 left-1/2 -translate-x-1/2 w-10 z-20"
                      style={{
                        background:
                          'linear-gradient(90deg, rgba(67,23,7,0) 0%, rgba(67,23,7,0.16) 45%, rgba(49,14,5,0.28) 50%, rgba(67,23,7,0.16) 55%, rgba(67,23,7,0) 100%)',
                      }}
                    />

                    {/* Left Page */}
                    <div
                      className="relative p-7 sm:p-9 lg:p-11 min-h-[430px] sm:min-h-[500px] border-b lg:border-b-0 lg:border-r border-[#9B6E32]/30 flex flex-col justify-between"
                      style={{
                        background:
                          'linear-gradient(90deg, #E7CB97 0%, #F7EAD0 10%, #FAF1DD 88%, #E1C28A 100%)',
                      }}
                    >
                      <CornerFlourish className="absolute top-3 left-3" />
                      <CornerFlourish className="absolute bottom-3 left-3 -scale-y-100" />
                      <div className="relative z-10 space-y-3.5 text-[#431707]">
                        <span className="text-[11px] uppercase tracking-[0.22em] font-extrabold text-[#7A4B1E] block">
                          {current.left.eyebrow}
                        </span>
                        <h3 className="font-heading-rounded font-extrabold text-2xl sm:text-3xl uppercase leading-tight">
                          {current.left.heading}
                        </h3>
                        {current.left.subtitle && (
                          <p className="font-handwritten text-2xl text-[#6A331C] leading-snug">
                            {current.left.subtitle}
                          </p>
                        )}
                        <div className="space-y-2.5 text-sm text-[#431707]/90 leading-relaxed pt-1">
                          {current.left.paragraphs.map((p) => (
                            <p key={p}>{p}</p>
                          ))}
                        </div>
                      </div>
                      <span className="relative z-10 mt-6 text-[11px] font-bold tracking-widest text-[#7A4B1E]/75">
                        0{spreadIdx * 2 + 1}
                      </span>
                    </div>

                    {/* Right Page */}
                    <div
                      className="relative p-7 sm:p-9 lg:p-11 min-h-[430px] sm:min-h-[500px] flex flex-col justify-between"
                      style={{
                        background:
                          'linear-gradient(90deg, #E1C28A 0%, #FAF1DD 12%, #F7EAD0 90%, #E7CB97 100%)',
                      }}
                    >
                      <CornerFlourish className="absolute top-3 right-3 -scale-x-100" />
                      <CornerFlourish className="absolute bottom-3 right-3 -scale-x-100 -scale-y-100" />

                      {current.right.isClosingSeal ? (
                        <div className="relative z-10 flex-1 flex flex-col items-center justify-center text-center py-6">
                          <div className="w-28 h-28 bg-white rounded-full p-1.5 flex items-center justify-center overflow-hidden border-2 border-[#9B6E32]/40 shadow-sm">
                            <img
                              src="/images/seris-logo.png"
                              alt="Seri's Hub Seal"
                              className="w-full h-full object-contain"
                            />
                          </div>
                          <h3 className="mt-5 font-heading-rounded font-extrabold text-3xl text-[#431707] tracking-wide">
                            SERIS.HUB
                          </h3>
                          <p className="mt-2 font-handwritten text-2xl sm:text-3xl text-[#6A331C]">
                            Homemade goodness. Made to be shared.
                          </p>
                        </div>
                      ) : (
                        <div className="relative z-10 space-y-3.5 text-[#431707]">
                          <span className="text-[11px] uppercase tracking-[0.22em] font-extrabold text-[#7A4B1E] block">
                            {current.right.eyebrow}
                          </span>
                          <h3 className="font-heading-rounded font-extrabold text-2xl sm:text-3xl uppercase leading-tight">
                            {current.right.heading}
                          </h3>
                          <div className="space-y-2.5 text-sm text-[#431707]/90 leading-relaxed pt-1">
                            {current.right.paragraphs.map((p) => (
                              <p key={p}>{p}</p>
                            ))}
                          </div>
                        </div>
                      )}

                      <span className="relative z-10 mt-6 text-[11px] font-bold tracking-widest text-[#7A4B1E]/75 text-right">
                        0{spreadIdx * 2 + 2}
                      </span>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            {/* Ribbon Bookmark Accent */}
            <div
              aria-hidden="true"
              className="hidden sm:block absolute -bottom-3 left-1/2 -translate-x-1/2 w-5 h-7 bg-[#FFD21C] shadow-sm"
              style={{ clipPath: 'polygon(0 0, 100% 0, 100% 100%, 50% 72%, 0 100%)' }}
            />
          </div>

          {/* Page Dots */}
          <div className="flex items-center justify-center gap-2 pt-3">
            {BOOK_SPREADS.map((sp, i) => (
              <button
                key={sp.id}
                type="button"
                onClick={() => goToSpread(i)}
                aria-label={`Go to ${sp.pagesLabel}`}
                className={`h-2.5 rounded-full transition-all cursor-pointer ${
                  i === spreadIdx ? 'w-8 bg-[#431707]' : 'w-2.5 bg-[#431707]/25 hover:bg-[#431707]/50'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Horizontal Story Timeline (2014 -> 2018 -> 2026 -> 2026 8It Cafe) */}
        <div className="bg-white rounded-[28px] sm:rounded-[36px] border border-[#431707]/10 shadow-sm px-6 sm:px-10 lg:px-14 py-6 sm:py-10">
          <div className="divide-y divide-[#431707]/10">
            {STORY_CHAPTERS.map((ch, idx) => (
              <motion.article
                key={`${ch.year}-${ch.title}`}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                className="py-7 sm:py-8 grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 items-center"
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

                {/* Middle Yellow Pill + Year */}
                <div className="md:col-span-3 lg:col-span-2 flex md:flex-col items-center md:items-start gap-4 md:gap-2 md:border-r md:border-[#431707]/15 md:pr-6">
                  <span className="w-10 h-1.5 rounded-full bg-[#FFD21C] block" />
                  <span className="font-heading-rounded font-extrabold text-3xl sm:text-4xl text-[#431707] leading-none">
                    {ch.year}
                  </span>
                </div>

                {/* Right Title & Description */}
                <div className="md:col-span-5 lg:col-span-7">
                  <h3 className="font-heading-rounded font-bold text-2xl sm:text-[26px] text-[#431707] leading-tight">
                    {ch.title}
                  </h3>
                  <p className="mt-2 text-sm sm:text-[15px] text-[#431707]/80 leading-relaxed max-w-2xl">
                    {ch.body}
                  </p>
                </div>
              </motion.article>
            ))}
          </div>

          {/* Bottom Collaboration Lockup: Seri's Hub x 8It */}
          <div className="mt-6 pt-8 border-t border-[#431707]/10 flex items-center justify-center gap-6 sm:gap-10">
            <span className="hidden sm:block h-px flex-1 max-w-[140px] bg-[#431707]/20" />

            <div className="flex flex-wrap items-center justify-center gap-5 sm:gap-8">
              <div className="flex items-center gap-3">
                <div className="w-16 h-16 sm:w-20 sm:h-20 bg-[#FFF5EB] rounded-full p-1 flex items-center justify-center overflow-hidden border border-[#431707]/15 shadow-xs shrink-0">
                  <img
                    src="/images/seris-logo.png"
                    alt="Seri's Hub Logo"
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

              <span className="text-2xl sm:text-3xl font-light text-[#431707]/70 select-none">
                ×
              </span>

              <div className="flex items-center gap-3">
                <img
                  src="/images/8it-logo.webp"
                  alt="8It — Ate It. Loved It. That's It"
                  className="w-16 h-16 sm:w-20 sm:h-20 rounded-full object-cover shadow-xs shrink-0"
                />
                <div className="leading-none text-left">
                  <span className="font-heading-rounded font-extrabold text-xl sm:text-2xl text-[#0B4628] tracking-tight block">
                    8It Cafe
                  </span>
                  <span className="text-[10px] sm:text-[11px] text-[#0B4628]/85 font-semibold block mt-1">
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
