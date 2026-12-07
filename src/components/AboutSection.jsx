import React from 'react';
import { motion } from 'framer-motion';

const CHAPTERS = [
  {
    step: '01',
    year: '2014',
    location: 'Jeddah, Saudi Arabia',
    title: 'Where Passion Began',
    body: 'The story of SERIS.HUB began with Sareena and her passion for baking. What started as a personal interest grew into homemade cakes and baking classes, with her friends Fathima and Rubeena standing beside her every step of the way.',
  },
  {
    step: '02',
    year: '2018',
    location: 'Kottakkal, Kerala',
    title: 'A New Chapter at Home',
    body: 'After returning to Kerala, Sareena brought her baking journey home to Kottakkal. Starting from her own kitchen, she built lasting connections with customers—every cake carrying the patience and care of homemade preparation.',
  },
  {
    step: '03',
    year: '2026',
    location: 'SERIS.HUB, Kottakkal',
    title: 'A Place of Our Own',
    body: 'Sareena, Fathima, and Rubeena came together to take the journey one step further—transforming the home-kitchen venture into a dedicated dessert and cake space in Kottakkal, still rooted in homemade care.',
  },
];

const PILLARS = [
  { label: 'Homemade Quality', detail: 'Careful preparation & quality ingredients' },
  { label: 'Great Taste', detail: 'Flavours worth coming back for' },
  { label: 'Value for Money', detail: 'Happiness without overspending' },
];

export default function AboutSection() {
  return (
    <section id="about" className="w-full bg-white border-b border-[#29170F]/15">
      <div className="max-w-[1600px] mx-auto">
        {/* Top Structured Header + Original Brand Logo */}
        <div className="grid grid-cols-1 lg:grid-cols-12 border-b border-[#29170F]/15">
          <div className="lg:col-span-8 p-8 sm:p-12 lg:p-14 bg-[#FAF8F3] flex flex-col justify-center">
            <span className="text-[11px] uppercase tracking-[0.25em] font-semibold text-[#2455D6]">
              04 / Our Story
            </span>
            <h2 className="mt-2 font-editorial text-7xl sm:text-8xl lg:text-[104px] uppercase text-[#29170F] leading-[0.82]">
              OUR STORY
            </h2>
            <p className="mt-4 font-condensed text-2xl sm:text-3xl uppercase text-[#2455D6] tracking-wide leading-tight">
              A journey of passion, friendship and homemade goodness.
            </p>
            <p className="mt-3 text-sm sm:text-base text-[#29170F]/75 max-w-2xl leading-relaxed">
              Every brand has a story. Some begin with a business plan, while others grow from a passion that slowly becomes a dream.
            </p>
          </div>

          <div className="lg:col-span-4 bg-[#FFF0DA] p-8 sm:p-10 flex flex-col items-center justify-center border-t lg:border-t-0 lg:border-l border-[#29170F]/15 text-center">
            <div className="bg-white p-5 shadow-lg w-44 h-44 flex items-center justify-center">
              <img
                src="/images/seris-logo.png"
                alt="Seri's Hub Original Brand Logo"
                className="w-36 h-auto object-contain"
              />
            </div>
            <p className="mt-4 font-condensed text-2xl uppercase text-[#29170F] tracking-wide">
              SERIS.HUB
            </p>
            <p className="text-xs uppercase tracking-[0.2em] text-[#29170F]/70 font-semibold">
              Homemade goodness. Made to be shared.
            </p>
          </div>
        </div>

        {/* 3-Column Structured Chapter Grid (2014 -> 2018 -> 2026) */}
        <div className="grid grid-cols-1 lg:grid-cols-3 divide-y lg:divide-y-0 lg:divide-x divide-[#29170F]/15 bg-white">
          {CHAPTERS.map((ch, idx) => (
            <motion.article
              key={ch.year}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              className="p-8 sm:p-10 flex flex-col justify-between hover:bg-[#FAF8F3] transition-colors"
            >
              <div>
                <div className="flex items-baseline justify-between border-b border-[#29170F]/15 pb-4">
                  <span className="font-editorial text-6xl sm:text-7xl text-[#2455D6] leading-none">
                    {ch.year}
                  </span>
                  <span className="text-[11px] uppercase tracking-[0.2em] font-bold text-[#29170F]/55">
                    Chapter {ch.step}
                  </span>
                </div>

                <p className="mt-5 text-[11px] uppercase tracking-[0.2em] font-bold text-[#2455D6]">
                  {ch.location}
                </p>
                <h3 className="mt-1.5 font-condensed text-3xl uppercase text-[#29170F] leading-none">
                  {ch.title}
                </h3>
                <p className="mt-3 text-sm text-[#29170F]/80 leading-relaxed">
                  {ch.body}
                </p>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Bottom 2-Column Philosophy & Continuation Strip */}
        <div className="grid grid-cols-1 lg:grid-cols-12 border-t border-[#29170F]/15">
          {/* Left: What We Believe In */}
          <div className="lg:col-span-7 bg-[#2455D6] text-white p-8 sm:p-12">
            <span className="text-[10px] uppercase tracking-[0.25em] text-[#FFF0DA] font-bold">
              What We Believe In
            </span>
            <h3 className="mt-2 font-condensed text-4xl sm:text-5xl uppercase leading-none text-white">
              Crafted for Everyday Cravings &amp; Celebrations
            </h3>
            <p className="mt-3 text-sm text-white/90 leading-relaxed max-w-2xl">
              It is not just about making and selling desserts—it is about creating experiences, building trust, and becoming a part of people&apos;s little moments of happiness.
            </p>

            <div className="mt-7 grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t border-white/20">
              {PILLARS.map((p) => (
                <div key={p.label} className="bg-[#1743B5] p-4 border border-white/15">
                  <h4 className="font-condensed text-xl uppercase text-[#FFF0DA] leading-none">
                    {p.label}
                  </h4>
                  <p className="mt-1.5 text-xs text-white/85 leading-relaxed">{p.detail}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right: The Story Continues */}
          <div className="lg:col-span-5 bg-[#29170F] text-[#FFF0DA] p-8 sm:p-12 flex flex-col justify-between">
            <div>
              <span className="text-[10px] uppercase tracking-[0.25em] text-[#FFF0DA]/65 font-bold">
                The Story Continues…
              </span>
              <h3 className="mt-2 font-editorial text-5xl sm:text-6xl uppercase text-white leading-[0.86]">
                FROM JEDDAH TO KOTTAKKAL
              </h3>
              <p className="mt-4 text-sm text-[#FFF0DA]/80 leading-relaxed">
                From Jeddah in 2014, to a home-based cake business in Kottakkal in 2018, and now to a new beginning in 2026—what began with Sareena&apos;s passion, supported by friendship, has grown into SERIS.HUB.
              </p>
            </div>

            <div className="mt-8 pt-5 border-t border-[#FFF0DA]/15 flex items-center justify-between">
              <span className="font-condensed text-2xl uppercase text-white">SERIS.HUB</span>
              <span className="text-xs uppercase tracking-[0.18em] text-[#FFF0DA]/75">
                Homemade goodness. Made to be shared.
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
