import React, { useState, useEffect } from 'react';
import { X, Search } from 'lucide-react';
import { MENU_ITEMS, formatINR } from '../data/dessertsData';

export function SearchModal({ isOpen, onClose, onSelectProduct }) {
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (!isOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const q = query.trim().toLowerCase();
  const results = MENU_ITEMS.filter(
    (item) =>
      item.name.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q) ||
      item.description.toLowerCase().includes(q)
  );

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Search menu"
      className="fixed inset-0 z-50 flex items-start justify-center pt-16 px-4 bg-[#3B170B]/70 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl bg-white rounded-[28px] border-2 border-[#3B170B]/20 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-5 bg-[#3B170B] text-white flex items-center gap-3">
          <Search className="w-5 h-5 text-[#FDDD22]" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search cakes, brownies, tiramisu, cookies, coffee, tea..."
            className="flex-1 bg-transparent text-white placeholder:text-white/55 text-sm focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer hover:text-[#FDDD22]"
            aria-label="Close Search"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto divide-y divide-[#3B170B]/10 bg-[#F7EFE4]">
          {results.length === 0 ? (
            <div className="p-8 text-center text-sm text-[#6A331C]">
              No desserts matched &ldquo;{query}&rdquo;. Try Cakes, Brownies, Tiramisu, Cookies, Coffee, or Tea.
            </div>
          ) : (
            results.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  onClose();
                  onSelectProduct(item);
                }}
                className="w-full p-4 flex items-center justify-between gap-4 hover:bg-white transition-colors text-left cursor-pointer"
              >
                <div className="flex items-center gap-4 min-w-0">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-14 h-14 rounded-xl object-cover bg-white shrink-0"
                  />
                  <div className="min-w-0">
                    <h4 className="font-display-round font-bold text-lg text-[#3B170B] truncate leading-tight">
                      {item.name}
                    </h4>
                    <p className="text-xs text-[#6A331C] mt-0.5">
                      {item.category} • {item.weight}
                    </p>
                  </div>
                </div>

                <span className="font-chunky text-xl text-[#3B170B] shrink-0">
                  {formatINR(item.price)}
                </span>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export function ProductDetailModal({ product, onClose }) {
  useEffect(() => {
    if (!product) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [product, onClose]);

  if (!product) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={product.name}
      className="fixed inset-0 z-50 flex items-center justify-center px-4 py-6 bg-[#3B170B]/75 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl bg-white text-[#3B170B] rounded-[28px] border-2 border-[#3B170B]/15 shadow-2xl overflow-hidden grid grid-cols-1 md:grid-cols-12"
        onClick={(e) => e.stopPropagation()}
      >
        <div
          className="md:col-span-6 min-h-[280px] flex items-center justify-center p-6 relative"
          style={{ backgroundColor: product.isCutout ? '#FDDD22' : '#F7EFE4' }}
        >
          <img
            src={product.image}
            alt={product.name}
            className={
              product.isCutout
                ? 'max-h-[280px] w-auto object-contain drop-shadow-[0_18px_24px_rgba(59,23,11,0.3)]'
                : 'w-full h-full max-h-[340px] object-cover rounded-2xl'
            }
          />
          <span className="absolute top-4 left-4 bg-[#1BA94C] text-white px-3 py-1 rounded-full text-[10px] uppercase tracking-wider font-extrabold">
            {product.tag}
          </span>
        </div>

        <div className="md:col-span-6 p-7 sm:p-9 flex flex-col justify-between">
          <div>
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="text-[11px] uppercase tracking-[0.2em] font-extrabold text-[#FF6B1A]">
                  {product.category} • {product.weight}
                </span>
                <h3 className="mt-1 font-chunky text-3xl sm:text-4xl text-[#3B170B] leading-tight">
                  {product.name}
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close product details"
                className="w-8 h-8 rounded-full bg-[#F7EFE4] flex items-center justify-center text-[#3B170B] hover:bg-[#FDDD22] cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="mt-4 text-sm text-[#6A331C] leading-relaxed font-medium">
              {product.description}
            </p>

            {product.ingredients && (
              <div className="mt-5 p-4 rounded-2xl bg-[#F7EFE4] border border-[#3B170B]/10">
                <p className="text-[10px] uppercase tracking-[0.2em] font-extrabold text-[#3B170B]">
                  Key Ingredients
                </p>
                <p className="mt-1 text-xs text-[#6A331C] leading-relaxed">
                  {product.ingredients}
                </p>
              </div>
            )}
          </div>

          <div className="mt-7 pt-5 border-t border-[#3B170B]/10 flex items-center justify-between">
            <div>
              <span className="block text-[10px] uppercase tracking-[0.2em] font-bold text-[#6A331C]">
                Price
              </span>
              <span className="font-chunky text-3xl sm:text-4xl text-[#3B170B] leading-none">
                {formatINR(product.price)}
              </span>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="px-6 py-3 rounded-full bg-[#FDDD22] text-[#3B170B] border-2 border-[#3B170B] text-xs font-extrabold uppercase tracking-wider hover:bg-[#3B170B] hover:text-[#FDDD22] transition-colors cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
