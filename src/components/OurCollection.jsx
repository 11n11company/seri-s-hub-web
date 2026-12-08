import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Eye } from 'lucide-react';
import { COLLECTION_CATEGORIES, MENU_ITEMS, formatINR } from '../data/dessertsData';

export default function OurCollection({ onAddToCart, onSelectProduct }) {
  const [activeCategory, setActiveCategory] = useState('All');

  const filtered =
    activeCategory === 'All'
      ? MENU_ITEMS
      : MENU_ITEMS.filter((item) => item.category === activeCategory);

  return (
    <section
      id="collection"
      className="w-full bg-[#FFC69F] text-[#310300] border-t border-[#310300]/15"
    >
      <div className="max-w-[1600px] mx-auto px-5 sm:px-8 lg:px-12 py-16 lg:py-24">
        {/* Editorial Header & 6 Category Tabs */}
        <div className="flex flex-col xl:flex-row xl:items-end justify-between gap-8 pb-10 border-b-2 border-[#310300]">
          <div>
            <span className="text-[11px] uppercase tracking-[0.26em] font-bold text-[#6A2810]">
              02 / Patisserie Catalogue
            </span>
            <h2 className="mt-2 font-editorial uppercase text-7xl sm:text-8xl lg:text-[112px] text-[#310300] leading-[0.82]">
              OUR COLLECTION
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {COLLECTION_CATEGORIES.map((cat) => {
              const active = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`px-4 py-2.5 text-xs uppercase tracking-[0.16em] font-bold border transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#310300] text-[#EFE0D2] border-[#310300]'
                      : 'bg-[#EFE0D2] text-[#310300] border-[#310300]/20 hover:border-[#FF2309] hover:text-[#FF2309]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetrical Editorial Grid */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-12 gap-6">
          {filtered.map((item, idx) => {
            // Asymmetrical rhythm: every 1st and 6th item spans 7 cols on md/lg, paired with 5 cols, or 4/4/4
            const pattern = idx % 5;
            const spanClass =
              pattern === 0
                ? 'md:col-span-7 bg-[#EFE0D2]'
                : pattern === 1
                ? 'md:col-span-5 bg-[#6A2810] text-[#EFE0D2]'
                : 'md:col-span-4 bg-[#EFE0D2]';

            const isDark = pattern === 1;

            return (
              <motion.article
                key={item.id}
                layout
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: (idx % 3) * 0.05 }}
                className={`${spanClass} border border-[#310300]/20 flex flex-col justify-between group overflow-hidden`}
              >
                <div>
                  {/* Top Image Panel */}
                  <div
                    onClick={() => onSelectProduct(item)}
                    className={`relative cursor-pointer overflow-hidden flex items-center justify-center ${
                      pattern === 0 ? 'h-72 sm:h-80' : 'h-60 sm:h-64'
                    }`}
                    style={{ backgroundColor: isDark ? '#310300' : item.bg }}
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      loading="lazy"
                      className={
                        item.isCutout
                          ? 'h-48 sm:h-52 w-auto object-contain drop-shadow-[0_18px_24px_rgba(0,0,0,0.3)] group-hover:scale-105 transition-transform duration-500'
                          : 'w-full h-full object-cover group-hover:scale-105 transition-transform duration-500'
                      }
                    />
                    <span
                      className={`absolute top-4 left-4 px-3 py-1 text-[10px] uppercase tracking-[0.2em] font-bold ${
                        isDark
                          ? 'bg-[#C9AE49] text-[#310300]'
                          : 'bg-[#310300] text-[#EFE0D2]'
                      }`}
                    >
                      {item.category}
                    </span>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onSelectProduct(item);
                      }}
                      aria-label={`View details for ${item.name}`}
                      className="absolute bottom-4 right-4 w-9 h-9 bg-[#EFE0D2] text-[#310300] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
                    >
                      <Eye className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Content */}
                  <div className="p-6 sm:p-7">
                    <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.18em] font-semibold opacity-70">
                      <span>{item.tag}</span>
                      <span>{item.weight}</span>
                    </div>
                    <h3
                      onClick={() => onSelectProduct(item)}
                      className="mt-2 font-condensed text-3xl sm:text-4xl uppercase leading-none cursor-pointer hover:text-[#FF2309] transition-colors"
                    >
                      {item.name}
                    </h3>
                    <p
                      className={`mt-2.5 text-sm leading-relaxed ${
                        isDark ? 'text-[#EFE0D2]/80' : 'text-[#310300]/75'
                      }`}
                    >
                      {item.description}
                    </p>
                  </div>
                </div>

                {/* Price in INR & Add to Cart */}
                <div
                  className={`px-6 sm:px-7 py-4 border-t flex items-center justify-between gap-4 ${
                    isDark ? 'border-[#EFE0D2]/15' : 'border-[#310300]/15'
                  }`}
                >
                  <span className="font-condensed text-3xl leading-none">
                    {formatINR(item.price)}
                  </span>

                  <button
                    type="button"
                    onClick={() => onAddToCart(item)}
                    className={`px-4 py-2.5 text-[11px] uppercase tracking-[0.18em] font-bold inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
                      isDark
                        ? 'bg-[#FFC69F] text-[#310300] hover:bg-[#FF2309] hover:text-white'
                        : 'bg-[#310300] text-[#EFE0D2] hover:bg-[#FF2309] hover:text-white'
                    }`}
                  >
                    <Plus className="w-3.5 h-3.5" />
                    Add to Cart
                  </button>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
