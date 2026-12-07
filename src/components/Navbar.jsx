import React, { useState } from 'react';
import { Search, Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Shop', href: '#menu' },
  { label: 'Desserts', href: '#signature' },
  { label: 'Cakes', href: '#menu' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar({ onOpenSearch, variant = 'hero' }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const isHero = variant === 'hero';

  return (
    <header
      className={
        isHero
          ? 'w-full px-4 sm:px-8 pt-4 sm:pt-5 pb-3 relative z-30'
          : 'sticky top-0 z-40 w-full bg-[#2455D6]/95 backdrop-blur-md border-b border-white/15 px-4 sm:px-8 py-3'
      }
    >
      <div className="flex items-center justify-between gap-4">
        {/* Left Navigation Links (Desktop) */}
        <nav className="hidden lg:flex items-center gap-6 text-[13px] font-medium tracking-wide text-white/95">
          {NAV_LINKS.slice(0, 3).map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="hover:text-[#FFF0DA] transition-colors uppercase tracking-wider text-xs font-semibold"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Center Brand Identity (Original Seri's Hub Logo + Wordmark) */}
        <a href="#home" className="flex items-center gap-2.5 group shrink-0">
          <div className="w-8 h-8 sm:w-9 sm:h-9 bg-white rounded-full p-0.5 flex items-center justify-center overflow-hidden shadow-sm">
            <img
              src="/images/seris-logo.png"
              alt="Seri's Hub Logo"
              className="w-full h-full object-contain"
            />
          </div>
          <span className="text-white font-bold tracking-tight text-lg sm:text-xl leading-none">
            Seri&apos;s Hub
          </span>
        </a>

        {/* Right Navigation Links + Search */}
        <div className="flex items-center gap-3 sm:gap-5">
          <nav className="hidden lg:flex items-center gap-6 text-[13px] font-medium tracking-wide text-white/95 mr-2">
            {NAV_LINKS.slice(3).map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="hover:text-[#FFF0DA] transition-colors uppercase tracking-wider text-xs font-semibold"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <button
            type="button"
            onClick={onOpenSearch}
            aria-label="Search desserts"
            className="text-white/90 hover:text-[#FFF0DA] transition-colors cursor-pointer"
          >
            <Search className="w-4 h-4 sm:w-[18px] sm:h-[18px]" />
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle Menu"
            className="lg:hidden text-white p-1 cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="lg:hidden mt-3 pt-3 pb-4 border-t border-white/20 flex flex-col gap-3">
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="text-white text-sm font-semibold uppercase tracking-widest hover:text-[#FFF0DA]"
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
