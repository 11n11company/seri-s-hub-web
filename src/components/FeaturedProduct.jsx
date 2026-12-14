import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { MENU_ITEMS, formatINR } from '../data/dessertsData';

export default function FeaturedProduct({ onSelectProduct }) {
  const featured = MENU_ITEMS[0];
  if (!featured) return null;

  return (
    <section
      id="featured"
      className="w-full bg-[#FFF5EB] text-[#431707] py-8 sm:py-12 lg:py-14"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12">
        <div className="pb-8">
          <h2 className="font-heading-rounded font-extrabold uppercase text-4xl sm:text-5xl lg:text-6xl text-[#431707] leading-[0.98]">
            OUR SIGNATURE PRODUCT
          </h2>
        </div>

        <motion.article
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="bg-white rounded-[28px] sm:rounded-[36px] border border-[#431707]/10 shadow-sm p-6 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
        >
          {/* Left: Clean High-Clarity Product Photography */}
          <div className="lg:col-span-6">
            <button
              type="button"
              onClick={() => onSelectProduct(featured)}
              aria-label={`View details for ${featured.name}`}
              className="w-full rounded-[24px] overflow-hidden aspect-[4/3] bg-[#F2D9C2] block cursor-pointer group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#431707]"
            >
              <img
                src={featured.image}
                alt={featured.name}
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </button>
          </div>

          {/* Right: Simple, Professional Product Showcase */}
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div>
              <span className="text-[11px] uppercase tracking-[0.22em] font-extrabold text-[#431707]/65">
                Main Specialty • {featured.category}
              </span>

              <h3 className="mt-3 font-heading-rounded font-extrabold text-3xl sm:text-5xl text-[#431707] leading-[1.02]">
                {featured.name}
              </h3>

              <p className="mt-4 text-sm sm:text-base text-[#431707]/80 leading-relaxed max-w-lg font-medium">
                {featured.description}
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-[#431707]/10 flex flex-wrap items-center justify-between gap-4">
              <div>
                <span className="block text-[10px] uppercase tracking-[0.2em] font-bold text-[#431707]/65">
                  {featured.weight}
                </span>
                <span className="font-heading-rounded font-extrabold text-3xl sm:text-4xl text-[#431707] leading-none">
                  {formatINR(featured.price)}
                </span>
              </div>

              <button
                type="button"
                onClick={() => onSelectProduct(featured)}
                className="px-7 py-3.5 rounded-full bg-[#FFD21C] text-[#310E05] text-xs sm:text-sm font-bold hover:bg-[#431707] hover:text-white transition-colors cursor-pointer inline-flex items-center gap-2"
              >
                View Details
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </motion.article>
      </div>
    </section>
  );
}
