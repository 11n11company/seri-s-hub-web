import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Check, Calendar } from 'lucide-react';
import { CUSTOM_OCCASIONS } from '../data/dessertsData';

export default function CustomOrders() {
  const [occasion, setOccasion] = useState('Birthday Cakes');
  const [tier, setTier] = useState('Two-Tier (2.5 kg)');
  const [flavor, setFlavor] = useState('Belgian 70% Dark Fudge');
  const [eventDate, setEventDate] = useState('');
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [inscription, setInscription] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!customerName.trim() || !phone.trim()) return;
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <section
      id="custom-orders"
      className="w-full bg-[#6A2810] text-[#EFE0D2] border-t border-[#C9AE49]/20"
    >
      <div className="max-w-[1600px] mx-auto grid grid-cols-1 lg:grid-cols-12">
        {/* Left: Occasions Showcase & Photography */}
        <div className="lg:col-span-6 p-8 sm:p-12 lg:p-16 flex flex-col justify-between bg-[#310300]">
          <div>
            <div className="inline-flex items-center gap-2 text-[#C9AE49] text-[11px] uppercase tracking-[0.24em] font-bold">
              <Sparkles className="w-4 h-4" />
              <span>05 / Bespoke Creations</span>
            </div>
            <h2 className="mt-3 font-editorial text-7xl sm:text-8xl lg:text-[98px] uppercase leading-[0.82] text-[#FFC69F]">
              CUSTOM CAKE ORDERS
            </h2>
            <p className="mt-4 text-sm sm:text-base text-[#EFE0D2]/80 max-w-lg leading-relaxed">
              Every milestone deserves a centerpiece crafted from scratch. Choose your occasion, flavor architecture, and personalized message—our patisserie team handles the rest.
            </p>

            {/* 4 Required Occasion Types */}
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {CUSTOM_OCCASIONS.map((occ) => {
                const selected = occasion === occ.title;
                return (
                  <button
                    key={occ.id}
                    type="button"
                    onClick={() => setOccasion(occ.title)}
                    className={`text-left p-5 border transition-colors cursor-pointer ${
                      selected
                        ? 'bg-[#FFC69F] text-[#310300] border-[#FFC69F]'
                        : 'bg-[#6A2810]/50 text-[#EFE0D2] border-[#EFE0D2]/15 hover:border-[#C9AE49]'
                    }`}
                  >
                    <p
                      className={`text-[10px] uppercase tracking-[0.2em] font-bold ${
                        selected ? 'text-[#6A2810]' : 'text-[#C9AE49]'
                      }`}
                    >
                      {occ.subtitle}
                    </p>
                    <h3 className="mt-1 font-condensed text-2xl uppercase leading-none">
                      {occ.title}
                    </h3>
                    <p
                      className={`mt-2 text-xs leading-relaxed ${
                        selected ? 'text-[#310300]/80' : 'text-[#EFE0D2]/70'
                      }`}
                    >
                      {occ.detail}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mt-8 relative h-56 sm:h-64 overflow-hidden border border-[#C9AE49]/30"
          >
            <img
              src="/images/celebration-cake.jpg"
              alt="Bespoke Multi-Tier Celebration Cake"
              className="w-full h-full object-cover"
            />
            <div className="absolute bottom-4 left-4 bg-[#310300]/90 text-[#C9AE49] px-4 py-1.5 text-[11px] uppercase tracking-[0.2em] font-bold">
              48-Hour Advance Booking Recommended
            </div>
          </motion.div>
        </div>

        {/* Right: Custom Cake Enquiry Form */}
        <div className="lg:col-span-6 p-8 sm:p-12 lg:p-16 bg-[#EFE0D2] text-[#310300] flex flex-col justify-center">
          <div className="max-w-xl w-full mx-auto">
            <span className="text-[11px] uppercase tracking-[0.24em] font-bold text-[#A95329]">
              Custom Order Enquiry
            </span>
            <h3 className="mt-2 font-condensed text-4xl sm:text-5xl uppercase text-[#310300] leading-none">
              Reserve Your Celebration Cake
            </h3>

            <form onSubmit={handleSubmit} className="mt-7 space-y-5">
              {/* Occasion & Tier */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] uppercase tracking-[0.18em] font-bold text-[#6A2810] mb-1.5">
                    Occasion
                  </label>
                  <select
                    value={occasion}
                    onChange={(e) => setOccasion(e.target.value)}
                    className="w-full bg-white border border-[#310300]/25 px-4 py-3 text-sm text-[#310300] focus:outline-none focus:border-[#FF2309]"
                  >
                    {CUSTOM_OCCASIONS.map((o) => (
                      <option key={o.id} value={o.title}>
                        {o.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] uppercase tracking-[0.18em] font-bold text-[#6A2810] mb-1.5">
                    Size / Tiers
                  </label>
                  <select
                    value={tier}
                    onChange={(e) => setTier(e.target.value)}
                    className="w-full bg-white border border-[#310300]/25 px-4 py-3 text-sm text-[#310300] focus:outline-none focus:border-[#FF2309]"
                  >
                    <option>Single Tier (1 kg)</option>
                    <option>Two-Tier (2.5 kg)</option>
                    <option>Three-Tier (4.5 kg)</option>
                    <option>Grand Bespoke (6+ kg)</option>
                  </select>
                </div>
              </div>

              {/* Flavor & Event Date */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] uppercase tracking-[0.18em] font-bold text-[#6A2810] mb-1.5">
                    Flavor Pairing
                  </label>
                  <select
                    value={flavor}
                    onChange={(e) => setFlavor(e.target.value)}
                    className="w-full bg-white border border-[#310300]/25 px-4 py-3 text-sm text-[#310300] focus:outline-none focus:border-[#FF2309]"
                  >
                    <option>Belgian 70% Dark Fudge</option>
                    <option>Ivory Vanilla &amp; Chocolate Drip</option>
                    <option>Roasted Hazelnut Praline</option>
                    <option>Salted Caramel &amp; Espresso</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] uppercase tracking-[0.18em] font-bold text-[#6A2810] mb-1.5">
                    Event Date
                  </label>
                  <div className="relative">
                    <Calendar className="w-4 h-4 text-[#6A2810]/60 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="date"
                      value={eventDate}
                      onChange={(e) => setEventDate(e.target.value)}
                      className="w-full bg-white border border-[#310300]/25 pl-10 pr-4 py-3 text-sm text-[#310300] focus:outline-none focus:border-[#FF2309]"
                    />
                  </div>
                </div>
              </div>

              {/* Name & Phone */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] uppercase tracking-[0.18em] font-bold text-[#6A2810] mb-1.5">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Full name"
                    className="w-full bg-white border border-[#310300]/25 px-4 py-3 text-sm text-[#310300] placeholder:text-[#310300]/40 focus:outline-none focus:border-[#FF2309]"
                  />
                </div>
                <div>
                  <label className="block text-[11px] uppercase tracking-[0.18em] font-bold text-[#6A2810] mb-1.5">
                    Phone / WhatsApp *
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98XXX XXXXX"
                    className="w-full bg-white border border-[#310300]/25 px-4 py-3 text-sm text-[#310300] placeholder:text-[#310300]/40 focus:outline-none focus:border-[#FF2309]"
                  />
                </div>
              </div>

              {/* Inscription / Notes */}
              <div>
                <label className="block text-[11px] uppercase tracking-[0.18em] font-bold text-[#6A2810] mb-1.5">
                  Cake Message &amp; Design Notes
                </label>
                <textarea
                  rows={3}
                  value={inscription}
                  onChange={(e) => setInscription(e.target.value)}
                  placeholder="Plaque wording, theme colors, or dietary preferences..."
                  className="w-full bg-white border border-[#310300]/25 px-4 py-3 text-sm text-[#310300] placeholder:text-[#310300]/40 focus:outline-none focus:border-[#FF2309]"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-[#FF2309] text-white py-4 text-xs uppercase tracking-[0.22em] font-bold hover:bg-[#310300] transition-colors cursor-pointer flex items-center justify-center gap-2"
              >
                {submitted ? (
                  <>
                    <Check className="w-4 h-4" />
                    Enquiry Sent — Our Pastry Chef Will Call You Shortly
                  </>
                ) : (
                  'Submit Custom Cake Enquiry'
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
