import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { COLLECTION_CATEGORIES, MENU_ITEMS, formatINR } from '../data/dessertsData';

export default function OurCollection({
  activeCategory: controlledCategory,
  onSelectCategory,
  onSelectProduct,
}) {
  const [internalCategory, setInternalCategory] = useState('All');
  const activeCategory = controlledCategory ?? internalCategory;
  const setActiveCategory = onSelectCategory ?? setInternalCategory;

  const filtered =
    activeCategory === 'All'
      ? MENU_ITEMS
      : MENU_ITEMS.filter((item) => item.category === activeCategory);

  const isSingle = filtered.length === 1;

  return (
    <section
      id="collection"
      className="w-full bg-[#FFF5EB] text-[#431707] py-12 sm:py-16 lg:py-20"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12">
        {/* Header & Category Filter Pills */}
        <div className="flex flex-col xl:flex-row xl:items-end justify-between gap-6 pb-8">
          <div>
            <h2 className="font-heading-rounded font-extrabold uppercase text-4xl sm:text-5xl lg:text-6xl text-[#431707] leading-[0.98]">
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
                  className={`px-5 py-2.5 rounded-full text-xs font-extrabold uppercase tracking-wider border transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#431707] text-[#FFD21C] border-[#431707]'
                      : 'bg-white text-[#431707] border-[#431707]/15 hover:border-[#431707] hover:bg-[#FFD21C]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Single Category View: Clean Large Spotlight Card */}
        {isSingle && filtered[0] ? (
          <motion.article
            key={`single-${filtered[0].id}`}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="bg-white rounded-[28px] sm:rounded-[36px] border border-[#431707]/10 shadow-sm p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center group"
          >
            <button
              type="button"
              onClick={() => onSelectProduct(filtered[0])}
              aria-label={`View details for ${filtered[0].name}`}
              className="lg:col-span-6 relative rounded-[24px] overflow-hidden min-h-[280px] sm:min-h-[380px] flex items-center justify-center cursor-pointer text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#431707]"
              style={{
                backgroundColor: filtered[0].isCutout ? '#FFD21C' : '#F2D9C2',
              }}
            >
              <img
                src={filtered[0].image}
                alt={filtered[0].name}
                className={
                  filtered[0].isCutout
                    ? 'max-h-[300px] sm:max-h-[350px] w-auto object-contain drop-shadow-[0_18px_28px_rgba(67,23,7,0.3)] group-hover:scale-105 transition-transform duration-500'
                    : 'w-full h-full object-cover group-hover:scale-105 transition-transform duration-500'
                }
              />
            </button>

            <div className="lg:col-span-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-3">
                  <span className="text-[11px] uppercase tracking-[0.22em] font-extrabold text-[#431707]/70">
                    {filtered[0].category} • {filtered[0].weight}
                  </span>
                </div>

                <h3 className="mt-3 font-heading-rounded font-extrabold text-3xl sm:text-4xl lg:text-5xl text-[#431707] leading-[1.02]">
                  <button
                    type="button"
                    onClick={() => onSelectProduct(filtered[0])}
                    className="text-left cursor-pointer hover:text-[#310E05] transition-colors"
                  >
                    {filtered[0].name}
                  </button>
                </h3>

                <p className="mt-4 text-sm sm:text-base text-[#431707]/80 leading-relaxed max-w-lg font-medium">
                  {filtered[0].description}
                </p>
              </div>

              <div className="mt-8 pt-6 border-t border-[#431707]/10 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <span className="block text-[10px] uppercase tracking-[0.2em] font-bold text-[#431707]/70">
                    Price
                  </span>
                  <span className="font-heading-rounded font-extrabold text-4xl sm:text-5xl text-[#431707] leading-none">
                    {formatINR(filtered[0].price)}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectProduct(filtered[0])}
                  className="px-7 py-3.5 rounded-full bg-[#FFD21C] text-[#310E05] text-xs font-extrabold uppercase tracking-wider hover:bg-[#431707] hover:text-white transition-colors cursor-pointer inline-flex items-center gap-2"
                >
                  View Details
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.article>
        ) : (
          /* All Categories View: 1 Item per Category (6 Items in Clean 3x2 Grid) */
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {filtered.map((item, idx) => (
              <motion.article
                key={item.id}
                layout
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -6 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.35, delay: (idx % 3) * 0.05 }}
                className="bg-white rounded-[28px] border border-[#431707]/10 shadow-xs p-5 flex flex-col justify-between group hover:shadow-lg transition-shadow"
              >
                <div>
                  <button
                    type="button"
                    onClick={() => onSelectProduct(item)}
                    aria-label={`View details for ${item.name}`}
                    className="w-full h-60 rounded-[20px] overflow-hidden relative flex items-center justify-center cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#431707]"
                    style={{
                      backgroundColor: item.isCutout ? '#FFD21C' : '#FFF5EB',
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
                  </button>

                  <div className="mt-5 px-1">
                    <div className="flex items-center justify-between text-[11px] uppercase tracking-wider font-bold text-[#431707]/70">
                      <span>{item.category}</span>
                      <span>{item.weight}</span>
                    </div>

                    <h3 className="mt-2 font-heading-rounded font-bold text-2xl text-[#431707] leading-tight">
                      <button
                        type="button"
                        onClick={() => onSelectProduct(item)}
                        className="text-left cursor-pointer hover:text-[#310E05] transition-colors"
                      >
                        {item.name}
                      </button>
                    </h3>

                    <p className="mt-2 text-sm text-[#431707]/75 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-[#431707]/10 px-1 flex items-center justify-between gap-3">
                  <span className="font-heading-rounded font-extrabold text-2xl sm:text-3xl text-[#431707]">
                    {formatINR(item.price)}
                  </span>

                  <button
                    type="button"
                    onClick={() => onSelectProduct(item)}
                    className="px-5 py-2.5 rounded-full bg-[#FFD21C] text-[#310E05] text-[11px] font-extrabold uppercase tracking-wider hover:bg-[#431707] hover:text-white transition-colors cursor-pointer inline-flex items-center gap-1.5"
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
