import React, { useState } from 'react';
import { Menu, X, Search } from 'lucide-react';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Our Menu', href: '#collection' },
  { label: 'About Us', href: '#about' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar({ onOpenSearch, variant = 'hero' }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const isHero = variant === 'hero';

  return (
    <header
      className={
        isHero
          ? 'w-full relative z-30 px-4 sm:px-8 pt-4 sm:pt-6'
          : 'sticky top-0 z-40 w-full px-4 sm:px-8 py-2.5 bg-[#310E05]/95 backdrop-blur-md'
      }
    >
      <div className="max-w-[1360px] mx-auto bg-[#431707] text-white rounded-full px-3 sm:px-6 py-2 sm:py-3 flex items-center justify-between gap-2 sm:gap-4 shadow-sm">
        {/* Left: Hamburger Menu + Search */}
        <div className="flex items-center gap-1 sm:gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle Menu"
            aria-expanded={menuOpen}
            className="w-8 h-8 sm:w-9 sm:h-9 rounded-full flex items-center justify-center text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            {menuOpen ? <X className="w-4 h-4 sm:w-5 sm:h-5" /> : <Menu className="w-4 h-4 sm:w-5 sm:h-5" />}
          </button>

          <button
            type="button"
            onClick={onOpenSearch}
            aria-label="Search desserts"
            className="hidden sm:flex w-9 h-9 rounded-full items-center justify-center text-white/90 hover:bg-white/10 hover:text-[#FFD21C] transition-colors cursor-pointer"
          >
            <Search className="w-4 h-4" />
          </button>
        </div>

        {/* Center: Original Seri's Hub Logo + Wordmark + Tagline */}
        <a href="#home" className="flex items-center gap-2 sm:gap-3 min-w-0">
          <div className="w-8 h-8 sm:w-10 sm:h-10 bg-white rounded-full p-0.5 flex items-center justify-center overflow-hidden shrink-0">
            <img
              src="/images/seris-logo.png"
              alt="Seri's Hub Logo"
              className="w-full h-full object-contain"
            />
          </div>
          <div className="leading-none truncate">
            <span className="font-heading-rounded font-bold text-base sm:text-xl text-white block tracking-tight">
              Seri&apos;s Hub.
            </span>
            <span className="text-[7px] sm:text-[9px] uppercase tracking-[0.18em] sm:tracking-[0.22em] font-semibold text-[#F2D9C2] block mt-0.5">
              DESSERTS &amp; CAKES
            </span>
          </div>
        </a>

        {/* Right: Yellow Rounded Order Now Button */}
        <div className="flex items-center shrink-0">
          <a
            href="#collection"
            className="px-3.5 sm:px-6 py-2 sm:py-2.5 rounded-full bg-[#FFD21C] text-[#310E05] text-[11px] sm:text-sm font-bold hover:bg-white transition-colors whitespace-nowrap"
          >
            Order Now
          </a>
        </div>
      </div>

      {/* Expandable Navigation Drawer */}
      {menuOpen && (
        <nav
          aria-label="Primary navigation"
          className="max-w-[1360px] mx-auto mt-2 bg-[#431707] text-white rounded-2xl px-6 py-4 shadow-lg border border-[#F2D9C2]/15 flex flex-col sm:flex-row sm:items-center sm:justify-center gap-3 sm:gap-8"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="text-sm font-semibold text-[#FFF5EB] hover:text-[#FFD21C] transition-colors"
            >
              {link.label}
            </a>
          ))}
          <button
            type="button"
            onClick={() => {
              setMenuOpen(false);
              onOpenSearch();
            }}
            className="sm:hidden inline-flex items-center gap-2 text-sm font-semibold text-[#FFD21C] text-left cursor-pointer"
          >
            <Search className="w-4 h-4" />
            Search Menu
          </button>
        </nav>
      )}
    </header>
  );
}
