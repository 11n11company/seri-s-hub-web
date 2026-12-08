import React from 'react';
import { motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import { MENU_ITEMS, formatINR } from '../data/dessertsData';

export default function BrowniesCookies({ onAddToCart, onSelectProduct }) {
  const creamCookie = MENU_ITEMS[3];
  const waferStack = MENU_ITEMS[4];

  return (
    <section
      id="brownies-cookies"
      className="w-full bg-[#310300] text-[#EFE0D2] border-t border-[#C9AE49]/20"
    >
      <div className="max-w-[1600px] mx-auto grid grid-cols-1 lg:grid-cols-12">
        {/* Left Editorial Visual */}
        <div className="lg:col-span-6 bg-[#FFC69F] p-8 sm:p-12 flex items-center justify-center">
          <motion.img
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            src="/images/brownie-stack.jpg"
            alt="Fudgy Sea Salt Brownies Stack"
            className="w-full max-w-[500px] max-h-[440px] object-cover shadow-2xl"
          />
        </div>

        {/* Right Dark Chocolate Narrative & Cutouts */}
        <div className="lg:col-span-6 p-8 sm:p-12 lg:p-16 flex flex-col justify-between bg-[#310300]">
          <div>
            <span className="text-[11px] uppercase tracking-[0.25em] text-[#C9AE49] font-semibold">
              Oven-Warm Craft
            </span>
            <h2 className="mt-3 font-editorial text-7xl sm:text-8xl lg:text-[98px] uppercase leading-[0.82] text-[#FFC69F]">
              BROWNIES &amp; CREAM COOKIES
            </h2>
            <p className="mt-5 text-sm sm:text-base text-[#EFE0D2]/80 max-w-lg leading-relaxed">
              Crisp golden edges, crackle-top fudgy centers, and generous clouds of Madagascar vanilla bean cream—engineered for pure textural contrast.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              { item: creamCookie, shortLabel: 'Cream-Drip' },
              { item: waferStack, shortLabel: 'Wafer Stack' },
            ].map(({ item, shortLabel }) => (
              <div
                key={item.id}
                className="bg-[#EFE0D2] p-5 flex flex-col items-center justify-between text-[#310300] group"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  onClick={() => onSelectProduct && onSelectProduct(item)}
                  className="h-32 w-auto object-contain cursor-pointer group-hover:scale-105 transition-transform duration-300"
                />
                <div className="mt-4 w-full flex items-center justify-between border-t border-[#310300]/15 pt-3 gap-2">
                  <div>
                    <span className="font-condensed text-2xl uppercase block leading-none">
                      {shortLabel}
                    </span>
                    <span className="font-bold text-sm text-[#6A2810]">
                      {formatINR(item.price)}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => onAddToCart && onAddToCart(item)}
                    className="bg-[#310300] text-[#EFE0D2] px-3 py-2 text-[10px] uppercase tracking-widest font-bold hover:bg-[#FF2309] transition-colors cursor-pointer inline-flex items-center gap-1"
                  >
                    <Plus className="w-3 h-3" />
                    Add
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
