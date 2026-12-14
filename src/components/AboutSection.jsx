import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

const SHOP_PHOTOS = [
  {
    id: 'shop-1',
    label: 'The Dessert Counter',
    image: '/images/pastry-assortment.webp',
    alt: "Seri's Hub Dessert Counter",
  },
  {
    id: 'shop-2',
    label: 'Fresh From Our Oven',
    image: '/images/brownie-stack.webp',
    alt: "Seri's Hub Baking Kitchen",
  },
  {
    id: 'shop-3',
    label: 'Celebration Cakes',
    image: '/images/celebration-cake.webp',
    alt: "Seri's Hub Celebration Cake Display",
  },
];

const STORY_SHEETS = [
  {
    id: 'sheet-1',
    ribbon: '2014 • JEDDAH',
    title: 'OUR STORY',
    subtitle: 'A journey of passion, friendship and homemade goodness.',
    showLogo: true,
    sketch: 'whisk',
    rotate: -2.5,
    paragraphs: [
      'Every brand has a story. Some begin with a business plan, while others grow from a passion that slowly becomes a dream.',
      'The story of SERIS.HUB began in 2014, in Jeddah, Saudi Arabia, with Sareena and her passion for baking.',
      'What started as a personal interest soon grew into a homemade cake business. Sareena began creating cakes, exploring new flavours and sharing her baking skills with others through baking classes.',
      'Throughout this journey, her friends Fathima and Rubeena stood by her, offering their encouragement and support as she continued to grow her business.',
    ],
  },
  {
    id: 'sheet-2',
    ribbon: '2018 • KOTTAKKAL',
    title: 'A NEW CHAPTER IN KOTTAKKAL',
    sketch: 'cake',
    rotate: -0.8,
    paragraphs: [
      'In 2018, after returning to Kerala, Sareena brought her baking journey back home to Kottakkal.',
      'Starting from her own kitchen, she continued her homemade cake business, preparing cakes for customers and building connections through every order.',
      'With patience, dedication and a commitment to quality, what began as a small home-based venture continued to grow.',
      'Every cake carried the care of homemade preparation and the experience she had gained over the years.',
    ],
  },
  {
    id: 'sheet-3',
    ribbon: '2026 • SERIS.HUB',
    title: 'FROM A HOME KITCHEN TO A PLACE OF OUR OWN',
    sketch: 'atelier',
    rotate: 1,
    paragraphs: [
      'Years passed, experiences grew, and a new dream began to take shape.',
      'In 2026, Sareena, Fathima and Rubeena came together with a vision to take this journey one step further — transforming the homemade cake and dessert business into a dedicated space in Kottakkal.',
      'And that is how SERIS.HUB came to life. It is a new chapter built upon years of experience, the strength of friendship and the desire to bring homemade cakes and desserts closer to people.',
      'While the business is growing into a new space, the heart of what we do remains connected to our beginnings: creating quality cakes and desserts with homemade care.',
    ],
  },
  {
    id: 'sheet-4',
    ribbon: 'WHAT WE BELIEVE IN',
    title: 'OUR SIMPLE PHILOSOPHY',
    sketch: 'cupcake',
    rotate: 2.2,
    paragraphs: [
      'At SERIS.HUB, we believe that good food should bring happiness without making people spend more than they need to.',
      'Our philosophy is simple: homemade quality, great taste and value for money.',
      'From cakes and brownies to a variety of desserts, we focus on quality ingredients, careful preparation and flavours worth coming back for.',
      "For us, it is not just about making and selling desserts. It is about creating experiences, building trust and becoming a part of people's little moments of happiness.",
    ],
  },
  {
    id: 'sheet-5',
    ribbon: 'THE STORY CONTINUES…',
    title: 'SERIS.HUB',
    subtitle: 'Homemade goodness. Made to be shared.',
    sketch: 'cake',
    rotate: 3.5,
    paragraphs: [
      'From Jeddah in 2014, to a home-based cake business in Kottakkal in 2018, and now to a new beginning in 2026, every chapter has brought us closer to where we are today.',
      "What began with Sareena's passion for baking, supported by friendship, has grown into something bigger.",
      'We are proud of our beginnings, grateful for the journey and excited to welcome everyone into the next chapter.',
    ],
  },
];

function CornerFlourish({ className = '' }) {
  return (
    <svg
      viewBox="0 0 80 80"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none w-9 h-9 sm:w-12 sm:h-12 text-[#6B4015]/45 ${className}`}
    >
      <path
        d="M8 72 C12 44, 24 22, 68 10 M16 58 C28 54, 34 42, 30 30 M32 40 C46 42, 56 32, 60 20"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <circle cx="68" cy="10" r="3" fill="currentColor" />
      <circle cx="30" cy="30" r="2.5" fill="currentColor" />
    </svg>
  );
}

function SheetSketch({ type }) {
  if (type === 'whisk') {
    return (
      <svg viewBox="0 0 120 44" fill="none" aria-hidden="true" className="w-20 sm:w-24 h-8 sm:h-9 text-[#5A270C]/70 mx-auto">
        <path d="M26 24 C26 36, 56 36, 56 24 Z" stroke="currentColor" strokeWidth="2" />
        <path d="M18 10 L36 24" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <ellipse cx="76" cy="28" rx="7" ry="5" stroke="currentColor" strokeWidth="1.8" />
        <ellipse cx="92" cy="29" rx="6" ry="4.5" stroke="currentColor" strokeWidth="1.8" />
      </svg>
    );
  }
  if (type === 'cupcake') {
    return (
      <svg viewBox="0 0 64 44" fill="none" aria-hidden="true" className="w-11 sm:w-12 h-8 sm:h-9 text-[#5A270C]/70 mx-auto">
        <path d="M18 22 L22 38 H42 L46 22 Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
        <path d="M16 22 C16 12, 48 12, 48 22" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <circle cx="32" cy="10" r="3" stroke="currentColor" strokeWidth="1.8" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 80 44" fill="none" aria-hidden="true" className="w-14 sm:w-16 h-8 sm:h-9 text-[#5A270C]/70 mx-auto">
      <path d="M16 20 H64 V34 H16 Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
      <path d="M16 26 C26 30, 34 23, 44 26 C54 29, 58 24, 64 26" stroke="currentColor" strokeWidth="1.8" />
      <line x1="12" y1="36" x2="68" y2="36" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export default function AboutSection() {
  const [selectedSheet, setSelectedSheet] = useState(null);
  const [hoveredSheet, setHoveredSheet] = useState(null);
  const [scrollSheet, setScrollSheet] = useState(0);
  const [isMobile, setIsMobile] = useState(
    () => typeof window !== 'undefined' && window.innerWidth < 1024
  );
  const mobileScrollRef = useRef(null);
  const touchStartX = useRef(null);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 1024);
    const handleScroll = () => {
      if (window.innerWidth >= 1024 || !mobileScrollRef.current) return;
      const rect = mobileScrollRef.current.getBoundingClientRect();
      const scrollable = rect.height - window.innerHeight;
      if (scrollable <= 0) return;
      const progress = Math.min(1, Math.max(0, -rect.top / scrollable));
      const idx = Math.min(
        STORY_SHEETS.length - 1,
        Math.floor(progress * STORY_SHEETS.length)
      );
      setScrollSheet(idx);
      setSelectedSheet(null);
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const diff = e.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(diff) < 35) return;
    const current = selectedSheet ?? scrollSheet;
    if (diff < 0) {
      setSelectedSheet((current + 1) % STORY_SHEETS.length);
    } else {
      setSelectedSheet((current - 1 + STORY_SHEETS.length) % STORY_SHEETS.length);
    }
  };

  const frontSheet =
    hoveredSheet !== null
      ? hoveredSheet
      : selectedSheet !== null
      ? selectedSheet
      : null;

  return (
    <section
      id="about"
      className="w-full bg-[#FFF5EB] text-[#431707] py-12 sm:py-16 lg:py-20"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 space-y-12">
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

        {/* Unified Responsive Fanned Vintage Parchment Story Stack (Desktop + Mobile) */}
        <div
          ref={mobileScrollRef}
          className="relative min-h-[190vh] lg:min-h-0 py-2 sm:py-4"
        >
          <div className="sticky top-20 lg:static">
            <div className="flex flex-wrap items-center justify-center lg:justify-end gap-2 mb-6">
              {STORY_SHEETS.map((s, i) => {
                const isActiveBtn =
                  frontSheet === i || (frontSheet === null && scrollSheet === i);
                return (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setSelectedSheet((prev) => (prev === i ? null : i))}
                    className={`px-3.5 py-1.5 rounded-full text-[11px] font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                      isActiveBtn
                        ? 'bg-[#431707] text-[#FFD21C]'
                        : 'bg-white text-[#431707] border border-[#431707]/15 hover:bg-[#FFD21C]'
                    }`}
                  >
                    0{i + 1}
                  </button>
                );
              })}
            </div>

            {/* Fanned Vintage Parchment Stack (Works on both Mobile & Desktop) */}
            <div
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
              className="flex items-center justify-center relative min-h-[470px] sm:min-h-[540px] lg:min-h-[590px] py-4 sm:py-6 overflow-x-clip"
            >
              <div
                className="relative flex items-center justify-center w-full max-w-[1260px]"
                onMouseLeave={() => setHoveredSheet(null)}
              >
                {STORY_SHEETS.map((sheet, idx) => {
                  const isFront =
                    frontSheet === idx ||
                    (isMobile && frontSheet === null && scrollSheet === idx);
                  const zIndex = isFront ? 40 : 20 - idx;
                return (
                  <motion.article
                    key={sheet.id}
                    onMouseEnter={() => setHoveredSheet(idx)}
                    onClick={() => setSelectedSheet((prev) => (prev === idx ? null : idx))}
                    onFocus={() => setHoveredSheet(idx)}
                    tabIndex={0}
                    animate={{
                      rotate: isFront ? 0 : sheet.rotate,
                      y: isFront ? -14 : idx * 3,
                      scale: isFront ? 1.02 : 0.98,
                    }}
                    transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
                    style={{
                      zIndex,
                      background:
                        'radial-gradient(circle at 50% 45%, #FBF0D9 0%, #F2D8A7 68%, #DFB674 100%)',
                    }}
                    className={`relative w-[235px] sm:w-[310px] lg:w-[380px] xl:w-[410px] min-h-[430px] sm:min-h-[490px] lg:min-h-[530px] shrink-0 rounded-[8px] border border-[#9B6E32]/60 shadow-[0_16px_32px_rgba(49,14,5,0.22)] p-4 sm:p-6 lg:p-7 flex flex-col justify-between cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD21C] ${
                      idx === 0
                        ? ''
                        : '-ml-[212px] sm:-ml-[240px] lg:-ml-[185px]'
                    }`}
                  >
                    {/* Paperclip on First Sheet */}
                    {idx === 0 && (
                      <svg
                        viewBox="0 0 32 64"
                        fill="none"
                        aria-hidden="true"
                        className="w-5 h-10 sm:w-7 sm:h-12 text-[#7A4B1E]/75 absolute -top-3 sm:-top-4 left-4 sm:left-6 pointer-events-none"
                      >
                        <path
                          d="M10 16 V44 C10 52, 22 52, 22 44 V12 C22 4, 8 4, 8 12 V38 C8 43, 16 43, 16 38 V16"
                          stroke="currentColor"
                          strokeWidth="2.5"
                          strokeLinecap="round"
                        />
                      </svg>
                    )}

                    <CornerFlourish className="absolute top-2 left-2" />
                    <CornerFlourish className="absolute top-2 right-2 -scale-x-100" />
                    <CornerFlourish className="absolute bottom-2 left-2 -scale-y-100" />
                    <CornerFlourish className="absolute bottom-2 right-2 -scale-x-100 -scale-y-100" />

                    <div className="relative z-10 text-center space-y-2 sm:space-y-3">
                      {sheet.showLogo && (
                        <div className="w-12 h-12 sm:w-16 sm:h-16 mx-auto bg-white/80 rounded-full p-1 flex items-center justify-center overflow-hidden border border-[#9B6E32]/40">
                          <img
                            src="/images/seris-logo.png"
                            alt="Seri's Hub"
                            className="w-full h-full object-contain"
                          />
                        </div>
                      )}

                      <span className="inline-block bg-[#5A270C] text-[#FBF0D9] text-[9px] sm:text-[10px] uppercase tracking-[0.18em] font-bold px-2.5 sm:px-3.5 py-0.5 sm:py-1 rounded-sm">
                        {sheet.ribbon}
                      </span>

                      <h3 className="font-handwritten-ink font-bold text-lg sm:text-2xl xl:text-[26px] text-[#431707] leading-tight">
                        {sheet.title}
                      </h3>

                      {sheet.subtitle && (
                        <p className="font-handwritten text-base sm:text-xl text-[#6A331C] bg-[#DFB674]/40 px-2 py-0.5 rounded-sm">
                          {sheet.subtitle}
                        </p>
                      )}

                      <div className="space-y-1.5 sm:space-y-2 text-left font-handwritten-ink text-[11.5px] sm:text-[13px] lg:text-[13.5px] text-[#431707]/90 leading-snug pt-0.5">
                        {sheet.paragraphs.map((p) => (
                          <p key={p}>{p}</p>
                        ))}
                      </div>
                    </div>

                    <div className="relative z-10 pt-2 sm:pt-3">
                      <SheetSketch type={sheet.sketch} />
                    </div>
                  </motion.article>
                );
              })}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Collaboration Lockup: Seri's Hub x 8It */}
        <div className="bg-white rounded-[28px] sm:rounded-[36px] border border-[#431707]/10 shadow-sm px-6 sm:px-10 py-8 flex items-center justify-center gap-6 sm:gap-10">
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

        {/* Shop Photos Gallery */}
        <div className="bg-white rounded-[28px] sm:rounded-[36px] border border-[#431707]/10 shadow-sm p-6 sm:p-10 lg:p-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8">
            <div>
              <span className="text-[11px] uppercase tracking-[0.22em] font-extrabold text-[#431707]/65">
                Kottakkal, Kerala
              </span>
              <h3 className="mt-2 font-heading-rounded font-extrabold text-3xl sm:text-4xl lg:text-5xl uppercase text-[#431707] leading-[0.98]">
                OUR SHOP
              </h3>
            </div>
            <p className="text-sm text-[#431707]/75 max-w-xs font-medium">
              Step inside Seri&apos;s Hub—freshly baked cakes, brownies, and warm hospitality.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {SHOP_PHOTOS.map((photo) => (
              <div
                key={photo.id}
                className="rounded-[22px] overflow-hidden bg-[#FFF5EB] border border-[#431707]/10 group"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={photo.image}
                    alt={photo.alt}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="px-5 py-3.5">
                  <p className="font-heading-rounded font-bold text-base text-[#431707]">
                    {photo.label}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
