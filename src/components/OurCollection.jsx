import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Heart } from 'lucide-react';
import { COLLECTION_CATEGORIES, MENU_ITEMS, formatINR } from '../data/dessertsData';

export default function OurCollection({ onSelectProduct }) {
  const [activeCategory, setActiveCategory] = useState('All');

  const filtered =
    activeCategory === 'All'
      ? MENU_ITEMS
      : MENU_ITEMS.filter((item) => item.category === activeCategory);

  const featured = filtered[0];
  const rest = filtered.slice(1);

  return (
    <section
      id="collection"
      className="w-full bg-[#F7EFE4] text-[#3B170B] py-12 sm:py-16 lg:py-20"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12">
        {/* Header & Category Filter Pills */}
        <div className="flex flex-col xl:flex-row xl:items-end justify-between gap-6 pb-8">
          <div>
            <div className="flex items-center gap-3">
              <span className="text-[11px] uppercase tracking-[0.22em] font-extrabold text-[#6A331C]">
                SERIS.HUB — OUR MENU
              </span>
              <span className="bg-[#1BA94C] text-white text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-full">
                {filtered.length} {filtered.length === 1 ? 'Item' : 'Items'}
              </span>
            </div>
            <h2 className="mt-2 font-chunky uppercase text-5xl sm:text-6xl lg:text-7xl text-[#3B170B] leading-[0.95]">
              EXPLORE OUR MENU
            </h2>
          </div>

          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Menu categories">
            {COLLECTION_CATEGORIES.map((cat) => {
              const active = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-5 py-2.5 rounded-full text-xs font-extrabold uppercase tracking-wider border-2 transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#3B170B] text-[#FDDD22] border-[#3B170B]'
                      : 'bg-white text-[#3B170B] border-[#3B170B]/15 hover:border-[#3B170B] hover:bg-[#FDDD22]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* 1. Featured Spotlight Card (Rollin Rounded White Panel + Yellow Badge) */}
        {featured && (
          <motion.article
            key={`featured-${featured.id}`}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="bg-white rounded-[28px] sm:rounded-[36px] border border-[#3B170B]/10 shadow-sm p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative overflow-hidden group"
          >
            {/* Left Image Frame */}
            <button
              type="button"
              onClick={() => onSelectProduct(featured)}
              aria-label={`View details for ${featured.name}`}
              className="lg:col-span-6 relative rounded-[24px] overflow-hidden min-h-[280px] sm:min-h-[380px] flex items-center justify-center cursor-pointer text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3B170B]"
              style={{
                backgroundColor: featured.isCutout ? '#FDDD22' : '#EFE0D2',
              }}
            >
              <img
                src={featured.image}
                alt={featured.name}
                className={
                  featured.isCutout
                    ? 'max-h-[300px] sm:max-h-[350px] w-auto object-contain drop-shadow-[0_18px_28px_rgba(59,23,11,0.3)] group-hover:scale-105 transition-transform duration-500'
                    : 'w-full h-full object-cover group-hover:scale-105 transition-transform duration-500'
                }
              />

              {/* Circular "Made with Love" Yellow Stamp */}
              <motion.div
                aria-hidden="true"
                animate={{ rotate: [0, 8, 0, -8, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                className="hidden sm:flex absolute top-4 left-4 w-16 h-16 rounded-full bg-white border-2 border-[#3B170B] items-center justify-center shadow-xs"
              >
                <div className="w-10 h-10 rounded-full bg-[#FDDD22] flex items-center justify-center">
                  <Heart className="w-4 h-4 text-[#3B170B] fill-[#3B170B]" />
                </div>
              </motion.div>

              <span className="absolute bottom-4 right-4 bg-[#FF6B1A] text-white text-[10px] font-extrabold uppercase tracking-wider px-3 py-1 rounded-full">
                {featured.tag} • {featured.weight}
              </span>
            </button>

            {/* Right Copy & INR Price */}
            <div className="lg:col-span-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-3">
                  <span className="text-[11px] uppercase tracking-[0.22em] font-extrabold text-[#6A331C]">
                    Featured {featured.category}
                  </span>
                  <span className="h-[2px] w-10 bg-[#3B170B]/20" />
                </div>

                <h3 className="mt-3 font-chunky text-4xl sm:text-5xl lg:text-6xl text-[#3B170B] leading-[1.0]">
                  <button
                    type="button"
                    onClick={() => onSelectProduct(featured)}
                    className="text-left cursor-pointer hover:text-[#FF6B1A] transition-colors"
                  >
                    {featured.name}
                  </button>
                </h3>

                <p className="mt-4 text-sm sm:text-base text-[#6A331C] leading-relaxed max-w-lg font-medium">
                  {featured.description}
                </p>

                {featured.ingredients && (
                  <p className="mt-4 inline-block bg-[#F7EFE4] text-[#3B170B] text-xs font-semibold px-4 py-2 rounded-xl border border-[#3B170B]/10">
                    {featured.ingredients}
                  </p>
                )}
              </div>

              <div className="mt-8 pt-6 border-t border-[#3B170B]/10 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <span className="block text-[10px] uppercase tracking-[0.2em] font-bold text-[#6A331C]">
                    Price
                  </span>
                  <span className="font-chunky text-4xl sm:text-5xl text-[#3B170B] leading-none">
                    {formatINR(featured.price)}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectProduct(featured)}
                  className="px-7 py-3.5 rounded-full bg-[#FDDD22] text-[#3B170B] text-xs font-extrabold uppercase tracking-wider hover:bg-[#3B170B] hover:text-[#FDDD22] transition-colors cursor-pointer inline-flex items-center gap-2"
                >
                  View Details
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.article>
        )}

        {/* 2. Remaining Menu Items in Rounded Editorial Grid */}
        {rest.length > 0 && (
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {rest.map((item, idx) => (
              <motion.article
                key={item.id}
                layout
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -6 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.35, delay: (idx % 3) * 0.05 }}
                className="bg-white rounded-[28px] border border-[#3B170B]/10 shadow-xs p-5 flex flex-col justify-between group hover:shadow-lg transition-shadow"
              >
                <div>
                  <button
                    type="button"
                    onClick={() => onSelectProduct(item)}
                    aria-label={`View details for ${item.name}`}
                    className="w-full h-60 rounded-[20px] overflow-hidden relative flex items-center justify-center cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3B170B]"
                    style={{
                      backgroundColor: item.isCutout
                        ? idx % 2 === 0
                          ? '#FDDD22'
                          : '#3B170B'
                        : '#F7EFE4',
                    }}
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      loading="lazy"
                      className={
                        item.isCutout
                          ? 'h-48 w-auto object-contain drop-shadow-[0_14px_20px_rgba(0,0,0,0.28)] group-hover:scale-105 transition-transform duration-500'
                          : 'w-full h-full object-cover group-hover:scale-105 transition-transform duration-500'
                      }
                    />
                    <span
                      className={`absolute top-3 left-3 text-[10px] font-extrabold uppercase tracking-wider px-3 py-1 rounded-full ${
                        idx % 2 === 0
                          ? 'bg-[#1BA94C] text-white'
                          : 'bg-[#FF6B1A] text-white'
                      }`}
                    >
                      {item.category}
                    </span>
                  </button>

                  <div className="mt-5 px-1">
                    <div className="flex items-center justify-between text-[11px] uppercase tracking-wider font-bold text-[#6A331C]">
                      <span>{item.tag}</span>
                      <span>{item.weight}</span>
                    </div>

                    <h3 className="mt-2 font-display-round font-bold text-2xl text-[#3B170B] leading-tight">
                      <button
                        type="button"
                        onClick={() => onSelectProduct(item)}
                        className="text-left cursor-pointer hover:text-[#FF6B1A] transition-colors"
                      >
                        {item.name}
                      </button>
                    </h3>

                    <p className="mt-2 text-sm text-[#6A331C] leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-[#3B170B]/10 px-1 flex items-center justify-between gap-3">
                  <span className="font-chunky text-2xl sm:text-3xl text-[#3B170B]">
                    {formatINR(item.price)}
                  </span>

                  <button
                    type="button"
                    onClick={() => onSelectProduct(item)}
                    className="px-5 py-2.5 rounded-full bg-[#FDDD22] text-[#3B170B] text-[11px] font-extrabold uppercase tracking-wider hover:bg-[#3B170B] hover:text-[#FDDD22] transition-colors cursor-pointer inline-flex items-center gap-1.5"
                  >
                    View Details
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </motion.article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
