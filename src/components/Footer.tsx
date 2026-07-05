/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { CAFE_INFO } from '../data';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const handleScrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // Header height
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <footer className="bg-brand-black text-brand-cream pt-16 pb-12 border-t border-brand-coffee/20 relative overflow-hidden">
      {/* Subtle traditional Japanese wave background ornament */}
      <div className="absolute inset-0 bg-[radial-gradient(#ffc107_1px,transparent_1px)] [background-size:24px_24px] opacity-[0.015] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-12 gap-12 border-b border-white/5 pb-12 text-left">
        {/* Brand identity column */}
        <div className="md:col-span-5 flex flex-col gap-4">
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="text-left font-display font-extrabold text-2xl tracking-tight text-brand-cream hover:text-brand-gold transition-colors cursor-pointer block w-fit"
            id="footer-brand"
          >
            {CAFE_INFO.name}
          </button>
          <span className="text-[10px] font-mono tracking-[0.3em] uppercase text-brand-light-gold font-bold">
            {CAFE_INFO.tagline}
          </span>
          <p className="text-xs text-brand-cream/60 leading-relaxed max-w-sm mt-2">
            A minimalist sanctuary uniting traditional Japanese bento precision with the meditative calm of ceremonial teas. Hand-composed every day.
          </p>
        </div>

        {/* Sitemap links column */}
        <div className="md:col-span-3 flex flex-col gap-4">
          <span className="text-[10px] font-mono tracking-widest uppercase text-brand-light-gold font-bold">Navigation</span>
          <div className="flex flex-col gap-2 text-xs text-brand-cream/70">
            <button
              onClick={() => handleScrollTo('about')}
              className="hover:text-brand-gold transition-colors cursor-pointer text-left font-medium hover:underline underline-offset-4 decoration-brand-gold"
              id="footer-link-about"
            >
              Our Story
            </button>
            <button
              onClick={() => handleScrollTo('menu')}
              className="hover:text-brand-gold transition-colors cursor-pointer text-left font-medium hover:underline underline-offset-4 decoration-brand-gold"
              id="footer-link-menu"
            >
              The Menu
            </button>
            <button
              onClick={() => handleScrollTo('location')}
              className="hover:text-brand-gold transition-colors cursor-pointer text-left font-medium hover:underline underline-offset-4 decoration-brand-gold"
              id="footer-link-location"
            >
              Hours & Location
            </button>
            <button
              onClick={() => handleScrollTo('contact')}
              className="hover:text-brand-gold transition-colors cursor-pointer text-left font-medium hover:underline underline-offset-4 decoration-brand-gold"
              id="footer-link-contact"
            >
              Inquire Now
            </button>
          </div>
        </div>

        {/* Contact info column */}
        <div className="md:col-span-4 flex flex-col gap-4">
          <span className="text-[10px] font-mono tracking-widest uppercase text-brand-light-gold font-bold">Contact Desk</span>
          <div className="flex flex-col gap-2.5 text-xs text-brand-cream/70">
            <p className="leading-relaxed">
              <span className="font-bold text-brand-cream/85 block mb-0.5 font-sans">Location:</span>
              <span className="font-mono text-[11px]">{CAFE_INFO.address}</span>
            </p>
            <p>
              <span className="font-bold text-brand-cream/85 block mb-0.5 font-sans">Telephone:</span>
              <a href={`tel:${CAFE_INFO.phone}`} className="font-mono text-[11px] hover:text-brand-gold hover:underline decoration-brand-gold">
                {CAFE_INFO.phone}
              </a>
            </p>
            <p>
              <span className="font-bold text-brand-cream/85 block mb-0.5 font-sans">Inquiries:</span>
              <a href={`mailto:${CAFE_INFO.email}`} className="font-mono text-[11px] hover:text-brand-gold hover:underline decoration-brand-gold">
                {CAFE_INFO.email}
              </a>
            </p>
          </div>
        </div>
      </div>

      {/* Copyright footer bar */}
      <div className="max-w-7xl mx-auto px-6 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-brand-cream/40 font-mono text-left w-full">
        <p>© {currentYear} {CAFE_INFO.name}. All rights reserved.</p>
        <p className="flex items-center gap-2">
          <span>Zen Craftsmanship</span>
          <span>•</span>
          <span>Designed with Intention</span>
        </p>
      </div>
    </footer>
  );
}
