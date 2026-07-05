/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, ArrowRight, Heart, ShoppingBag } from 'lucide-react';
import { MENU_ITEMS } from '../data';
import { MenuItem } from '../types';

interface MenuSectionProps {
  onSelectItemForInquiry: (item: MenuItem) => void;
}

export default function MenuSection({ onSelectItemForInquiry }: MenuSectionProps) {
  const [activeCategory, setActiveCategory] = useState<'all' | 'bento' | 'sushi' | 'beverages' | 'desserts'>('all');
  const [activeDiet, setActiveDiet] = useState<string>('All');
  const [hoveredItemId, setHoveredItemId] = useState<string | null>(null);

  const categories = [
    { id: 'all', label: 'All Offerings', jpLabel: 'すべて' },
    { id: 'bento', label: 'Bento Boxes', jpLabel: '弁当' },
    { id: 'sushi', label: 'Sushi & Rolls', jpLabel: '寿司' },
    { id: 'beverages', label: 'Specialty Teas', jpLabel: 'お茶・飲料' },
    { id: 'desserts', label: 'Sweet Finishes', jpLabel: 'デザート' }
  ];

  const dietaryFilters = ['All', 'Vegan', 'Gluten-Free', 'Chef Special', 'Staff Favorite'];

  // Filter items
  const filteredItems = MENU_ITEMS.filter((item) => {
    const matchesCategory = activeCategory === 'all' || item.category === activeCategory;
    const matchesDiet =
      activeDiet === 'All' || item.dietaryTags.some((tag) => tag.toLowerCase() === activeDiet.toLowerCase());
    return matchesCategory && matchesDiet;
  });

  return (
    <section id="menu" className="py-20 lg:py-28 bg-brand-black text-brand-cream scroll-mt-10 border-t border-b border-brand-coffee/20">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header Block */}
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between mb-12 gap-6" id="menu-header-block">
          <div className="text-left flex flex-col gap-3">
            <span className="text-xs font-mono uppercase tracking-[0.25em] text-brand-light-gold font-semibold">
              The Collection
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-brand-cream tracking-tight" id="menu-title">
              Our Culinary Board
            </h2>
            <p className="text-sm text-brand-cream/70 max-w-lg leading-relaxed">
              Every dish is composed to deliver a harmonious balance of texture, temperature, and nutrients. Handcrafted fresh every morning.
            </p>
          </div>

          {/* Quick Dietary filter tags */}
          <div className="flex flex-wrap gap-2 items-center" id="dietary-filter-container">
            <span className="text-[10px] font-mono tracking-wider text-brand-light-gold uppercase font-bold mr-2">Filter:</span>
            {dietaryFilters.map((diet) => (
              <button
                key={diet}
                onClick={() => setActiveDiet(diet)}
                className={`px-3 py-1 text-xs font-medium rounded-full transition-all border cursor-pointer ${
                  activeDiet === diet
                    ? 'bg-brand-gold text-brand-black border-brand-gold shadow-sm'
                    : 'bg-brand-black hover:bg-brand-cream/10 text-brand-cream border-brand-coffee/35 hover:border-brand-gold/50'
                }`}
                id={`diet-filter-${diet.toLowerCase().replace(' ', '-')}`}
              >
                {diet}
              </button>
            ))}
          </div>
        </div>

        {/* Categories Tab Bar */}
        <div className="flex overflow-x-auto gap-4 pb-4 border-b border-brand-coffee/20 mb-10 scrollbar-none" id="categories-tabs">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => {
                setActiveCategory(cat.id as any);
                // Keep diet selected if items match, otherwise default to All
                setActiveDiet('All');
              }}
              className="group flex flex-col items-start gap-1 cursor-pointer pr-8 py-2 min-w-max relative"
              id={`category-tab-${cat.id}`}
            >
              <div className="flex items-center gap-2">
                <span className={`text-base font-display font-semibold tracking-tight transition-colors ${
                  activeCategory === cat.id ? 'text-brand-gold' : 'text-brand-cream/50 group-hover:text-brand-cream'
                }`}>
                  {cat.label}
                </span>
                <span className="text-[10px] text-brand-light-gold/80 font-mono opacity-80">
                  {cat.jpLabel}
                </span>
              </div>
              <span className={`h-0.5 transition-all duration-300 absolute bottom-0 left-0 ${
                activeCategory === cat.id ? 'bg-brand-gold w-3/4' : 'bg-transparent w-0 group-hover:bg-brand-light-gold/30 group-hover:w-1/2'
              }`} />
            </button>
          ))}
        </div>

        {/* Visual-First Items Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10"
          id="menu-items-grid"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                layout
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.35 }}
                key={item.id}
                onMouseEnter={() => setHoveredItemId(item.id)}
                onMouseLeave={() => setHoveredItemId(null)}
                className="group bg-brand-black border border-brand-coffee/30 rounded-sm overflow-hidden flex flex-col justify-between hover:shadow-xl hover:shadow-brand-gold/5 transition-all duration-300"
                id={`menu-item-card-${item.id}`}
              >
                {/* Visual Image container */}
                <div className="relative aspect-[4/3] overflow-hidden bg-brand-black border-b border-brand-coffee/30">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                    id={`menu-item-img-${item.id}`}
                  />
                  {/* Popular Floating Badge */}
                  {item.isPopular && (
                    <div className="absolute top-4 left-4 bg-brand-gold text-brand-black text-[9px] font-mono tracking-widest uppercase font-bold px-2.5 py-1 rounded-none shadow flex items-center gap-1">
                      <Sparkles className="w-2.5 h-2.5" />
                      <span>Popular Choice</span>
                    </div>
                  )}

                  {/* Dietary Tag Pill */}
                  <div className="absolute bottom-4 left-4 flex flex-wrap gap-1.5 pointer-events-none">
                    {item.dietaryTags.map((tag, idx) => (
                      <span
                        key={idx}
                        className="bg-brand-black/95 backdrop-blur-sm text-brand-light-gold text-[9px] font-mono tracking-wider uppercase font-semibold px-2 py-0.5 rounded-none border border-brand-coffee/35"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Dark aesthetic overlay on hover */}
                  <div className="absolute inset-0 bg-brand-black/35 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                </div>

                {/* Content Block */}
                <div className="p-6 text-left flex flex-col flex-grow justify-between gap-4">
                  <div className="flex flex-col gap-1.5">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-display font-bold text-base text-brand-cream group-hover:text-brand-gold transition-colors leading-tight">
                        {item.name}
                      </h3>
                      <span className="font-mono text-sm font-semibold text-brand-gold bg-brand-gold/10 px-2 py-0.5 rounded-sm">
                        ${item.price.toFixed(2)}
                      </span>
                    </div>
                    {/* Traditional Japanese subtitle */}
                    <span className="text-[11px] font-mono tracking-widest text-brand-light-gold/80 uppercase">
                      {item.jpName}
                    </span>
                    <p className="text-xs text-brand-cream/70 leading-relaxed mt-2">
                      {item.description}
                    </p>
                  </div>

                  {/* Interactive Pre-order button directly on card for instant conversion */}
                  <div className="border-t border-brand-coffee/20 pt-4 flex items-center justify-between mt-auto">
                    <span className="text-[10px] text-brand-light-gold uppercase tracking-widest font-mono font-bold flex items-center gap-1">
                      <Heart className="w-3 h-3 text-rose-400 fill-rose-400" />
                      <span>Premium Grade</span>
                    </span>
                    <button
                      onClick={() => onSelectItemForInquiry(item)}
                      className="text-xs font-mono font-bold uppercase tracking-wider text-brand-gold group-hover:text-brand-light-gold flex items-center gap-1 cursor-pointer transition-colors"
                      id={`menu-item-order-btn-${item.id}`}
                    >
                      <span>Inquire/Pre-Order</span>
                      <ShoppingBag className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Empty State */}
        {filteredItems.length === 0 && (
          <div className="text-center py-16 bg-brand-black border border-dashed border-brand-coffee/30 rounded-sm" id="menu-empty-state">
            <p className="text-sm text-brand-cream/50 font-medium">
              No creations match the selected dietary filter in this category.
            </p>
            <button
              onClick={() => {
                setActiveCategory('all');
                setActiveDiet('All');
              }}
              className="mt-4 text-xs font-mono font-bold text-brand-gold uppercase hover:underline cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        )}

        {/* Visual conversion block */}
        <div
          className="mt-16 p-8 bg-gradient-to-r from-brand-rich-brown to-brand-coffee text-brand-cream rounded-sm text-left flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-lg border border-brand-coffee/40"
          id="menu-conversion-banner"
        >
          <div className="flex flex-col gap-2">
            <span className="text-[10px] font-mono tracking-widest text-brand-light-gold uppercase font-bold">In a Hurry?</span>
            <h3 className="font-display font-semibold text-lg md:text-xl text-brand-cream">
              Pre-order your lunch bento and skip the line completely
            </h3>
            <p className="text-xs text-brand-cream/85 max-w-xl">
              Pick your bento boxes, specify your pick-up time, and we will prepare it fresh so it is piping hot exactly when you walk in.
            </p>
          </div>
          <button
            onClick={() => {
              const element = document.getElementById('contact');
              if (element) {
                element.scrollIntoView({ behavior: 'smooth' });
              }
            }}
            className="px-5 py-3 bg-brand-gold text-brand-black hover:bg-brand-light-gold transition-colors font-mono font-bold text-xs uppercase tracking-wider min-w-max cursor-pointer rounded-sm flex items-center gap-2"
          >
            <span>Pre-order Now</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </section>
  );
}
