import React from 'react';
import { motion } from 'framer-motion';
import { MENU_ITEMS } from '../data/dessertsData';

export default function BrowniesCookies() {
  return (
    <section className="w-full bg-[#29170F] text-[#FFF0DA] border-b border-[#29170F]">
      <div className="max-w-[1600px] mx-auto grid grid-cols-1 lg:grid-cols-12">
        {/* Left Editorial Visual */}
        <div className="lg:col-span-6 bg-[#FFF0DA] p-8 sm:p-12 flex items-center justify-center">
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
        <div className="lg:col-span-6 p-8 sm:p-12 lg:p-16 flex flex-col justify-between">
          <div>
            <span className="text-[11px] uppercase tracking-[0.25em] text-[#FFF0DA]/65 font-semibold">
              03 / Oven-Warm Craft
            </span>
            <h2 className="mt-3 font-editorial text-7xl sm:text-8xl lg:text-[98px] uppercase leading-[0.82] text-white">
              BROWNIES &amp; CREAM COOKIES
            </h2>
            <p className="mt-5 text-sm sm:text-base text-[#FFF0DA]/80 max-w-lg leading-relaxed">
              Crisp golden edges, crackle-top fudgy centers, and generous clouds of Madagascar vanilla bean cream—engineered for pure textural contrast.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-4">
            <div className="bg-white p-5 flex flex-col items-center justify-between text-[#29170F]">
              <img
                src="/images/choco-drip-cookie.png"
                alt="Midnight Cream-Drip Cookie"
                className="h-32 w-auto object-contain"
              />
              <div className="mt-3 w-full flex items-center justify-between border-t border-[#29170F]/15 pt-3">
                <span className="font-condensed text-xl uppercase">Cream-Drip</span>
                <span className="font-condensed text-xl text-[#2455D6]">
                  ${MENU_ITEMS[3].price}
                </span>
              </div>
            </div>

            <div className="bg-white p-5 flex flex-col items-center justify-between text-[#29170F]">
              <img
                src="/images/wafer-pastry.png"
                alt="Golden Vanilla Wafer Stack"
                className="h-32 w-auto object-contain"
              />
              <div className="mt-3 w-full flex items-center justify-between border-t border-[#29170F]/15 pt-3">
                <span className="font-condensed text-xl uppercase">Wafer Stack</span>
                <span className="font-condensed text-xl text-[#2455D6]">
                  ${MENU_ITEMS[4].price}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
