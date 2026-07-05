/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { ShieldCheck, Heart, Sparkles } from 'lucide-react';
import { CAFE_INFO } from '../data';

export default function AboutSection() {
  const pillars = [
    {
      icon: <Sparkles className="w-5 h-5 text-brand-gold" />,
      title: 'Seasonal Harmony',
      desc: 'Our menu changes with the micro-seasons of nature, reflecting the Japanese principle of Shun (旬) — sourcing ingredients at their absolute peak of flavor.'
    },
    {
      icon: <ShieldCheck className="w-5 h-5 text-brand-gold" />,
      title: 'Artisanal Integrity',
      desc: 'From our hand-ground ceremonial tea to house-cooked teriyaki sauces, we eliminate processed additives. Food prepared with patience and strict precision.'
    },
    {
      icon: <Heart className="w-5 h-5 text-brand-gold" />,
      title: 'Mindful Sanctuary',
      desc: 'Designed around Japanese wabi-sabi principles, our physical space offers organic textures, acoustic silence, and low visual noise to soothe the mind.'
    }
  ];

  return (
    <section id="about" className="py-20 lg:py-28 bg-brand-cream text-brand-black">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left visual-first block */}
          <div className="lg:col-span-5 relative" id="about-image-container">
            <div className="relative aspect-[3/4] rounded-sm overflow-hidden shadow-xl border border-brand-coffee/20 bg-brand-black">
              <img
                src="https://images.unsplash.com/photo-1536256263959-770b48d82b0a?auto=format&fit=crop&q=80&w=800"
                alt="Matcha tea ceremony preparation at Bento Cafe"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
                id="about-main-img"
              />
              <div className="absolute inset-0 bg-brand-rich-brown/15 hover:bg-transparent transition-all duration-300 pointer-events-none" />
            </div>

            {/* Float signature box */}
            <div
              className="absolute -bottom-6 -right-6 md:right-[-2rem] bg-brand-black p-6 text-brand-cream max-w-xs shadow-2xl rounded-sm border border-brand-coffee/25 font-sans"
              id="about-floating-quote"
            >
              <p className="text-sm italic font-light leading-relaxed mb-3 text-brand-cream/90">
                "Our philosophy is simple: cut away the unnecessary noise. Every bento is a clean canvas, composed with balance."
              </p>
              <div className="flex flex-col">
                <span className="text-xs font-mono tracking-widest text-brand-gold uppercase font-bold">Kaito Tanaka</span>
                <span className="text-[10px] text-brand-cream/60">Executive Chef & Tea Master</span>
              </div>
            </div>
          </div>

          {/* Right text-focused block */}
          <div className="lg:col-span-7 text-left flex flex-col gap-8 lg:pl-6" id="about-content-container">
            <div className="flex flex-col gap-3">
              <span className="text-xs font-mono uppercase tracking-[0.25em] text-brand-coffee font-semibold">
                The Heritage & Vision
              </span>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-brand-rich-brown tracking-tight" id="about-heading">
                Crafting Culinary Poise <br />
                <span className="text-brand-coffee font-light italic">One Bento Box at a Time</span>
              </h2>
            </div>

            <p className="text-brand-rich-brown/80 leading-relaxed text-base" id="about-description">
              {CAFE_INFO.about} We believe a meal is more than physical nourishment; it is an opportunity to pause, breathe, and savor sensory details. Our bento boxes offer a balanced arrangement of lean protein, nourishing grains, and probiotic pickles — providing sustained, vibrant energy throughout the day.
            </p>

            {/* Core pillars checklist */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-4" id="about-pillars">
              {pillars.map((p, idx) => (
                <div key={idx} className="flex flex-col gap-3 p-5 bg-brand-black/5 border border-brand-coffee/20 rounded-sm hover:border-brand-coffee transition-colors">
                  <div className="p-2.5 bg-brand-black/10 rounded-sm w-fit shadow-sm border border-brand-coffee/10">
                    {p.icon}
                  </div>
                  <h3 className="font-display font-bold text-sm text-brand-rich-brown">
                    {p.title}
                  </h3>
                  <p className="text-xs text-brand-rich-brown/70 leading-relaxed">
                    {p.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
