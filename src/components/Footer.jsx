import React, { useState } from 'react';
import { Mail, ArrowRight, Check, MapPin, Phone, Clock } from 'lucide-react';
import { InstagramIcon } from './SocialIcons';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
    setTimeout(() => setSubscribed(false), 3500);
  };

  return (
    <footer
      id="contact"
      className="w-full bg-[#3B170B] text-[#F7EFE4] rounded-t-[32px] sm:rounded-t-[44px] mt-8"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-12 border-b border-[#F7EFE4]/15">
          {/* Brand Column with Original Seri's Hub Logo */}
          <div className="lg:col-span-4 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-white rounded-full p-1 flex items-center justify-center shrink-0 overflow-hidden">
                  <img
                    src="/images/seris-logo.png"
                    alt="Seri's Hub Original Logo"
                    className="w-full h-full object-contain"
                  />
                </div>
                <div>
                  <h3 className="font-chunky text-2xl text-white tracking-tight">
                    Seri&apos;s Hub<span className="text-[#FF6B1A]">.</span>
                  </h3>
                  <p className="text-[10px] uppercase tracking-[0.22em] text-[#FDDD22] font-extrabold mt-0.5">
                    Desserts and Cakes
                  </p>
                </div>
              </div>

              <p className="mt-6 text-sm text-[#F7EFE4]/80 max-w-sm leading-relaxed">
                Homemade goodness. Made to be shared. Crafted from a journey of passion and friendship from Jeddah (2014) to Kottakkal (2026).
              </p>
            </div>

            <div className="mt-6 flex items-center gap-3">
              <a
                href="https://www.instagram.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-10 h-10 rounded-full border border-[#F7EFE4]/25 flex items-center justify-center hover:bg-[#FDDD22] hover:border-[#FDDD22] hover:text-[#3B170B] transition-colors"
              >
                <InstagramIcon className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Navigation & Store Support */}
          <div className="lg:col-span-4 grid grid-cols-2 gap-8">
            <div>
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#FDDD22] font-extrabold mb-4">
                Navigation
              </p>
              <ul className="space-y-2.5 text-sm">
                {[
                  { label: 'Home', href: '#home' },
                  { label: 'Our Menu', href: '#collection' },
                  { label: 'About Us', href: '#about' },
                  { label: 'Testimonials', href: '#testimonials' },
                  { label: 'Contact', href: '#contact' },
                ].map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-[#F7EFE4]/85 hover:text-[#FDDD22] transition-colors font-medium"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#FDDD22] font-extrabold mb-4">
                Store &amp; Support
              </p>
              <ul className="space-y-3 text-sm text-[#F7EFE4]/85">
                <li className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-[#FDDD22] shrink-0 mt-0.5" />
                  <span>Kottakkal, Malappuram, Kerala, India</span>
                </li>
                <li className="flex items-start gap-2">
                  <Clock className="w-4 h-4 text-[#FDDD22] shrink-0 mt-0.5" />
                  <span>Daily: 9:30 AM – 10:00 PM</span>
                </li>
                <li className="flex items-start gap-2">
                  <Phone className="w-4 h-4 text-[#FDDD22] shrink-0 mt-0.5" />
                  <a href="tel:+919847023410" className="hover:text-[#FDDD22] transition-colors">
                    +91 98470 23410
                  </a>
                </li>
                <li className="pt-1 text-white font-semibold">
                  <a href="mailto:hello@serishub.com" className="hover:text-[#FDDD22] transition-colors">
                    hello@serishub.com
                  </a>
                </li>
                <li className="text-xs text-[#F7EFE4]/60">
                  48-hour notice for bespoke multi-tier cakes.
                </li>
              </ul>
            </div>
          </div>

          {/* Newsletter & Sweet Dispatch */}
          <div className="lg:col-span-4">
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#FDDD22] font-extrabold mb-3">
              Sweet Dispatch
            </p>
            <h4 className="font-display-round font-bold text-2xl sm:text-3xl text-white leading-tight">
              Join the Tasting List
            </h4>
            <p className="mt-2 text-sm text-[#F7EFE4]/80 leading-relaxed">
              Receive seasonal cake drops, festive hampers, and limited-edition cookie boxes straight from our oven.
            </p>

            <form onSubmit={handleSubscribe} className="mt-5 flex items-center gap-2">
              <div className="relative flex-1">
                <Mail className="w-4 h-4 text-[#3B170B]/50 absolute left-4 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="w-full rounded-full bg-white text-[#3B170B] placeholder:text-[#3B170B]/50 pl-10 pr-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#FDDD22]"
                />
              </div>
              <button
                type="submit"
                aria-label="Subscribe"
                className="w-11 h-11 rounded-full bg-[#FDDD22] text-[#3B170B] hover:bg-[#FF6B1A] hover:text-white transition-colors cursor-pointer flex items-center justify-center shrink-0"
              >
                {subscribed ? <Check className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
              </button>
            </form>
            {subscribed && (
              <p className="mt-2 text-xs text-[#FDDD22] font-semibold">
                Welcome to Seri&apos;s Hub — you&apos;re on the list!
              </p>
            )}
          </div>
        </div>

        {/* Bottom Copyright Strip */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#F7EFE4]/65">
          <p>© 2026 Seri&apos;s Hub — Desserts and Cakes. All rights reserved.</p>
          <p className="uppercase tracking-[0.2em] text-[#FDDD22] font-bold">
            Crafted with Belgian Chocolate &amp; Love
          </p>
        </div>
      </div>
    </footer>
  );
}
