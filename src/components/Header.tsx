/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { Menu, X, Clock, Compass, Phone } from 'lucide-react';
import { CAFE_INFO, BUSINESS_HOURS } from '../data';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [cafeStatus, setCafeStatus] = useState({ isOpen: false, todayHours: '' });

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    
    // Calculate current open/closed status
    const updateStatus = () => {
      const now = new Date();
      const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
      const currentDayName = days[now.getDay()];
      const hoursToday = BUSINESS_HOURS.find(h => h.day === currentDayName);
      
      if (!hoursToday || hoursToday.isClosed) {
        setCafeStatus({ isOpen: false, todayHours: 'Closed Today' });
        return;
      }
      
      const currentHour = now.getHours();
      const currentMinute = now.getMinutes();
      const currentTimeInMinutes = currentHour * 60 + currentMinute;
      
      const [openHour, openMinute] = hoursToday.open.split(':').map(Number);
      const [closeHour, closeMinute] = hoursToday.close.split(':').map(Number);
      
      const openTimeInMinutes = openHour * 60 + openMinute;
      const [finalCloseHour, finalCloseMinute] = hoursToday.close.split(':').map(Number);
      const closeTimeInMinutes = finalCloseHour * 60 + finalCloseMinute;
      
      const openNow = currentTimeInMinutes >= openTimeInMinutes && currentTimeInMinutes < closeTimeInMinutes;
      setCafeStatus({
        isOpen: openNow,
        todayHours: `${hoursToday.open} - ${hoursToday.close}`
      });
    };

    updateStatus();
    const interval = setInterval(updateStatus, 60000); // Check every minute
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
      clearInterval(interval);
    };
  }, []);

  const scrollToSection = (id: string) => {
    setIsOpen(false);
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
    <header
      id="main-header"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-brand-black/95 backdrop-blur-md border-b border-brand-coffee/20 py-4 shadow-md'
          : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo and Traditional subtitle */}
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="text-left group flex items-baseline gap-2 cursor-pointer"
          id="logo-btn"
        >
          <span className="font-display font-bold text-2xl tracking-tight text-brand-cream group-hover:text-brand-gold transition-colors">
            {CAFE_INFO.name}
          </span>
          <span className="text-[10px] tracking-widest text-brand-light-gold uppercase font-mono hidden sm:inline">
            弁当カフェ
          </span>
        </button>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8" id="desktop-nav">
          <button
            onClick={() => scrollToSection('about')}
            className="text-sm font-medium text-brand-cream/80 hover:text-brand-gold hover:underline decoration-brand-gold/50 underline-offset-4 transition-all cursor-pointer"
            id="nav-about"
          >
            Our Story
          </button>
          <button
            onClick={() => scrollToSection('menu')}
            className="text-sm font-medium text-brand-cream/80 hover:text-brand-gold hover:underline decoration-brand-gold/50 underline-offset-4 transition-all cursor-pointer"
            id="nav-menu"
          >
            The Menu
          </button>
          <button
            onClick={() => scrollToSection('location')}
            className="text-sm font-medium text-brand-cream/80 hover:text-brand-gold hover:underline decoration-brand-gold/50 underline-offset-4 transition-all cursor-pointer"
            id="nav-location"
          >
            Hours & Location
          </button>
          <button
            onClick={() => scrollToSection('contact')}
            className="text-sm font-medium text-brand-cream/80 hover:text-brand-gold hover:underline decoration-brand-gold/50 underline-offset-4 transition-all cursor-pointer"
            id="nav-contact"
          >
            Inquire
          </button>
        </nav>

        {/* Live Status and CTA Button */}
        <div className="hidden md:flex items-center gap-4" id="live-status-cta">
          <div
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-mono transition-all duration-300 ${
              cafeStatus.isOpen
                ? 'bg-emerald-950/40 border-emerald-500/30 text-emerald-300'
                : 'bg-stone-900/40 border-stone-800 text-stone-400'
            }`}
            id="live-status-badge"
          >
            <span className={`w-1.5 h-1.5 rounded-full ${cafeStatus.isOpen ? 'bg-emerald-500 animate-pulse' : 'bg-stone-400'}`} />
            <span>{cafeStatus.isOpen ? `Open now • Closes soon` : 'Closed'}</span>
          </div>

          <button
            onClick={() => scrollToSection('contact')}
            className="px-4 py-2 bg-brand-gold text-brand-black hover:bg-brand-light-gold rounded-sm text-xs font-semibold tracking-wide uppercase transition-all duration-200 flex items-center gap-1.5 shadow-sm hover:shadow cursor-pointer animate-pulse"
            id="header-cta-btn"
          >
            <Compass className="w-3.5 h-3.5" />
            <span>Pre-Order Bento</span>
          </button>
        </div>

        {/* Mobile Menu Trigger */}
        <div className="flex items-center gap-2 md:hidden" id="mobile-menu-trigger-container">
          <div
            className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-[10px] font-mono ${
              cafeStatus.isOpen
                ? 'bg-emerald-950 border-emerald-500/30 text-emerald-300'
                : 'bg-stone-900 border-stone-800 text-stone-400'
            }`}
            id="mobile-status-badge"
          >
            <span className={`w-1 h-1 rounded-full ${cafeStatus.isOpen ? 'bg-emerald-500 animate-pulse' : 'bg-stone-400'}`} />
            <span>{cafeStatus.isOpen ? 'Open' : 'Closed'}</span>
          </div>
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-2 text-brand-cream hover:text-brand-gold transition-colors"
            aria-label="Toggle menu"
            id="mobile-menu-toggle"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {isOpen && (
        <div
          className="md:hidden fixed inset-0 top-[64px] bg-brand-black z-40 flex flex-col justify-between px-6 py-8 border-t border-brand-coffee/20 transition-transform duration-300 text-brand-cream"
          id="mobile-nav-drawer"
        >
          <div className="flex flex-col gap-6 text-left">
            <button
              onClick={() => scrollToSection('about')}
              className="text-xl font-display font-medium text-brand-cream text-left py-2 border-b border-brand-coffee/10 cursor-pointer hover:text-brand-gold"
              id="mobile-nav-about"
            >
              Our Story
            </button>
            <button
              onClick={() => scrollToSection('menu')}
              className="text-xl font-display font-medium text-brand-cream text-left py-2 border-b border-brand-coffee/10 cursor-pointer hover:text-brand-gold"
              id="mobile-nav-menu"
            >
              The Menu
            </button>
            <button
              onClick={() => scrollToSection('location')}
              className="text-xl font-display font-medium text-brand-cream text-left py-2 border-b border-brand-coffee/10 cursor-pointer hover:text-brand-gold"
              id="mobile-nav-location"
            >
              Hours & Location
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className="text-xl font-display font-medium text-brand-cream text-left py-2 border-b border-brand-coffee/10 cursor-pointer hover:text-brand-gold"
              id="mobile-nav-contact"
            >
              Inquire Now
            </button>
          </div>

          <div className="flex flex-col gap-4" id="mobile-drawer-footer">
            <div className="flex items-center gap-3 text-sm text-brand-cream/70">
              <Clock className="w-4 h-4 text-brand-light-gold" />
              <span>Today: {cafeStatus.todayHours}</span>
            </div>
            <div className="flex items-center gap-3 text-sm text-brand-cream/70">
              <Phone className="w-4 h-4 text-brand-light-gold" />
              <span>{CAFE_INFO.phone}</span>
            </div>
            <button
              onClick={() => scrollToSection('contact')}
              className="w-full py-3.5 bg-brand-gold text-brand-black font-semibold text-sm tracking-wider uppercase rounded-sm text-center shadow-md cursor-pointer hover:bg-brand-light-gold"
              id="mobile-drawer-cta"
            >
              Pre-Order via WhatsApp
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
