import React from 'react';
import { motion } from 'framer-motion';
import { Plus, ArrowRight } from 'lucide-react';
import { MENU_ITEMS, SIGNATURE_CAKE_VARIETIES, formatINR } from '../data/dessertsData';

export default function SignatureCakes({ onAddToCart }) {
  const fudgeCake = MENU_ITEMS.find((i) => i.id === 'belgian-fudge-cake') || MENU_ITEMS[0];
  const tierCake = MENU_ITEMS.find((i) => i.id === 'ivory-ganache-celebration') || MENU_ITEMS[6];

  return (
    <section
      id="cakes"
      className="w-full bg-[#310300] text-[#EFE0D2] border-t border-[#C9AE49]/20"
    >
      <div className="max-w-[1600px] mx-auto grid grid-cols-1 lg:grid-cols-12">
        {/* Left Chocolate & Gold Editorial Column */}
        <div className="lg:col-span-6 p-8 sm:p-12 lg:p-16 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-[#EFE0D2]/15">
          <div>
            <span className="text-[11px] uppercase tracking-[0.26em] font-bold text-[#C9AE49]">
              03 / Signature Cakes
            </span>
            <h2 className="mt-4 font-serif-display text-4xl sm:text-5xl lg:text-6xl font-semibold text-[#FFC69F] leading-[1.08]">
              Made to Celebrate Every Moment.
            </h2>
            <p className="mt-5 text-sm sm:text-base text-[#EFE0D2]/80 max-w-lg leading-relaxed">
              Hand-layered celebration cakes baked fresh in small batches—combining tender Belgian cocoa sponge, whipped Madagascar vanilla cream, and satin-finish chocolate ganache.
            </p>

            {/* Cake Varieties List */}
            <div className="mt-10 border-t border-[#EFE0D2]/15 divide-y divide-[#EFE0D2]/15">
              {SIGNATURE_CAKE_VARIETIES.map((variety) => {
                const matchedProduct =
                  MENU_ITEMS.find((m) => m.id === variety.id) || fudgeCake;
                return (
                  <div
                    key={variety.id}
                    className="py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div>
                      <div className="flex items-center gap-3">
                        <h3 className="font-condensed text-2xl sm:text-3xl uppercase text-white tracking-wide">
                          {variety.name}
                        </h3>
                        <span className="text-[10px] uppercase tracking-[0.18em] text-[#C9AE49] border border-[#C9AE49]/40 px-2 py-0.5">
                          {variety.weight}
                        </span>
                      </div>
                      <p className="mt-1 text-xs sm:text-sm text-[#EFE0D2]/70">
                        {variety.notes}
                      </p>
                    </div>

                    <div className="flex items-center gap-4 shrink-0">
                      <span className="font-condensed text-2xl text-[#FFC69F]">
                        {formatINR(variety.price)}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          onAddToCart({
                            ...matchedProduct,
                            name: variety.name,
                            price: variety.price,
                            weight: variety.weight,
                          })
                        }
                        className="bg-[#EFE0D2] text-[#310300] px-3.5 py-2 text-[11px] uppercase tracking-widest font-bold hover:bg-[#FFC69F] transition-colors cursor-pointer inline-flex items-center gap-1"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        Add
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="mt-10 pt-6 border-t border-[#EFE0D2]/15 flex flex-wrap items-center justify-between gap-4">
            <span className="text-xs uppercase tracking-[0.2em] text-[#C9AE49] font-semibold">
              Handcrafted Fresh to Order
            </span>
            <a
              href="#custom-orders"
              className="bg-[#FF2309] text-white px-6 py-3.5 text-xs uppercase tracking-[0.2em] font-bold hover:bg-[#FFC69F] hover:text-[#310300] transition-colors inline-flex items-center gap-2"
            >
              Order a Custom Cake
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Right Cream & Photography Dual Showcase */}
        <div className="lg:col-span-6 bg-[#EFE0D2] p-8 sm:p-12 flex flex-col justify-between gap-8">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="relative overflow-hidden bg-[#6A2810] h-[300px] sm:h-[360px]"
          >
            <img
              src={fudgeCake.image}
              alt={fudgeCake.name}
              className="w-full h-full object-cover"
            />
            <div className="absolute bottom-0 inset-x-0 bg-[#310300]/90 text-[#EFE0D2] px-5 py-3.5 flex items-center justify-between">
              <span className="font-condensed text-2xl uppercase tracking-wide">
                {fudgeCake.name}
              </span>
              <span className="font-bold text-sm text-[#C9AE49]">
                {formatINR(fudgeCake.price)}
              </span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="relative overflow-hidden bg-[#6A2810] h-[280px] sm:h-[320px]"
          >
            <img
              src={tierCake.image}
              alt={tierCake.name}
              className="w-full h-full object-cover"
            />
            <div className="absolute bottom-0 inset-x-0 bg-[#310300]/90 text-[#EFE0D2] px-5 py-3.5 flex items-center justify-between">
              <span className="font-condensed text-2xl uppercase tracking-wide">
                {tierCake.name}
              </span>
              <span className="font-bold text-sm text-[#C9AE49]">
                {formatINR(tierCake.price)}
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
