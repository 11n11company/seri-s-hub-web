import React from 'react';
import { motion } from 'framer-motion';
import { ShoppingBag, ArrowUpRight } from 'lucide-react';
import { MENU_ITEMS, formatINR } from '../data/dessertsData';

export default function Bestsellers({ onAddToCart, onSelectProduct }) {
  const bestsellers = MENU_ITEMS.filter((item) => item.bestseller).slice(0, 4);

  return (
    <section
      id="bestsellers"
      className="w-full bg-[#EFE0D2] text-[#310300] border-t border-[#310300]/15"
    >
      <div className="max-w-[1600px] mx-auto px-5 sm:px-8 lg:px-12 py-16 lg:py-24">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#310300]/20">
          <div>
            <span className="text-[11px] uppercase tracking-[0.26em] font-bold text-[#A95329]">
              04 / Most Loved
            </span>
            <h2 className="mt-2 font-editorial uppercase text-7xl sm:text-8xl lg:text-[108px] text-[#310300] leading-[0.82]">
              BESTSELLERS
            </h2>
          </div>
          <p className="text-sm text-[#6A2810] max-w-sm leading-relaxed">
            Our most-requested desserts—from crackle-top espresso brownies to cream-filled sablé cookies.
          </p>
        </div>

        {/* Engaging 2-Row Mixed Editorial Layout */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-6">
          {bestsellers.map((item, idx) => {
            const isHeroPanel = idx === 0 || idx === 3;
            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.07 }}
                className={`${
                  isHeroPanel ? 'lg:col-span-7' : 'lg:col-span-5'
                } grid grid-cols-1 sm:grid-cols-12 border border-[#310300]/20 bg-[#FFC69F] overflow-hidden group`}
              >
                {/* Product Image Panel */}
                <div
                  onClick={() => onSelectProduct(item)}
                  className={`sm:col-span-6 relative cursor-pointer flex items-center justify-center min-h-[260px] overflow-hidden ${
                    idx % 2 === 0 ? 'bg-[#6A2810]' : 'bg-[#310300]'
                  }`}
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    loading="lazy"
                    className={
                      item.isCutout
                        ? 'h-48 w-auto object-contain drop-shadow-[0_18px_24px_rgba(0,0,0,0.45)] group-hover:scale-105 transition-transform duration-500'
                        : 'w-full h-full object-cover group-hover:scale-105 transition-transform duration-500'
                    }
                  />
                  <span className="absolute top-4 left-4 bg-[#C9AE49] text-[#310300] px-2.5 py-1 text-[10px] uppercase tracking-[0.2em] font-bold">
                    #{idx + 1} Bestseller
                  </span>
                </div>

                {/* Bold Product Title, Price & Action */}
                <div className="sm:col-span-6 p-6 sm:p-8 flex flex-col justify-between bg-[#EFE0D2]">
                  <div>
                    <span className="text-[11px] uppercase tracking-[0.2em] font-bold text-[#A95329]">
                      {item.category} • {item.weight}
                    </span>
                    <h3
                      onClick={() => onSelectProduct(item)}
                      className="mt-2 font-condensed text-4xl uppercase text-[#310300] leading-[0.9] cursor-pointer hover:text-[#FF2309] transition-colors"
                    >
                      {item.name}
                    </h3>
                    <p className="mt-3 text-sm text-[#310300]/75 leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#310300]/15 flex items-center justify-between gap-3">
                    <span className="font-condensed text-3xl text-[#310300]">
                      {formatINR(item.price)}
                    </span>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => onSelectProduct(item)}
                        aria-label={`Details for ${item.name}`}
                        className="w-10 h-10 border border-[#310300]/30 flex items-center justify-center hover:bg-[#310300] hover:text-[#EFE0D2] transition-colors cursor-pointer"
                      >
                        <ArrowUpRight className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onAddToCart(item)}
                        className="bg-[#310300] text-[#EFE0D2] px-4 py-2.5 text-[11px] uppercase tracking-[0.18em] font-bold hover:bg-[#FF2309] hover:text-white transition-colors cursor-pointer inline-flex items-center gap-1.5"
                      >
                        <ShoppingBag className="w-3.5 h-3.5" />
                        Add
                      </button>
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
