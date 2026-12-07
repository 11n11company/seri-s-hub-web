import React from 'react';
import { motion } from 'framer-motion';

export default function EditorialPanel() {
  return (
    <div className="flex flex-col h-full bg-white border-l border-[#29170F]/10">
      {/* Top-Right Warm Cream Panel */}
      <div className="relative bg-[#FFF0DA] h-[240px] sm:h-[260px] lg:h-[245px] overflow-hidden flex items-center justify-center">
        <img
          src="/images/chocolate-fudge-cake.jpg"
          alt="Seri's Hub Signature Chocolate Fudge Cake"
          className="w-full h-full object-cover object-center scale-105 opacity-95"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#FFF0DA]/50 via-transparent to-[#FFF0DA]/20" />
      </div>

      {/* Middle-Right Dual Vertical Panels */}
      <div className="grid grid-cols-2 flex-1 min-h-[380px] lg:min-h-[430px] border-t border-[#29170F]/10">
        {/* Left Vertical Column */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.25 }}
          className="relative flex flex-col justify-between items-center pt-5 pb-4 px-2 bg-gradient-to-b from-[#F4F4F4] via-white to-[#EBEBEB] border-r border-[#29170F]/10 overflow-hidden"
        >
          <div className="flex-1 flex items-center justify-center py-2">
            <h3 className="font-editorial text-[#29170F] uppercase text-[56px] sm:text-[68px] xl:text-[78px] leading-[0.8] tracking-wide writing-vertical-rl rotate-180 select-none">
              CHOCO COOKIES
            </h3>
          </div>
          <div className="w-full h-36 sm:h-44 flex items-end justify-center">
            <img
              src="/images/choco-drip-cookie.png"
              alt="Chocolate Coated Cream-Drip Cookie"
              className="max-h-full max-w-[92%] object-contain drop-shadow-[0_14px_18px_rgba(41,23,15,0.22)] hover:-translate-y-1 transition-transform duration-300"
            />
          </div>
        </motion.div>

        {/* Right Vertical Column */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.35 }}
          className="relative flex flex-col justify-between items-center pt-5 pb-4 px-2 bg-white overflow-hidden"
        >
          <div className="flex-1 flex items-center justify-center py-2">
            <h3 className="font-editorial text-[#29170F] uppercase text-[56px] sm:text-[68px] xl:text-[78px] leading-[0.8] tracking-wide writing-vertical-rl rotate-180 select-none">
              CREAM PASTRIES
            </h3>
          </div>
          <div className="w-full h-36 sm:h-44 flex items-end justify-center">
            <img
              src="/images/wafer-pastry.png"
              alt="Golden Layered Cream Wafer Pastries"
              className="max-h-full max-w-[94%] object-contain drop-shadow-[0_14px_18px_rgba(41,23,15,0.18)] hover:-translate-y-1 transition-transform duration-300"
            />
          </div>
        </motion.div>
      </div>

      {/* PANEL E: Bottom-Right Brand Footer Panel */}
      <div className="bg-[#2455D6] text-white px-5 py-4 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 bg-white rounded-full p-1 flex items-center justify-center shrink-0 shadow-sm">
            <img
              src="/images/seris-logo.png"
              alt="Seri's Hub Original Logo"
              className="w-full h-full object-contain"
            />
          </div>
          <div>
            <p className="font-bold text-base leading-tight tracking-tight">Seri&apos;s Hub</p>
            <p className="text-[10px] uppercase tracking-[0.22em] text-[#FFF0DA] font-semibold">
              DESSERTS AND CAKES
            </p>
          </div>
        </div>
        <a
          href="#menu"
          className="text-[11px] uppercase tracking-widest font-semibold text-white/90 hover:text-[#FFF0DA] border-b border-white/40 pb-0.5 transition-colors"
        >
          Explore
        </a>
      </div>
    </div>
  );
}
