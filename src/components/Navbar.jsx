import React, { useState } from 'react';
import { Search, Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Menu', href: '#collection' },
  { label: 'About', href: '#about' },
  { label: 'Reviews', href: '#testimonials' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar({ onOpenSearch, variant = 'hero' }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const isHero = variant === 'hero';

  return (
    <header
      className={
        isHero
          ? 'w-full relative z-30 bg-[#F7EFE4]'
          : 'sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-[#3B170B]/10 shadow-xs text-[#3B170B]'
      }
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-4 flex items-center justify-between gap-4">
        {/* Left: Seri's Hub Logo & Chunky Wordmark */}
        <a href="#home" className="flex items-center gap-3 shrink-0 group">
          <div className="w-12 h-12 sm:w-13 sm:h-13 bg-white rounded-full p-0.5 flex items-center justify-center overflow-hidden border-2 border-[#3B170B]/15 shadow-xs">
            <img
              src="/images/seris-logo.png"
              alt="Seri's Hub Logo"
              className="w-full h-full object-contain"
            />
          </div>
          <div className="leading-none">
            <span className="font-chunky text-xl sm:text-2xl text-[#3B170B] block tracking-tight">
              Seri&apos;s Hub<span className="text-[#FF6B1A]">.</span>
            </span>
            <span className="text-[9px] sm:text-[10px] uppercase tracking-[0.2em] font-bold text-[#6A331C] block mt-1">
              DESSERTS &amp; CAKES
            </span>
          </div>
        </a>

        {/* Center: Navigation Links (Desktop) */}
        <nav className="hidden lg:flex items-center gap-8" aria-label="Main navigation">
          {NAV_LINKS.map((link, idx) => (
            <a
              key={link.label}
              href={link.href}
              className={`text-sm font-bold transition-colors pb-1 ${
                idx === 0 && isHero
                  ? 'text-[#3B170B] border-b-[3px] border-[#FDDD22]'
                  : 'text-[#3B170B]/80 hover:text-[#3B170B] hover:border-b-[3px] hover:border-[#FDDD22]'
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right: Search, Yellow Pill CTA & Mobile Toggle */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onOpenSearch}
            aria-label="Search desserts"
            className="w-10 h-10 rounded-full bg-white border border-[#3B170B]/15 text-[#3B170B] flex items-center justify-center hover:bg-[#FDDD22] transition-colors cursor-pointer"
          >
            <Search className="w-4 h-4" />
          </button>

          <a
            href="#collection"
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 rounded-full bg-[#FDDD22] text-[#3B170B] border-2 border-[#3B170B] text-xs font-extrabold uppercase tracking-wider hover:bg-[#3B170B] hover:text-[#FDDD22] transition-colors"
          >
            Our Menu
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle Menu"
            aria-expanded={mobileOpen}
            className="lg:hidden w-10 h-10 rounded-full bg-white border border-[#3B170B]/15 text-[#3B170B] flex items-center justify-center cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="lg:hidden bg-white text-[#3B170B] px-5 py-4 border-t border-[#3B170B]/10 flex flex-col gap-3">
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="text-sm font-bold uppercase tracking-[0.14em] py-1.5 hover:text-[#FF6B1A] transition-colors"
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
