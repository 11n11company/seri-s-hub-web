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

function CornerFlourish({ className = '' }) {
  return (
    <svg
      viewBox="0 0 80 80"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none w-16 h-16 text-[#9B6E32]/30 ${className}`}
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

function StoryBookSpread({ leftPage, rightPage }) {
  return (
    <div className="relative rounded-[20px] p-1.5 sm:p-2 bg-[#C8A169]/35 shadow-[0_14px_34px_rgba(67,23,7,0.12)] border border-[#9B6E32]/25">
      <div className="grid grid-cols-1 lg:grid-cols-2 rounded-[16px] overflow-hidden border border-[#9B6E32]/35 bg-[#F6E6C6]">
        {/* Left Page */}
        <div
          className="relative p-7 sm:p-10 lg:p-12 border-b lg:border-b-0 lg:border-r border-[#9B6E32]/30"
          style={{
            background:
              'linear-gradient(90deg, #EBD3A4 0%, #F7EAD0 14%, #F8EED8 86%, #E5C893 100%)',
          }}
        >
          <CornerFlourish className="absolute top-3 left-3" />
          <CornerFlourish className="absolute bottom-3 left-3 -scale-y-100" />
          <div className="relative z-10">{leftPage}</div>
        </div>

        {/* Right Page */}
        <div
          className="relative p-7 sm:p-10 lg:p-12"
          style={{
            background:
              'linear-gradient(90deg, #E5C893 0%, #F8EED8 14%, #F7EAD0 86%, #EBD3A4 100%)',
          }}
        >
          <CornerFlourish className="absolute top-3 right-3 -scale-x-100" />
          <CornerFlourish className="absolute bottom-3 right-3 -scale-x-100 -scale-y-100" />
          <div className="relative z-10">{rightPage}</div>
        </div>
      </div>
    </div>
  );
}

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

        {/* Full Story Storybook Spreads */}
        <div className="space-y-8">
          {/* Open Book Spread 1: 2014 Jeddah & 2018 Kottakkal */}
          <StoryBookSpread
            leftPage={
              <div className="space-y-4 text-[#431707]">
                <span className="text-[11px] uppercase tracking-[0.24em] font-extrabold text-[#7A4B1E]">
                  Chapter I — 2014, Jeddah
                </span>
                <h3 className="font-heading-rounded font-extrabold text-3xl sm:text-4xl uppercase leading-none">
                  OUR STORY
                </h3>
                <p className="font-handwritten text-2xl sm:text-[26px] text-[#6A331C] leading-snug">
                  A journey of passion, friendship and homemade goodness.
                </p>
                <div className="space-y-3 text-sm sm:text-[15px] text-[#431707]/90 leading-relaxed">
                  <p>
                    Every brand has a story. Some begin with a business plan, while others grow from a passion that slowly becomes a dream.
                  </p>
                  <p>
                    The story of <strong>SERIS.HUB</strong> began in 2014, in Jeddah, Saudi Arabia, with Sareena and her passion for baking.
                  </p>
                  <p>
                    What started as a personal interest soon grew into a homemade cake business. Sareena began creating cakes, exploring new flavours and sharing her baking skills with others through baking classes. Her dedication and enthusiasm gradually helped her turn a passion into something more meaningful.
                  </p>
                  <p>
                    Throughout this journey, her friends Fathima and Rubeena stood by her, offering their encouragement and support. Their friendship became an important part of the journey as Sareena continued to develop her skills and grow her business.
                  </p>
                </div>
              </div>
            }
            rightPage={
              <div className="space-y-4 text-[#431707]">
                <span className="text-[11px] uppercase tracking-[0.24em] font-extrabold text-[#7A4B1E]">
                  Chapter II — 2018, Kerala
                </span>
                <h3 className="font-heading-rounded font-extrabold text-2xl sm:text-3xl uppercase leading-tight">
                  A NEW CHAPTER IN KOTTAKKAL
                </h3>
                <div className="space-y-3 text-sm sm:text-[15px] text-[#431707]/90 leading-relaxed pt-1">
                  <p>
                    In 2018, after returning to Kerala, Sareena brought her baking journey back home to Kottakkal.
                  </p>
                  <p>
                    Starting from her own kitchen, she continued her homemade cake business, preparing cakes for customers and building connections through every order. With patience, dedication and a commitment to quality, what began as a small home-based venture continued to grow.
                  </p>
                  <p>
                    Every cake carried the care of homemade preparation and the experience she had gained over the years.
                  </p>
                </div>
              </div>
            }
          />

          {/* Open Book Spread 2: 2026 Dedicated Space, Beliefs & Continuation */}
          <StoryBookSpread
            leftPage={
              <div className="space-y-4 text-[#431707]">
                <span className="text-[11px] uppercase tracking-[0.24em] font-extrabold text-[#7A4B1E]">
                  Chapter III — 2026, SERIS.HUB
                </span>
                <h3 className="font-heading-rounded font-extrabold text-2xl sm:text-3xl uppercase leading-tight">
                  FROM A HOME KITCHEN TO A PLACE OF OUR OWN
                </h3>
                <div className="space-y-3 text-sm sm:text-[15px] text-[#431707]/90 leading-relaxed pt-1">
                  <p>Years passed, experiences grew, and a new dream began to take shape.</p>
                  <p>
                    In 2026, Sareena, Fathima and Rubeena came together with a vision to take this journey one step further — transforming the homemade cake and dessert business into a dedicated space in Kottakkal.
                  </p>
                  <p className="font-bold text-[#310E05]">
                    And that is how SERIS.HUB came to life.
                  </p>
                  <p>
                    It is a new chapter built upon years of experience, the strength of friendship and the desire to bring homemade cakes and desserts closer to people.
                  </p>
                  <p>
                    While the business is growing into a new space, the heart of what we do remains connected to our beginnings: creating quality cakes and desserts with the care and attention of homemade preparation.
                  </p>
                </div>
              </div>
            }
            rightPage={
              <div className="space-y-5 text-[#431707]">
                <div>
                  <h3 className="font-heading-rounded font-extrabold text-2xl sm:text-3xl uppercase leading-tight">
                    WHAT WE BELIEVE IN
                  </h3>
                  <div className="mt-3 space-y-2.5 text-sm text-[#431707]/90 leading-relaxed">
                    <p>
                      At SERIS.HUB, we believe that good food should bring happiness without making people spend more than they need to.
                    </p>
                    <p className="font-bold text-[#310E05]">
                      Our philosophy is simple: homemade quality, great taste and value for money.
                    </p>
                    <p>
                      From cakes and brownies to a variety of desserts, we focus on quality ingredients, careful preparation and flavours worth coming back for.
                    </p>
                    <p>
                      We want every customer to find something special, whether it is a dessert for an everyday craving, a cake for a celebration or something to share with the people they love.
                    </p>
                    <p>
                      For us, it is not just about making and selling desserts. It is about creating experiences, building trust and becoming a part of people&apos;s little moments of happiness.
                    </p>
                  </div>
                </div>

                <div className="pt-4 border-t border-[#9B6E32]/30">
                  <h4 className="font-heading-rounded font-extrabold text-xl uppercase leading-tight">
                    THE STORY CONTINUES…
                  </h4>
                  <div className="mt-2.5 space-y-2 text-sm text-[#431707]/90 leading-relaxed">
                    <p>
                      From Jeddah in 2014, to a home-based cake business in Kottakkal in 2018, and now to a new beginning in 2026, every chapter has brought us closer to where we are today.
                    </p>
                    <p>
                      What began with Sareena&apos;s passion for baking, supported by friendship, has grown into something bigger. We are proud of our beginnings, grateful for the journey and excited to welcome everyone into the next chapter.
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-[#9B6E32]/25 flex flex-wrap items-baseline justify-between gap-2">
                    <span className="font-heading-rounded font-extrabold text-lg tracking-wider">
                      SERIS.HUB
                    </span>
                    <span className="font-handwritten text-xl text-[#6A331C]">
                      Homemade goodness. Made to be shared.
                    </span>
                  </div>
                </div>
              </div>
            }
          />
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
