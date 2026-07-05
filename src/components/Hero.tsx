/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { ArrowRight, Compass, Sparkles } from 'lucide-react';
import { CAFE_INFO } from '../data';

export default function Hero() {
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
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden bg-brand-black text-brand-cream"
    >
      {/* Background Graphic elements for premium architectural layout */}
      <div className="absolute top-1/4 left-10 w-96 h-96 rounded-full bg-brand-gold/10 blur-3xl -z-10 pointer-events-none" />
      <div className="absolute bottom-1/4 right-10 w-96 h-96 rounded-full bg-brand-rich-brown/25 blur-3xl -z-10 pointer-events-none" />

      {/* Main split layout for desktop */}
      <div className="max-w-7xl mx-auto px-6 py-12 lg:py-20 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left text column */}
        <div className="lg:col-span-6 text-left flex flex-col items-start gap-6 z-10" id="hero-text-container">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-3 py-1 bg-brand-gold/15 text-brand-gold border border-brand-gold/30 rounded-full"
            id="hero-badge"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span className="text-[11px] font-mono font-medium tracking-wider uppercase">
              Award-Winning Culinary Craft
            </span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="flex flex-col gap-2"
          >
            <span className="text-xs tracking-[0.3em] text-brand-light-gold font-mono uppercase font-semibold">
              {CAFE_INFO.tagline}
            </span>
            <h1 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl text-brand-cream tracking-tight leading-[1.1]" id="hero-heading">
              A serene corner for <span className="text-brand-gold underline decoration-brand-light-gold/40 decoration-wavy underline-offset-8">mindful dining</span>.
            </h1>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-brand-cream/80 text-base sm:text-lg leading-relaxed max-w-xl"
            id="hero-paragraph"
          >
            {CAFE_INFO.subtitle} Experience the harmony of seasonally-curated bento boxes and stone-ground specialty matcha, served daily in an architectural haven.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto mt-2"
            id="hero-cta-group"
          >
            <button
              onClick={() => handleScrollTo('menu')}
              className="px-6 py-4 bg-brand-gold text-brand-black hover:bg-brand-light-gold rounded-sm font-semibold text-sm tracking-wider uppercase transition-all duration-200 flex items-center justify-center gap-2 group shadow-md hover:shadow-lg hover:shadow-brand-gold/15 cursor-pointer"
              id="hero-primary-btn"
            >
              <span>Explore Visual Menu</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
            <button
              onClick={() => handleScrollTo('contact')}
              className="px-6 py-4 bg-transparent hover:bg-brand-cream/10 text-brand-cream border border-brand-cream/30 hover:border-brand-gold rounded-sm font-semibold text-sm tracking-wider uppercase transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer"
              id="hero-secondary-btn"
            >
              <Compass className="w-4 h-4 text-brand-light-gold" />
              <span>Pre-order Bento / Book Table</span>
            </button>
          </motion.div>

          {/* Quick core specs (hours / location) directly below CTAs for high conversion */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="grid grid-cols-2 gap-8 border-t border-brand-coffee/20 pt-6 w-full max-w-lg mt-4 font-mono text-xs"
            id="hero-quick-stats"
          >
            <div className="flex flex-col gap-1">
              <span className="text-brand-light-gold uppercase tracking-widest font-bold">Location</span>
              <span className="text-brand-cream/90 font-sans font-medium line-clamp-1">{CAFE_INFO.address.split(',')[0]}</span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-brand-light-gold uppercase tracking-widest font-bold">Hours Today</span>
              <span className="text-brand-cream/90 font-sans font-medium">08:00 - 20:00 Daily</span>
            </div>
          </motion.div>
        </div>

        {/* Right visual-first image column */}
        <div className="lg:col-span-6 relative w-full flex items-center justify-center" id="hero-image-container">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9 }}
            className="relative w-full aspect-[4/3] sm:aspect-square lg:aspect-[1.1/1] rounded-sm overflow-hidden shadow-2xl border-4 border-brand-coffee bg-brand-black"
          >
            {/* Immersive high-quality Japanese cafe interior from Unsplash */}
            <img
              src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&q=80&w=1200"
              alt="Bento Cafe interior - beautiful minimalist wooden design"
              className="w-full h-full object-cover brightness-95"
              referrerPolicy="no-referrer"
              id="hero-main-img"
            />
            {/* Absolute overlay elements for premium editorial look */}
            <div className="absolute inset-0 bg-gradient-to-t from-brand-black/60 via-transparent to-transparent pointer-events-none" />

            <div className="absolute bottom-6 left-6 right-6 bg-brand-black/95 backdrop-blur-md p-4 rounded-sm border border-brand-coffee/30 flex items-center justify-between shadow-lg text-brand-cream" id="hero-img-floating-caption">
              <div>
                <span className="text-[10px] tracking-widest font-mono text-brand-light-gold uppercase font-bold block mb-0.5">Atmosphere</span>
                <span className="font-display font-semibold text-brand-cream text-sm">Zen Design Studio Space</span>
              </div>
              <div className="text-right">
                <span className="text-[10px] tracking-widest font-mono text-brand-light-gold uppercase font-bold block mb-0.5">Capacity</span>
                <span className="font-display font-semibold text-brand-cream text-sm">24 Indoor, 12 Terrace</span>
              </div>
            </div>
          </motion.div>

          {/* Floating accent graphics */}
          <div className="absolute -top-4 -right-4 w-12 h-12 bg-brand-rich-brown border border-brand-coffee/30 rounded-none transform rotate-12 -z-10 hidden sm:block" />
          <div className="absolute -bottom-4 -left-4 w-20 h-20 bg-brand-gold/10 rounded-sm -z-10 hidden sm:block" />
        </div>
      </div>
    </section>
  );
}
