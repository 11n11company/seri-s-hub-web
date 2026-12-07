import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MENU_ITEMS } from '../data/dessertsData';

const CATEGORIES = ['All', 'Cakes', 'Brownies', 'Cookies', 'Pastries'];

export default function ProductCollection() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filtered =
    activeCategory === 'All'
      ? MENU_ITEMS
      : MENU_ITEMS.filter((item) => item.category === activeCategory);

  return (
    <section id="menu" className="w-full bg-[#FFF0DA] border-b border-[#29170F]/15">
      <div className="max-w-[1600px] mx-auto px-5 sm:px-8 lg:px-12 py-14 sm:py-20">
        {/* Editorial Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b-2 border-[#29170F]">
          <div>
            <span className="text-[11px] uppercase tracking-[0.25em] font-semibold text-[#1743B5]">
              02 / Curated Patisserie
            </span>
            <h2 className="mt-2 font-editorial text-7xl sm:text-8xl lg:text-[110px] uppercase text-[#29170F] leading-[0.82]">
              EXPLORE OUR MENU
            </h2>
          </div>

          {/* Sharp Architectural Filter Tabs */}
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => {
              const active = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`px-5 py-2.5 text-xs uppercase tracking-[0.18em] font-bold border transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#2455D6] text-white border-[#2455D6]'
                      : 'bg-white text-[#29170F] border-[#29170F]/20 hover:border-[#2455D6] hover:text-[#2455D6]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Sharp 4-Column Architectural Grid */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-[#29170F]/15 bg-white">
          {filtered.map((item, index) => (
            <motion.div
              key={item.id}
              layout
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.35, delay: index * 0.04 }}
              className="border-r border-b border-[#29170F]/15 p-6 flex flex-col justify-between group hover:bg-[#FAF8F3] transition-colors"
            >
              <div>
                <div className="flex items-center justify-between text-[11px] uppercase tracking-widest font-semibold text-[#29170F]/55">
                  <span>{item.category}</span>
                  <span>{item.weight}</span>
                </div>

                <div
                  className="mt-4 h-52 w-full flex items-center justify-center overflow-hidden"
                  style={{ backgroundColor: item.bg }}
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className={
                      item.isCutout
                        ? 'h-44 w-auto object-contain drop-shadow-[0_14px_18px_rgba(0,0,0,0.22)] group-hover:scale-105 transition-transform duration-300'
                        : 'w-full h-full object-cover group-hover:scale-105 transition-transform duration-300'
                    }
                  />
                </div>

                <h3 className="mt-5 font-condensed text-3xl uppercase text-[#29170F] leading-none">
                  {item.name}
                </h3>
                <p className="mt-2 text-xs sm:text-sm text-[#29170F]/75 leading-relaxed">
                  {item.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-[#29170F]/10 flex items-center justify-between">
                <span className="font-condensed text-3xl text-[#29170F]">${item.price}</span>
                <span className="text-[10px] uppercase tracking-widest font-bold bg-[#FFF0DA] text-[#29170F] px-2.5 py-1">
                  {item.tag}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
