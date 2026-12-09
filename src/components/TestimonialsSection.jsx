import React from 'react';
import { motion } from 'framer-motion';
import { Star } from 'lucide-react';
import { TESTIMONIALS } from '../data/dessertsData';

export default function TestimonialsSection() {
  return (
    <section
      id="testimonials"
      className="w-full bg-[#F7EFE4] text-[#3B170B] py-12 sm:py-16 lg:py-20"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8">
          <div>
            <span className="inline-block bg-[#FF6B1A] text-white text-[10px] uppercase tracking-[0.2em] font-extrabold px-3.5 py-1 rounded-full">
              Sweet Words
            </span>
            <h2 className="mt-3 font-chunky text-5xl sm:text-6xl lg:text-7xl uppercase leading-[0.95] text-[#3B170B]">
              CUSTOMER TESTIMONIALS
            </h2>
          </div>
          <p className="text-sm text-[#6A331C] max-w-xs font-medium">
            Notes from hosts, food stylists, and dessert devotees who celebrate with Seri&apos;s Hub.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t, idx) => {
            const isFeatured = idx === 1;
            return (
              <motion.blockquote
                key={t.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className={`p-8 rounded-[28px] border flex flex-col justify-between shadow-xs ${
                  isFeatured
                    ? 'bg-[#3B170B] text-[#F7EFE4] border-[#3B170B]'
                    : 'bg-white text-[#3B170B] border-[#3B170B]/10'
                }`}
              >
                <div>
                  <div className="flex items-center gap-1.5 mb-5">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className="w-4 h-4 fill-[#FDDD22] text-[#FDDD22]"
                      />
                    ))}
                  </div>
                  <p className="text-base sm:text-lg leading-relaxed font-medium">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                </div>

                <div className="mt-8 pt-4 border-t border-current/15 flex flex-col gap-2">
                  <p className="font-display-round font-bold text-xl">{t.author}</p>
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span className="opacity-75">{t.role}</span>
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wider ${
                        isFeatured
                          ? 'bg-[#FDDD22] text-[#3B170B]'
                          : 'bg-[#F7EFE4] text-[#3B170B]'
                      }`}
                    >
                      {t.item}
                    </span>
                  </div>
                </div>
              </motion.blockquote>
            );
          })}
        </div>
      </div>
    </section>
  );
}
