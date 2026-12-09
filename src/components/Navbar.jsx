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
          ? 'w-full relative z-30'
          : 'sticky top-0 z-40 w-full bg-[#310300]/95 backdrop-blur-md border-b border-[#C9AE49]/20 px-4 sm:px-8 lg:px-12 py-3.5 text-[#EFE0D2]'
      }
    >
      <div
        className={
          isHero
            ? 'max-w-[1600px] mx-auto px-5 sm:px-8 lg:px-12 pt-5 pb-4 flex items-center justify-between gap-4'
            : 'max-w-[1600px] mx-auto flex items-center justify-between gap-4'
        }
      >
        {/* Left: Original Seri's Hub Logo + Wordmark */}
        <a href="#home" className="flex items-center gap-3.5 shrink-0 group">
          <div className="w-12 h-12 sm:w-14 sm:h-14 bg-white rounded-full p-0.5 flex items-center justify-center overflow-hidden shadow-sm">
            <img
              src="/images/seris-logo.png"
              alt="Seri's Hub Logo"
              className="w-full h-full object-contain"
            />
          </div>
          <div className="leading-none">
            <span
              className={`font-bold tracking-tight text-xl sm:text-2xl block ${
                isHero ? 'text-white' : 'text-[#EFE0D2]'
              }`}
            >
              Seri&apos;s Hub
            </span>
            <span
              className={`text-[10px] sm:text-[11px] uppercase tracking-[0.22em] font-semibold block mt-1 ${
                isHero ? 'text-[#310300]/85' : 'text-[#C9AE49]'
              }`}
            >
              Desserts and Cakes
            </span>
          </div>
        </a>

        {/* Center: Navigation Links (Desktop) */}
        <nav className="hidden lg:flex items-center gap-8">
          {NAV_LINKS.map((link, idx) => (
            <a
              key={link.label}
              href={link.href}
              className={`text-sm font-medium transition-colors pb-1 ${
                isHero
                  ? idx === 0
                    ? 'text-white border-b-2 border-white'
                    : 'text-[#310300] hover:text-white'
                  : 'text-[#EFE0D2]/85 hover:text-[#C9AE49]'
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right: Search & Mobile Toggle */}
        <div className="flex items-center gap-3 sm:gap-4">
          <button
            type="button"
            onClick={onOpenSearch}
            aria-label="Search desserts"
            className={`p-1.5 transition-colors cursor-pointer ${
              isHero
                ? 'text-[#310300] lg:text-[#EFE0D2] hover:text-[#C9AE49]'
                : 'text-[#EFE0D2] hover:text-[#C9AE49]'
            }`}
          >
            <Search className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle Menu"
            aria-expanded={mobileOpen}
            className={`lg:hidden p-1.5 cursor-pointer ${
              isHero ? 'text-[#310300]' : 'text-[#EFE0D2]'
            }`}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#310300] text-[#EFE0D2] px-5 py-4 border-t border-[#C9AE49]/20 flex flex-col gap-3">
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="text-sm font-semibold uppercase tracking-[0.18em] py-1 hover:text-[#C9AE49] transition-colors"
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
