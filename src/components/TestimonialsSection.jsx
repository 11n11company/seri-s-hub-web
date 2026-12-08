import React from 'react';
import { motion } from 'framer-motion';
import { Star } from 'lucide-react';
import { TESTIMONIALS } from '../data/dessertsData';

export default function TestimonialsSection() {
  return (
    <section
      id="testimonials"
      className="w-full bg-[#6A2810] text-[#EFE0D2] border-t border-[#C9AE49]/20 py-16 sm:py-20"
    >
      <div className="max-w-[1600px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-[#EFE0D2]/20">
          <div>
            <span className="text-[11px] uppercase tracking-[0.25em] font-semibold text-[#C9AE49]">
              Sweet Words
            </span>
            <h2 className="mt-2 font-editorial text-7xl sm:text-8xl lg:text-[104px] uppercase leading-[0.82] text-[#FFC69F]">
              CUSTOMER TESTIMONIALS
            </h2>
          </div>
          <p className="text-sm text-[#EFE0D2]/80 max-w-xs">
            Notes from hosts, food stylists, and dessert devotees who celebrate with Seri&apos;s Hub.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t, idx) => (
            <motion.blockquote
              key={t.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className={`p-8 flex flex-col justify-between ${
                idx === 1
                  ? 'bg-[#FFC69F] text-[#310300]'
                  : 'bg-[#310300] text-[#EFE0D2] border border-[#C9AE49]/20'
              }`}
            >
              <div>
                <div className="flex items-center gap-1 mb-5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${
                        idx === 1
                          ? 'fill-[#FF2309] text-[#FF2309]'
                          : 'fill-[#C9AE49] text-[#C9AE49]'
                      }`}
                    />
                  ))}
                </div>
                <p className="text-base sm:text-lg leading-relaxed font-medium">
                  &ldquo;{t.quote}&rdquo;
                </p>
              </div>

              <div className="mt-8 pt-4 border-t border-current/15">
                <p className="font-condensed text-2xl uppercase tracking-wide">{t.author}</p>
                <p className="text-xs opacity-75 mt-0.5">
                  {t.role} • Ordered {t.item}
                </p>
              </div>
            </motion.blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
