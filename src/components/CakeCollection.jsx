import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Check, Plus } from 'lucide-react';
import { MENU_ITEMS } from '../data/dessertsData';

export default function CakeCollection({ onAddToCart }) {
  const fudgeCake = MENU_ITEMS[0];
  const celebrationCake = MENU_ITEMS[6];

  const [tiers, setTiers] = useState('Two-Tier (2.5 kg)');
  const [flavor, setFlavor] = useState('Belgian 70% Dark Fudge');
  const [inscription, setInscription] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleCustomSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3500);
  };

  return (
    <>
      {/* SECTION 4: CAKES COLLECTION */}
      <section id="cakes" className="w-full bg-white border-b border-[#29170F]/15">
        <div className="max-w-[1600px] mx-auto grid grid-cols-1 lg:grid-cols-12">
          {/* Left Vertical Typography Strip */}
          <div className="lg:col-span-2 bg-[#29170F] text-[#FFF0DA] flex lg:flex-col items-center justify-between p-6 lg:py-12">
            <span className="text-[11px] uppercase tracking-[0.25em] text-[#FFF0DA]/70 font-semibold">
              03 / Cakes
            </span>
            <h2 className="font-editorial uppercase text-6xl sm:text-7xl lg:text-[96px] leading-[0.8] lg:writing-vertical-rl lg:rotate-180 select-none">
              CAKES COLLECTION
            </h2>
            <span className="hidden lg:block text-[11px] uppercase tracking-[0.2em] text-[#FFF0DA]/60">
              Hand-Layered
            </span>
          </div>

          {/* Center Feature Cake Image */}
          <div className="lg:col-span-5 bg-[#FFF0DA] relative overflow-hidden min-h-[420px] flex items-center justify-center p-8">
            <motion.img
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              src="/images/chocolate-fudge-cake.jpg"
              alt="Seri's Hub Belgian Dark Fudge Layer Cake"
              className="w-full max-h-[460px] object-cover shadow-2xl"
            />
            <div className="absolute bottom-6 left-6 bg-[#2455D6] text-white px-4 py-2 text-xs uppercase tracking-[0.2em] font-bold">
              70% Valrhona Ganache
            </div>
          </div>

          {/* Right Editorial Details & Cake List */}
          <div className="lg:col-span-5 p-8 sm:p-12 lg:p-14 flex flex-col justify-between bg-[#FAF8F3]">
            <div>
              <span className="text-xs uppercase tracking-[0.24em] font-bold text-[#2455D6]">
                Atelier Layer Cakes
              </span>
              <h3 className="mt-3 font-editorial text-6xl sm:text-7xl uppercase text-[#29170F] leading-[0.84]">
                RICH. VELVETY. UNFORGETTABLE.
              </h3>
              <p className="mt-5 text-sm sm:text-base text-[#29170F]/80 leading-relaxed max-w-md">
                Every Seri&apos;s Hub cake is baked to order in small batches—combining tender dark-cocoa sponge, whipped Madagascar vanilla bean cream, and mirror-gloss chocolate ganache.
              </p>

              <div className="mt-8 border-t border-[#29170F]/15 divide-y divide-[#29170F]/15">
                {[fudgeCake, celebrationCake].map((cake) => (
                  <div key={cake.id} className="py-4 flex items-center justify-between gap-4">
                    <div>
                      <h4 className="font-condensed text-2xl uppercase text-[#29170F]">
                        {cake.name}
                      </h4>
                      <p className="text-xs text-[#29170F]/65">{cake.weight} — {cake.tag}</p>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className="font-condensed text-2xl text-[#2455D6]">${cake.price}</span>
                      <button
                        type="button"
                        onClick={() => onAddToCart(cake)}
                        className="bg-[#29170F] text-white px-3.5 py-2 text-[11px] uppercase tracking-widest font-bold hover:bg-[#2455D6] transition-colors cursor-pointer inline-flex items-center gap-1"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        Order
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 pt-4 border-t border-[#29170F]/15 flex items-center justify-between text-xs uppercase tracking-widest text-[#29170F]/65 font-semibold">
              <span>Same-Day Atelier Pickup</span>
              <span>Freshly Glazed Daily</span>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6: CUSTOM CELEBRATION CAKES */}
      <section id="custom-cakes" className="w-full bg-[#2455D6] text-white border-b border-[#29170F]/15">
        <div className="max-w-[1600px] mx-auto grid grid-cols-1 lg:grid-cols-12">
          {/* Left Form & Configurator */}
          <div className="lg:col-span-6 p-8 sm:p-12 lg:p-16 flex flex-col justify-between">
            <div>
              <div className="inline-flex items-center gap-2 text-[#FFF0DA] text-xs uppercase tracking-[0.22em] font-semibold">
                <Sparkles className="w-4 h-4" />
                <span>05 / Bespoke Creations</span>
              </div>
              <h2 className="mt-3 font-editorial text-7xl sm:text-8xl lg:text-[98px] uppercase leading-[0.82]">
                CUSTOM CELEBRATION CAKES
              </h2>
              <p className="mt-4 text-sm sm:text-base text-white/85 max-w-lg leading-relaxed">
                Weddings, milestone birthdays, and intimate dinners—bespoke multi-tier cakes tailored to your flavor profile and aesthetic.
              </p>

              <form onSubmit={handleCustomSubmit} className="mt-8 space-y-5 max-w-lg">
                <div>
                  <label className="block text-[11px] uppercase tracking-[0.2em] text-[#FFF0DA] font-semibold mb-2">
                    Select Tier Size
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {['Single (1.2 kg)', 'Two-Tier (2.5 kg)', 'Three-Tier (4.5 kg)'].map((t) => (
                      <button
                        key={t}
                        type="button"
                        onClick={() => setTiers(t)}
                        className={`py-2.5 px-2 text-xs font-semibold border transition-colors cursor-pointer ${
                          tiers === t
                            ? 'bg-[#FFF0DA] text-[#29170F] border-[#FFF0DA]'
                            : 'bg-transparent text-white border-white/30 hover:border-white'
                        }`}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] uppercase tracking-[0.2em] text-[#FFF0DA] font-semibold mb-2">
                    Signature Flavor Pairing
                  </label>
                  <select
                    value={flavor}
                    onChange={(e) => setFlavor(e.target.value)}
                    className="w-full bg-[#1743B5] border border-white/30 text-white px-4 py-3 text-sm focus:outline-none focus:border-[#FFF0DA]"
                  >
                    <option>Belgian 70% Dark Fudge</option>
                    <option>Ivory Vanilla Bean &amp; Ganache Drip</option>
                    <option>Roasted Hazelnut Praline &amp; Espresso</option>
                    <option>Salted Caramel &amp; Milk Chocolate</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] uppercase tracking-[0.2em] text-[#FFF0DA] font-semibold mb-2">
                    Custom Plaque Inscription
                  </label>
                  <input
                    type="text"
                    value={inscription}
                    onChange={(e) => setInscription(e.target.value)}
                    placeholder="e.g., Happy Anniversary, Sarah &amp; Amir"
                    className="w-full bg-white/10 border border-white/30 text-white placeholder:text-white/50 px-4 py-3 text-sm focus:outline-none focus:border-[#FFF0DA]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#FFF0DA] text-[#29170F] py-3.5 text-xs font-bold uppercase tracking-[0.22em] hover:bg-white transition-colors cursor-pointer flex items-center justify-center gap-2"
                >
                  {submitted ? (
                    <>
                      <Check className="w-4 h-4" />
                      Consultation Request Received
                    </>
                  ) : (
                    'Request Bespoke Cake Consultation'
                  )}
                </button>
              </form>
            </div>
          </div>

          {/* Right Bespoke Cake Visual */}
          <div className="lg:col-span-6 bg-[#FFF0DA] relative min-h-[420px] flex items-center justify-center p-8 lg:p-12">
            <motion.img
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              src="/images/celebration-cake.jpg"
              alt="Luxury Two-Tier Custom Celebration Cake"
              className="w-full max-w-[520px] max-h-[500px] object-cover shadow-2xl"
            />
            <div className="absolute top-6 right-6 bg-[#29170F] text-[#FFF0DA] px-4 py-2 text-xs uppercase tracking-[0.2em] font-semibold">
              48-Hour Notice
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
