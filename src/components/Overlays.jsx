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
      className="fixed inset-0 z-50 flex items-start justify-center pt-16 px-4 bg-[#310300]/70 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl bg-[#EFE0D2] border border-[#310300]/25 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-5 bg-[#310300] text-[#EFE0D2] flex items-center gap-3">
          <Search className="w-5 h-5 text-[#FFC69F]" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search cakes, brownies, tiramisu, cookies, coffee, tea..."
            className="flex-1 bg-transparent text-white placeholder:text-[#EFE0D2]/55 text-sm focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer hover:text-[#FFC69F]"
            aria-label="Close Search"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto divide-y divide-[#310300]/15 bg-[#EFE0D2]">
          {results.length === 0 ? (
            <div className="p-8 text-center text-sm text-[#6A2810]">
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
                className="w-full p-4 flex items-center justify-between gap-4 hover:bg-[#FFC69F]/45 transition-colors text-left cursor-pointer"
              >
                <div className="flex items-center gap-4 min-w-0">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-14 h-14 object-cover bg-[#FFC69F] shrink-0"
                  />
                  <div className="min-w-0">
                    <h4 className="font-condensed text-2xl uppercase text-[#310300] truncate leading-none">
                      {item.name}
                    </h4>
                    <p className="text-xs text-[#6A2810] mt-1">
                      {item.category} • {item.weight}
                    </p>
                  </div>
                </div>

                <span className="font-condensed text-2xl text-[#310300] shrink-0">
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
      className="fixed inset-0 z-50 flex items-center justify-center px-4 py-6 bg-[#310300]/75 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl bg-[#EFE0D2] text-[#310300] border border-[#C9AE49]/40 shadow-2xl overflow-hidden grid grid-cols-1 md:grid-cols-12"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="md:col-span-6 bg-[#6A2810] min-h-[280px] flex items-center justify-center p-6 relative">
          <img
            src={product.image}
            alt={product.name}
            className={
              product.isCutout
                ? 'max-h-[300px] w-auto object-contain drop-shadow-[0_22px_28px_rgba(0,0,0,0.5)]'
                : 'w-full h-full max-h-[340px] object-cover'
            }
          />
          <span className="absolute top-4 left-4 bg-[#C9AE49] text-[#310300] px-3 py-1 text-[10px] uppercase tracking-[0.2em] font-bold">
            {product.tag}
          </span>
        </div>

        <div className="md:col-span-6 p-7 sm:p-9 flex flex-col justify-between">
          <div>
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="text-[11px] uppercase tracking-[0.22em] font-bold text-[#A95329]">
                  {product.category} • {product.weight}
                </span>
                <h3 className="mt-1 font-condensed text-4xl uppercase text-[#310300] leading-none">
                  {product.name}
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close product details"
                className="p-1 text-[#310300]/70 hover:text-[#FF2309] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="mt-4 text-sm text-[#310300]/85 leading-relaxed">
              {product.description}
            </p>

            {product.ingredients && (
              <div className="mt-5 pt-4 border-t border-[#310300]/15">
                <p className="text-[10px] uppercase tracking-[0.2em] font-bold text-[#6A2810]">
                  Key Ingredients
                </p>
                <p className="mt-1 text-xs text-[#310300]/75 leading-relaxed">
                  {product.ingredients}
                </p>
              </div>
            )}
          </div>

          <div className="mt-7 pt-5 border-t border-[#310300]/15 flex items-center justify-between">
            <div>
              <span className="block text-[10px] uppercase tracking-[0.2em] font-bold text-[#6A2810]">
                Price
              </span>
              <span className="font-condensed text-4xl text-[#310300] leading-none">
                {formatINR(product.price)}
              </span>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="bg-[#310300] text-[#EFE0D2] px-6 py-3 text-xs uppercase tracking-[0.2em] font-bold hover:bg-[#6A2810] transition-colors cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
