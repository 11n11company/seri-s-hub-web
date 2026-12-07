import React from 'react';
import { motion } from 'framer-motion';

export default function PromotionalStrip() {
  return (
    <div className="w-full bg-white flex flex-col">
      {/* Strip 1: INDULGE IN DESSERT PERFECTION */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="flex items-stretch justify-between border-b border-[#29170F]/10 bg-white overflow-hidden"
      >
        <div className="flex-1 min-w-0 flex items-center px-3 sm:px-7 py-2.5 sm:py-3">
          <h2 className="font-editorial text-[#29170F] uppercase text-[8.2vw] sm:text-[9.2vw] lg:text-[6.2vw] xl:text-[86px] leading-[0.86] tracking-[0.015em] sm:whitespace-nowrap">
            INDULGE IN DESSERT PERFECTION
          </h2>
        </div>
        <div className="w-20 sm:w-28 lg:w-32 shrink-0 bg-[#FFF0DA] flex items-center justify-center p-2 sm:p-3">
          <img
            src="/images/hero-dessert.png"
            alt="Chocolate Ganache Butter Cookie"
            className="w-full h-16 sm:h-20 lg:h-24 object-contain drop-shadow-md hover:scale-105 transition-transform duration-300"
          />
        </div>
      </motion.div>

      {/* Strip 2: BAKING LOVE INTO EVERY BITE */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="flex items-stretch justify-between bg-[#29170F] overflow-hidden"
      >
        <div className="w-20 sm:w-28 lg:w-32 shrink-0 bg-[#FFF0DA] flex items-center justify-center p-2 sm:p-3">
          <img
            src="/images/brownie-stack.jpg"
            alt="Fudgy Sea Salt Brownies"
            className="w-full h-16 sm:h-20 lg:h-24 object-cover shadow-md hover:scale-105 transition-transform duration-300"
          />
        </div>
        <div className="flex-1 min-w-0 flex items-center justify-end px-3 sm:px-7 py-2.5 sm:py-3">
          <h2 className="font-editorial text-[#FFF0DA] uppercase text-[8.2vw] sm:text-[9.2vw] lg:text-[6.2vw] xl:text-[86px] leading-[0.86] tracking-[0.015em] text-right sm:whitespace-nowrap">
            BAKING LOVE INTO EVERY BITE
          </h2>
        </div>
      </motion.div>

      {/* Strip 3: WHERE SWEET MOMENTS BEGIN */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
        className="flex items-stretch justify-between bg-white overflow-hidden"
      >
        <div className="flex-1 min-w-0 flex items-center px-3 sm:px-7 py-2.5 sm:py-3">
          <h2 className="font-editorial text-[#29170F] uppercase text-[8.2vw] sm:text-[9.2vw] lg:text-[6.2vw] xl:text-[86px] leading-[0.86] tracking-[0.015em] sm:whitespace-nowrap">
            WHERE SWEET MOMENTS BEGIN
          </h2>
        </div>
        <div className="w-20 sm:w-28 lg:w-32 shrink-0 bg-[#FFF0DA] flex items-center justify-center p-2 sm:p-3">
          <img
            src="/images/pastry-assortment.jpg"
            alt="Artisan Pastries"
            className="w-full h-16 sm:h-20 lg:h-24 object-cover shadow-md hover:scale-105 transition-transform duration-300"
          />
        </div>
      </motion.div>
    </div>
  );
}
