import React, { useState } from 'react';
import { MapPin, Clock, Phone, Navigation } from 'lucide-react';
import { STORE_LOCATIONS } from '../data/dessertsData';

export default function StoreLocator() {
  const [selectedId, setSelectedId] = useState(STORE_LOCATIONS[0].id);
  const activeStore = STORE_LOCATIONS.find((s) => s.id === selectedId) || STORE_LOCATIONS[0];

  return (
    <section id="store-locator" className="w-full bg-[#FFF0DA] border-b border-[#29170F]/15 py-16 sm:py-20">
      <div className="max-w-[1600px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-8 border-b-2 border-[#29170F]">
          <div>
            <span className="text-[11px] uppercase tracking-[0.25em] font-semibold text-[#2455D6]">
              08 / Visit Our Boutiques
            </span>
            <h2 className="mt-2 font-editorial text-7xl sm:text-8xl lg:text-[104px] uppercase text-[#29170F] leading-[0.82]">
              STORE LOCATIONS
            </h2>
          </div>
          <p className="text-sm text-[#29170F]/75 max-w-sm">
            Step into any Seri&apos;s Hub boutique for warm brownies straight from the oven, chilled fudge cakes, and bespoke cake consultations.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 border border-[#29170F]/15 bg-white">
          {/* Left Store List */}
          <div className="lg:col-span-5 divide-y divide-[#29170F]/15 border-b lg:border-b-0 lg:border-r border-[#29170F]/15">
            {STORE_LOCATIONS.map((store) => {
              const isSelected = store.id === selectedId;
              return (
                <button
                  key={store.id}
                  type="button"
                  onClick={() => setSelectedId(store.id)}
                  className={`w-full text-left p-6 sm:p-7 transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-[#2455D6] text-white'
                      : 'bg-white text-[#29170F] hover:bg-[#FAF8F3]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`text-[10px] uppercase tracking-[0.2em] font-bold px-2.5 py-1 ${
                        isSelected
                          ? 'bg-[#FFF0DA] text-[#29170F]'
                          : 'bg-[#FFF0DA] text-[#29170F]'
                      }`}
                    >
                      {store.city}
                    </span>
                    <span
                      className={`text-xs font-semibold ${
                        isSelected ? 'text-[#FFF0DA]' : 'text-[#2455D6]'
                      }`}
                    >
                      {store.status}
                    </span>
                  </div>

                  <h3 className="mt-3 font-condensed text-3xl uppercase leading-none">
                    {store.name}
                  </h3>
                  <p
                    className={`mt-2 text-sm flex items-center gap-2 ${
                      isSelected ? 'text-white/85' : 'text-[#29170F]/70'
                    }`}
                  >
                    <MapPin className="w-4 h-4 shrink-0" />
                    {store.address}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Right Active Store Spotlight */}
          <div className="lg:col-span-7 p-8 sm:p-12 flex flex-col justify-between bg-[#FAF8F3]">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-4">
                <span className="text-xs uppercase tracking-[0.24em] font-bold text-[#2455D6]">
                  Selected Boutique — {activeStore.city}
                </span>
                <span className="bg-[#29170F] text-[#FFF0DA] text-[11px] uppercase tracking-widest font-semibold px-3 py-1">
                  {activeStore.status}
                </span>
              </div>

              <h3 className="mt-4 font-editorial text-6xl sm:text-7xl uppercase text-[#29170F] leading-[0.84]">
                {activeStore.name}
              </h3>

              <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-6 border-t border-b border-[#29170F]/15 py-6">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#2455D6] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-[11px] uppercase tracking-widest font-bold text-[#29170F]/55">
                      Address
                    </p>
                    <p className="mt-1 text-sm font-medium text-[#29170F]">{activeStore.address}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-[#2455D6] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-[11px] uppercase tracking-widest font-bold text-[#29170F]/55">
                      Opening Hours
                    </p>
                    <p className="mt-1 text-sm font-medium text-[#29170F]">{activeStore.hours}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-[#2455D6] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-[11px] uppercase tracking-widest font-bold text-[#29170F]/55">
                      Concierge Line
                    </p>
                    <p className="mt-1 text-sm font-medium text-[#29170F]">{activeStore.phone}</p>
                  </div>
                </div>

                <div>
                  <p className="text-[11px] uppercase tracking-widest font-bold text-[#29170F]/55">
                    In-Store Highlights
                  </p>
                  <div className="mt-1.5 flex flex-wrap gap-1.5">
                    {activeStore.specialties.map((spec) => (
                      <span
                        key={spec}
                        className="text-[11px] bg-white border border-[#29170F]/15 px-2.5 py-1 font-medium text-[#29170F]"
                      >
                        {spec}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 bg-[#2455D6] text-white px-6 py-3 text-xs font-bold uppercase tracking-[0.2em] hover:bg-[#1743B5] transition-colors"
              >
                <Navigation className="w-4 h-4" />
                Get Directions
              </a>
              <span className="text-xs uppercase tracking-widest text-[#29170F]/60 font-semibold">
                Walk-ins Welcome • Curbside Cake Pickup
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
