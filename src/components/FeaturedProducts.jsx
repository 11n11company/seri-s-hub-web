import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ShoppingBag, Eye } from 'lucide-react';
import { MENU_ITEMS, formatINR } from '../data/dessertsData';

export default function FeaturedProducts({ onAddToCart, onSelectProduct }) {
  const featuredList = MENU_ITEMS.filter((item) => item.featured);
  const [activeIndex, setActiveIndex] = useState(0);
  const activeItem = featuredList[activeIndex] || MENU_ITEMS[0];
  const secondaryItems = featuredList.filter((_, idx) => idx !== activeIndex).slice(0, 3);

  return (
    <section
      id="featured"
      className="w-full bg-[#EFE0D2] text-[#310300] border-t border-[#310300]/15"
    >
      <div className="max-w-[1600px] mx-auto px-5 sm:px-8 lg:px-12 py-16 lg:py-24">
        {/* Top Editorial Label Bar */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-[#310300]/20">
          <div>
            <span className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.26em] font-bold text-[#A95329]">
              <span className="w-2 h-2 bg-[#FF2309] inline-block" />
              01 / Featured Creation
            </span>
            <h2 className="mt-2 font-condensed uppercase text-5xl sm:text-6xl lg:text-7xl text-[#310300] leading-[0.88]">
              Oven-Fresh Centerpiece
            </h2>
          </div>
          <p className="text-sm text-[#6A2810] max-w-sm leading-relaxed">
            Small-batch patisserie crafted with 70% Belgian dark couverture, cultured butter, and zero shortcuts.
          </p>
        </div>

        {/* Main Featured Showcase: 12-Col Editorial Split (Not generic 4-col cards) */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-0 border border-[#310300]/20 bg-[#FFC69F]">
          {/* Left 7 Cols: Large Product Photography Panel */}
          <div className="lg:col-span-7 relative bg-[#6A2810] min-h-[380px] sm:min-h-[480px] lg:min-h-[540px] flex items-center justify-center overflow-hidden p-8 sm:p-12">
            <div className="absolute top-6 left-6 z-10 flex items-center gap-3">
              <span className="bg-[#310300] text-[#C9AE49] border border-[#C9AE49]/40 px-3.5 py-1.5 text-[11px] uppercase tracking-[0.22em] font-bold">
                {activeItem.tag}
              </span>
              <span className="text-xs uppercase tracking-[0.2em] text-[#EFE0D2]/80 font-semibold">
                {activeItem.weight}
              </span>
            </div>

            <motion.img
              key={activeItem.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.45 }}
              src={activeItem.image}
              alt={activeItem.name}
              onClick={() => onSelectProduct(activeItem)}
              className={
                activeItem.isCutout
                  ? 'max-h-[360px] sm:max-h-[420px] w-auto object-contain drop-shadow-[0_28px_36px_rgba(49,3,0,0.65)] cursor-pointer hover:scale-105 transition-transform duration-500'
                  : 'w-full h-full max-h-[430px] object-cover shadow-2xl cursor-pointer hover:scale-[1.03] transition-transform duration-500'
              }
            />

            <button
              type="button"
              onClick={() => onSelectProduct(activeItem)}
              className="absolute bottom-6 right-6 bg-[#EFE0D2] text-[#310300] px-4 py-2 text-[11px] uppercase tracking-[0.2em] font-bold inline-flex items-center gap-2 hover:bg-[#FFC69F] transition-colors cursor-pointer"
            >
              <Eye className="w-3.5 h-3.5" />
              Quick View
            </button>
          </div>

          {/* Right 5 Cols: Oversized Product Name, Description, Price & Order Now */}
          <div className="lg:col-span-5 p-8 sm:p-12 lg:p-14 flex flex-col justify-between bg-[#FFC69F]">
            <div>
              <span className="text-xs uppercase tracking-[0.25em] font-bold text-[#6A2810]">
                {activeItem.category}
              </span>
              <h3 className="mt-3 font-editorial uppercase text-7xl sm:text-8xl xl:text-[100px] text-[#310300] leading-[0.82]">
                {activeItem.name}
              </h3>
              <p className="mt-5 text-base text-[#310300]/85 leading-relaxed">
                {activeItem.description}
              </p>
              <p className="mt-4 text-xs text-[#6A2810] uppercase tracking-[0.14em] font-semibold border-l-2 border-[#FF2309] pl-3">
                {activeItem.ingredients}
              </p>
            </div>

            <div className="mt-10 pt-6 border-t border-[#310300]/20">
              <div className="flex items-baseline justify-between gap-4">
                <div>
                  <span className="block text-[11px] uppercase tracking-[0.2em] text-[#6A2810] font-bold">
                    Price
                  </span>
                  <span className="font-condensed text-5xl text-[#310300] leading-none">
                    {formatINR(activeItem.price)}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => onAddToCart(activeItem)}
                  className="bg-[#FF2309] text-white px-7 py-4 text-xs uppercase tracking-[0.22em] font-bold hover:bg-[#310300] transition-colors cursor-pointer inline-flex items-center gap-2.5 shadow-md"
                >
                  <ShoppingBag className="w-4 h-4" />
                  Order Now
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Secondary Product Previews Strip */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          {secondaryItems.map((item) => {
            const originalIdx = featuredList.findIndex((f) => f.id === item.id);
            return (
              <div
                key={item.id}
                onClick={() => setActiveIndex(originalIdx)}
                className="group cursor-pointer bg-white/60 border border-[#310300]/15 p-5 flex items-center gap-5 hover:bg-[#310300] hover:text-[#EFE0D2] transition-colors duration-300"
              >
                <div className="w-24 h-24 shrink-0 bg-[#EFE0D2] flex items-center justify-center overflow-hidden p-1">
                  <img
                    src={item.image}
                    alt={item.name}
                    className={
                      item.isCutout
                        ? 'w-full h-full object-contain group-hover:scale-105 transition-transform'
                        : 'w-full h-full object-cover group-hover:scale-105 transition-transform'
                    }
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-[#A95329] group-hover:text-[#C9AE49]">
                    {item.category}
                  </span>
                  <h4 className="mt-1 font-condensed text-2xl uppercase leading-none truncate">
                    {item.name}
                  </h4>
                  <div className="mt-2 flex items-center justify-between">
                    <span className="font-bold text-sm">{formatINR(item.price)}</span>
                    <span className="inline-flex items-center gap-1 text-[11px] uppercase tracking-wider font-bold text-[#FF2309] group-hover:text-[#FFC69F]">
                      Preview <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
