import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { MENU_ITEMS } from '../data/dessertsData';

export default function SignatureDesserts() {
  const featured = [MENU_ITEMS[0], MENU_ITEMS[1], MENU_ITEMS[5]];

  return (
    <section id="signature" className="w-full bg-[#FAF8F3] border-b border-[#29170F]/15">
      <div className="max-w-[1600px] mx-auto grid grid-cols-1 lg:grid-cols-12">
        {/* Left Cobalt-Blue Editorial Title Column */}
        <div className="lg:col-span-4 bg-[#2455D6] text-white p-8 sm:p-12 flex flex-col justify-between min-h-[360px]">
          <div>
            <span className="text-[11px] uppercase tracking-[0.25em] text-[#FFF0DA] font-semibold">
              01 / House Signatures
            </span>
            <h2 className="mt-4 font-editorial uppercase text-7xl sm:text-8xl xl:text-[108px] leading-[0.82] tracking-wide">
              SIGNATURE DESSERTS
            </h2>
          </div>

          <div className="mt-10 pt-6 border-t border-white/20 flex items-end justify-between gap-4">
            <p className="text-sm text-white/85 max-w-[240px] leading-relaxed">
              Small-batch patisserie crafted daily with single-origin dark chocolate and cultured French butter.
            </p>
            <a
              href="#menu"
              className="w-11 h-11 bg-[#FFF0DA] text-[#29170F] flex items-center justify-center shrink-0 hover:bg-white transition-colors"
              aria-label="View Full Menu"
            >
              <ArrowUpRight className="w-5 h-5" />
            </a>
          </div>
        </div>

        {/* Right 8 Columns: Asymmetric 3-Panel Showcase */}
        <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#29170F]/15 bg-white">
          {featured.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="flex flex-col justify-between p-6 sm:p-8 group hover:bg-[#FFF0DA]/35 transition-colors"
            >
              <div>
                <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.2em] font-semibold text-[#29170F]/60">
                  <span>{item.tag}</span>
                  <span>{item.weight}</span>
                </div>

                <div
                  className="mt-5 h-60 w-full flex items-center justify-center overflow-hidden"
                  style={{ backgroundColor: item.bg }}
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className={
                      item.isCutout
                        ? 'h-48 w-auto object-contain drop-shadow-[0_18px_22px_rgba(0,0,0,0.3)] group-hover:scale-105 transition-transform duration-500'
                        : 'w-full h-full object-cover group-hover:scale-105 transition-transform duration-500'
                    }
                  />
                </div>

                <h3 className="mt-6 font-condensed text-3xl sm:text-4xl uppercase text-[#29170F] tracking-wide leading-none">
                  {item.name}
                </h3>
                <p className="mt-2.5 text-sm text-[#29170F]/75 leading-relaxed">
                  {item.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-[#29170F]/10 flex items-center justify-between">
                <span className="font-condensed text-3xl text-[#2455D6]">${item.price}</span>
                <span className="text-[11px] uppercase tracking-widest font-semibold text-[#29170F]/60">
                  {item.category}
                </span>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
