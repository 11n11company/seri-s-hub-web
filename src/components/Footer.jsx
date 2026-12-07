import React, { useState } from 'react';
import { Mail, ArrowRight, Check } from 'lucide-react';
import { FacebookIcon, TwitterIcon, InstagramIcon } from './SocialIcons';

const CURRENT_YEAR = 2026;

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
    <footer id="contact" className="w-full bg-[#29170F] text-[#FFF0DA]">
      <div className="max-w-[1600px] mx-auto px-5 sm:px-8 lg:px-12 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-14 border-b border-[#FFF0DA]/15">
          {/* Brand Column with Original Seri's Hub Logo */}
          <div className="lg:col-span-4 flex flex-col justify-between">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-white rounded-full p-1.5 flex items-center justify-center shrink-0">
                <img
                  src="/images/seris-logo.png"
                  alt="Seri's Hub Original Logo"
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <h3 className="font-bold text-2xl text-white tracking-tight">Seri&apos;s Hub</h3>
                <p className="text-xs uppercase tracking-[0.25em] text-[#FFF0DA]/80 font-semibold">
                  DESSERTS AND CAKES
                </p>
              </div>
            </div>

            <p className="mt-6 text-sm text-[#FFF0DA]/75 max-w-sm leading-relaxed">
              Homemade goodness. Made to be shared. Crafted from a journey of passion and friendship from Jeddah (2014) to Kottakkal (2026).
            </p>

            <div className="mt-6 flex items-center gap-3">
              {[
                { icon: InstagramIcon, label: 'Instagram' },
                { icon: FacebookIcon, label: 'Facebook' },
                { icon: TwitterIcon, label: 'Twitter' },
              ].map(({ icon: Icon, label }) => (
                <a
                  key={label}
                  href="#home"
                  aria-label={label}
                  className="w-9 h-9 border border-[#FFF0DA]/25 flex items-center justify-center hover:bg-[#2455D6] hover:border-[#2455D6] hover:text-white transition-colors"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Navigation Links */}
          <div className="lg:col-span-4 grid grid-cols-2 gap-8">
            <div>
              <p className="text-[11px] uppercase tracking-[0.22em] text-white/50 font-bold mb-4">
                Navigation
              </p>
              <ul className="space-y-2.5 text-sm">
                {[
                  { label: 'Home', href: '#home' },
                  { label: 'Explore Menu', href: '#menu' },
                  { label: 'Signature Desserts', href: '#signature' },
                  { label: 'About Seri\'s Hub', href: '#about' },
                  { label: 'Contact', href: '#contact' },
                ].map((link) => (
                  <li key={link.label}>
                    <a href={link.href} className="hover:text-white transition-colors">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="text-[11px] uppercase tracking-[0.22em] text-white/50 font-bold mb-4">
                Atelier &amp; Contact
              </p>
              <ul className="space-y-2.5 text-sm text-[#FFF0DA]/80">
                <li>
                  <a href="#about" className="hover:text-white transition-colors">
                    About Seri&apos;s Hub
                  </a>
                </li>
                <li className="pt-2 text-white font-medium">hello@serishub.com</li>
                <li>+1 (555) 234-8910</li>
                <li className="text-xs text-[#FFF0DA]/60">Kottakkal, Kerala, India</li>
              </ul>
            </div>
          </div>

          {/* Newsletter & Direct Inquiry */}
          <div className="lg:col-span-4">
            <p className="text-[11px] uppercase tracking-[0.22em] text-white/50 font-bold mb-4">
              Sweet Dispatch
            </p>
            <h4 className="font-condensed text-3xl uppercase text-white leading-none">
              JOIN THE TASTING LIST
            </h4>
            <p className="mt-2 text-sm text-[#FFF0DA]/75">
              Receive seasonal cake drops, limited-edition cookie boxes, and private tasting invitations.
            </p>

            <form onSubmit={handleSubscribe} className="mt-5 flex">
              <div className="relative flex-1">
                <Mail className="w-4 h-4 text-[#29170F]/50 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="w-full bg-[#FFF0DA] text-[#29170F] placeholder:text-[#29170F]/50 pl-10 pr-4 py-3 text-sm focus:outline-none"
                />
              </div>
              <button
                type="submit"
                className="bg-[#2455D6] text-white px-5 py-3 text-xs font-bold uppercase tracking-widest hover:bg-[#1743B5] transition-colors cursor-pointer flex items-center gap-1.5"
              >
                {subscribed ? <Check className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
              </button>
            </form>
            {subscribed && (
              <p className="mt-2 text-xs text-[#FFF0DA]">
                Welcome to Seri&apos;s Hub — you&apos;re on the list!
              </p>
            )}
          </div>
        </div>

        {/* Bottom Legal & Oversized Wordmark Strip */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#FFF0DA]/55">
          <p>© {CURRENT_YEAR} Seri&apos;s Hub — Desserts and Cakes. All rights reserved.</p>
          <p className="uppercase tracking-[0.2em]">Crafted with Belgian Chocolate &amp; Love</p>
        </div>
      </div>
    </footer>
  );
}
