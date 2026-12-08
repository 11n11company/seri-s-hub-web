import React, { useState } from 'react';
import { Mail, ArrowRight, Check, MapPin, Phone, Clock } from 'lucide-react';
import { FacebookIcon, TwitterIcon, InstagramIcon } from './SocialIcons';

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
      className="w-full bg-[#310300] text-[#EFE0D2] border-t border-[#C9AE49]/25"
    >
      <div className="max-w-[1600px] mx-auto px-5 sm:px-8 lg:px-12 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-14 border-b border-[#EFE0D2]/15">
          {/* Brand Column with Original Seri's Hub Logo */}
          <div className="lg:col-span-4 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-white rounded-full p-1.5 flex items-center justify-center shrink-0">
                  <img
                    src="/images/seris-logo.png"
                    alt="Seri's Hub Original Logo"
                    className="w-full h-full object-contain"
                  />
                </div>
                <div>
                  <h3 className="font-bold text-2xl text-white tracking-tight">
                    Seri&apos;s Hub
                  </h3>
                  <p className="text-[11px] uppercase tracking-[0.24em] text-[#C9AE49] font-semibold">
                    Desserts and Cakes
                  </p>
                </div>
              </div>

              <p className="mt-6 text-sm text-[#EFE0D2]/75 max-w-sm leading-relaxed">
                Homemade goodness. Made to be shared. Crafted from a journey of passion and friendship from Jeddah (2014) to Kottakkal (2026).
              </p>
            </div>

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
                  className="w-9 h-9 border border-[#EFE0D2]/25 flex items-center justify-center hover:bg-[#FF2309] hover:border-[#FF2309] hover:text-white transition-colors"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Navigation & Customer Support */}
          <div className="lg:col-span-4 grid grid-cols-2 gap-8">
            <div>
              <p className="text-[11px] uppercase tracking-[0.22em] text-[#C9AE49] font-bold mb-4">
                Navigation
              </p>
              <ul className="space-y-2.5 text-sm">
                {[
                  { label: 'Home', href: '#home' },
                  { label: 'Featured', href: '#featured' },
                  { label: 'Our Collection', href: '#collection' },
                  { label: 'Signature Cakes', href: '#cakes' },
                  { label: 'Bestsellers', href: '#bestsellers' },
                  { label: 'Custom Orders', href: '#custom-orders' },
                  { label: 'About Us', href: '#about' },
                ].map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-[#EFE0D2]/80 hover:text-[#FFC69F] transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="text-[11px] uppercase tracking-[0.22em] text-[#C9AE49] font-bold mb-4">
                Store &amp; Support
              </p>
              <ul className="space-y-3 text-sm text-[#EFE0D2]/80">
                <li className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-[#FFC69F] shrink-0 mt-0.5" />
                  <span>Kottakkal, Malappuram, Kerala, India</span>
                </li>
                <li className="flex items-start gap-2">
                  <Clock className="w-4 h-4 text-[#FFC69F] shrink-0 mt-0.5" />
                  <span>Daily: 9:30 AM – 10:00 PM</span>
                </li>
                <li className="flex items-start gap-2">
                  <Phone className="w-4 h-4 text-[#FFC69F] shrink-0 mt-0.5" />
                  <span>+91 98470 23410</span>
                </li>
                <li className="pt-1 text-white font-medium">hello@serishub.com</li>
                <li className="text-xs text-[#EFE0D2]/60">
                  48-hour notice for bespoke multi-tier cakes.
                </li>
              </ul>
            </div>
          </div>

          {/* Newsletter & Sweet Dispatch */}
          <div className="lg:col-span-4">
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#C9AE49] font-bold mb-4">
              Sweet Dispatch
            </p>
            <h4 className="font-condensed text-3xl uppercase text-white leading-none">
              JOIN THE TASTING LIST
            </h4>
            <p className="mt-2 text-sm text-[#EFE0D2]/75 leading-relaxed">
              Receive seasonal cake drops, festive hampers, and limited-edition cookie boxes straight from our oven.
            </p>

            <form onSubmit={handleSubscribe} className="mt-5 flex">
              <div className="relative flex-1">
                <Mail className="w-4 h-4 text-[#310300]/50 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="w-full bg-[#EFE0D2] text-[#310300] placeholder:text-[#310300]/50 pl-10 pr-4 py-3 text-sm focus:outline-none"
                />
              </div>
              <button
                type="submit"
                aria-label="Subscribe"
                className="bg-[#FF2309] text-white px-5 py-3 text-xs font-bold uppercase tracking-widest hover:bg-[#FFC69F] hover:text-[#310300] transition-colors cursor-pointer flex items-center gap-1.5"
              >
                {subscribed ? <Check className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
              </button>
            </form>
            {subscribed && (
              <p className="mt-2 text-xs text-[#FFC69F]">
                Welcome to Seri&apos;s Hub — you&apos;re on the list!
              </p>
            )}
          </div>
        </div>

        {/* Bottom Copyright Strip */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#EFE0D2]/60">
          <p>© 2026 Seri&apos;s Hub — Desserts and Cakes. All rights reserved.</p>
          <p className="uppercase tracking-[0.2em] text-[#C9AE49]">
            Crafted with Belgian Chocolate &amp; Love
          </p>
        </div>
      </div>
    </footer>
  );
}
