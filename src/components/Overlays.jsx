import React, { useState } from 'react';
import { X, Search, ShoppingBag, Plus, Minus, Trash2, Check } from 'lucide-react';
import { MENU_ITEMS, formatINR } from '../data/dessertsData';

export function SearchModal({ isOpen, onClose, onSelectProduct, onAddToCart }) {
  const [query, setQuery] = useState('');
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
            placeholder="Search cakes, brownies, cookies, cupcakes, pastries..."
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
              No desserts matched &ldquo;{query}&rdquo;. Try Cakes, Brownies, or Cookies.
            </div>
          ) : (
            results.map((item) => (
              <div
                key={item.id}
                className="p-4 flex items-center justify-between gap-4 hover:bg-[#FFC69F]/45 transition-colors"
              >
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onSelectProduct(item);
                  }}
                  className="flex items-center gap-4 text-left flex-1 min-w-0 cursor-pointer"
                >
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
                </button>

                <div className="flex items-center gap-3 shrink-0">
                  <span className="font-condensed text-2xl text-[#310300]">
                    {formatINR(item.price)}
                  </span>
                  <button
                    type="button"
                    onClick={() => onAddToCart(item)}
                    className="bg-[#310300] text-[#EFE0D2] px-3 py-2 text-[10px] uppercase tracking-widest font-bold hover:bg-[#FF2309] transition-colors cursor-pointer"
                  >
                    Add
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export function ProductDetailModal({ product, onClose, onAddToCart }) {
  const [qty, setQty] = useState(1);
  if (!product) return null;

  return (
    <div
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

          <div className="mt-7 pt-5 border-t border-[#310300]/15">
            <div className="flex items-center justify-between mb-5">
              <span className="font-condensed text-4xl text-[#310300]">
                {formatINR(product.price * qty)}
              </span>

              <div className="flex items-center border border-[#310300]/30 bg-white">
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  className="px-3 py-2 hover:bg-[#FFC69F] cursor-pointer"
                  aria-label="Decrease quantity"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="px-4 text-sm font-bold">{qty}</span>
                <button
                  type="button"
                  onClick={() => setQty((q) => q + 1)}
                  className="px-3 py-2 hover:bg-[#FFC69F] cursor-pointer"
                  aria-label="Increase quantity"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                onAddToCart(product, qty);
                onClose();
              }}
              className="w-full bg-[#FF2309] text-white py-3.5 text-xs uppercase tracking-[0.22em] font-bold hover:bg-[#310300] transition-colors cursor-pointer flex items-center justify-center gap-2"
            >
              <ShoppingBag className="w-4 h-4" />
              Add {qty} to Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export function CartDrawer({
  isOpen,
  onClose,
  items,
  onUpdateQty,
  onRemove,
  onClearCart,
}) {
  const [orderPlaced, setOrderPlaced] = useState(false);

  if (!isOpen) return null;

  const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0);

  const handleCheckout = () => {
    setOrderPlaced(true);
    setTimeout(() => {
      setOrderPlaced(false);
      onClearCart();
      onClose();
    }, 2600);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#310300]/65 backdrop-blur-xs"
      onClick={onClose}
    >
      <aside
        className="w-full max-w-md bg-[#EFE0D2] text-[#310300] h-full flex flex-col justify-between shadow-2xl border-l border-[#310300]/20"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-6 bg-[#310300] text-[#EFE0D2] flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-[#FFC69F]" />
            <h3 className="font-condensed text-3xl uppercase tracking-wide leading-none">
              Your Sweet Bag
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Cart"
            className="hover:text-[#FFC69F] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {orderPlaced ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <div className="w-14 h-14 rounded-full bg-[#310300] text-[#C9AE49] flex items-center justify-center mb-4">
                <Check className="w-7 h-7" />
              </div>
              <h4 className="font-condensed text-4xl uppercase text-[#310300]">
                Order Confirmed!
              </h4>
              <p className="mt-2 text-sm text-[#6A2810] max-w-xs">
                Thank you for ordering from Seri&apos;s Hub. Our kitchen has received your dessert selection.
              </p>
            </div>
          ) : items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <ShoppingBag className="w-10 h-10 text-[#6A2810]/40 mb-3" />
              <p className="font-condensed text-3xl uppercase text-[#310300]">
                Your bag is empty
              </p>
              <p className="mt-2 text-sm text-[#6A2810] max-w-xs">
                Explore our Belgian fudge cakes, brownies, cookies, and pastries to begin.
              </p>
            </div>
          ) : (
            items.map((item) => (
              <div
                key={item.id}
                className="bg-white/80 border border-[#310300]/15 p-4 flex gap-4 items-center"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-16 h-16 object-cover bg-[#FFC69F] shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <h4 className="font-condensed text-2xl uppercase text-[#310300] truncate leading-none">
                    {item.name}
                  </h4>
                  <p className="text-xs text-[#6A2810] mt-1">
                    {formatINR(item.price)} • {item.weight}
                  </p>
                  <div className="mt-2.5 flex items-center justify-between">
                    <div className="inline-flex items-center border border-[#310300]/25 bg-[#EFE0D2]">
                      <button
                        type="button"
                        onClick={() => onUpdateQty(item.id, item.qty - 1)}
                        className="px-2.5 py-1 hover:bg-[#FFC69F] cursor-pointer"
                        aria-label="Decrease quantity"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="px-3 text-xs font-bold">{item.qty}</span>
                      <button
                        type="button"
                        onClick={() => onUpdateQty(item.id, item.qty + 1)}
                        className="px-2.5 py-1 hover:bg-[#FFC69F] cursor-pointer"
                        aria-label="Increase quantity"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => onRemove(item.id)}
                      aria-label={`Remove ${item.name}`}
                      className="text-[#6A2810]/60 hover:text-[#FF2309] cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer Checkout */}
        {items.length > 0 && !orderPlaced && (
          <div className="p-6 bg-[#FFC69F] border-t border-[#310300]/20">
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs uppercase tracking-[0.2em] font-bold text-[#6A2810]">
                Subtotal
              </span>
              <span className="font-condensed text-4xl text-[#310300] leading-none">
                {formatINR(subtotal)}
              </span>
            </div>
            <button
              type="button"
              onClick={handleCheckout}
              className="w-full bg-[#FF2309] text-white py-4 text-xs uppercase tracking-[0.22em] font-bold hover:bg-[#310300] transition-colors cursor-pointer"
            >
              Proceed to Order
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
