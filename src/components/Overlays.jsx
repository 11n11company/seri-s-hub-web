import React, { useState } from 'react';
import { X, Search } from 'lucide-react';
import { MENU_ITEMS } from '../data/dessertsData';

export function SearchModal({ isOpen, onClose }) {
  const [query, setQuery] = useState('');
  if (!isOpen) return null;

  const results = MENU_ITEMS.filter(
    (item) =>
      item.name.toLowerCase().includes(query.toLowerCase()) ||
      item.category.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 px-4 bg-black/55 backdrop-blur-xs">
      <div className="w-full max-w-2xl bg-[#FAF8F3] border border-[#29170F]/20 shadow-2xl overflow-hidden">
        <div className="p-5 bg-[#2455D6] text-white flex items-center gap-3">
          <Search className="w-5 h-5 text-[#FFF0DA]" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search cakes, brownies, cookies, pastries..."
            className="flex-1 bg-transparent text-white placeholder:text-white/65 text-sm focus:outline-none"
          />
          <button type="button" onClick={onClose} className="cursor-pointer" aria-label="Close Search">
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="max-h-[60vh] overflow-y-auto divide-y divide-[#29170F]/10 bg-white">
          {results.map((item) => (
            <a
              key={item.id}
              href="#menu"
              onClick={onClose}
              className="p-4 flex items-center justify-between gap-4 hover:bg-[#FFF0DA]/35 transition-colors"
            >
              <div className="flex items-center gap-4">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-12 h-12 object-cover bg-[#FFF0DA]"
                />
                <div>
                  <h4 className="font-condensed text-xl uppercase text-[#29170F]">{item.name}</h4>
                  <p className="text-xs text-[#29170F]/60">
                    {item.category} • {item.weight}
                  </p>
                </div>
              </div>
              <span className="font-condensed text-2xl text-[#2455D6]">${item.price}</span>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}

export function StoryModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center px-4 bg-black/70 backdrop-blur-xs">
      <div className="w-full max-w-2xl bg-[#29170F] text-[#FFF0DA] border border-[#FFF0DA]/20 overflow-hidden shadow-2xl">
        <div className="p-5 bg-[#2455D6] text-white flex items-center justify-between">
          <span className="text-xs uppercase tracking-[0.25em] font-bold">
            Inside Seri&apos;s Hub Atelier
          </span>
          <button type="button" onClick={onClose} className="cursor-pointer" aria-label="Close Story">
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2">
          <img
            src="/images/pastry-assortment.jpg"
            alt="Seri's Hub Atelier Craft"
            className="w-full h-64 sm:h-full object-cover"
          />
          <div className="p-8 flex flex-col justify-between">
            <div>
              <h3 className="font-editorial text-5xl uppercase text-white leading-[0.85]">
                CRAFTING SWEET MEMORIES
              </h3>
              <p className="mt-4 text-sm text-[#FFF0DA]/80 leading-relaxed">
                From Jeddah in 2014 to Kottakkal in 2026, Seri&apos;s Hub brings homemade quality, great taste, and value for money to every cake, brownie, and dessert.
              </p>
            </div>
            <a
              href="#menu"
              onClick={onClose}
              className="mt-6 inline-block text-center bg-[#FFF0DA] text-[#29170F] py-3 text-xs font-bold uppercase tracking-[0.2em] hover:bg-white transition-colors"
            >
              Explore Our Menu
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
