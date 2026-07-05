/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { Clock, MapPin, Compass, Navigation, Calendar, ExternalLink } from 'lucide-react';
import { CAFE_INFO, BUSINESS_HOURS } from '../data';

export default function HoursAndLocation() {
  const [currentDay, setCurrentDay] = useState('');
  const [cafeStatus, setCafeStatus] = useState({ isOpen: false, text: '', activeDayHours: '' });

  useEffect(() => {
    const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const now = new Date();
    const dayName = days[now.getDay()];
    setCurrentDay(dayName);

    const updateStatus = () => {
      const hoursToday = BUSINESS_HOURS.find(h => h.day === dayName);
      if (!hoursToday || hoursToday.isClosed) {
        setCafeStatus({ isOpen: false, text: 'Closed Today', activeDayHours: 'Closed' });
        return;
      }

      const currentHour = now.getHours();
      const currentMinute = now.getMinutes();
      const currentTimeInMinutes = currentHour * 60 + currentMinute;

      const [openHour, openMinute] = hoursToday.open.split(':').map(Number);
      const [closeHour, closeMinute] = hoursToday.close.split(':').map(Number);

      const openTimeInMinutes = openHour * 60 + openMinute;
      const closeTimeInMinutes = closeHour * 60 + closeMinute;

      const openNow = currentTimeInMinutes >= openTimeInMinutes && currentTimeInMinutes < closeTimeInMinutes;
      
      let statusText = '';
      if (openNow) {
        const remainingMinutes = closeTimeInMinutes - currentTimeInMinutes;
        if (remainingMinutes < 60) {
          statusText = `Open Now • Closes in ${remainingMinutes}m`;
        } else {
          statusText = `Open Now • Closes at ${hoursToday.close}`;
        }
      } else {
        statusText = 'Closed Now';
      }

      setCafeStatus({
        isOpen: openNow,
        text: statusText,
        activeDayHours: `${hoursToday.open} - ${hoursToday.close}`
      });
    };

    updateStatus();
    const interval = setInterval(updateStatus, 60000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="location" className="py-20 lg:py-28 bg-brand-cream text-brand-black scroll-mt-10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          
          {/* Left Column: Hours & Accessibility */}
          <div className="lg:col-span-5 flex flex-col justify-between text-left" id="hours-block-container">
            <div className="flex flex-col gap-6">
              <div className="flex flex-col gap-3">
                <span className="text-xs font-mono uppercase tracking-[0.25em] text-brand-coffee font-semibold">
                  Visit Us
                </span>
                <h2 className="font-display font-bold text-3xl sm:text-4xl text-brand-rich-brown tracking-tight" id="hours-title">
                  Hours & Sanctuary
                </h2>
                <p className="text-sm text-brand-rich-brown/70 leading-relaxed">
                  Join us for a tranquil dining experience. We recommend table reservations for Friday and Saturday evenings.
                </p>
              </div>

              {/* Dynamic Status Panel */}
              <div
                className={`p-5 rounded-sm border flex items-center justify-between shadow-sm transition-all duration-300 ${
                  cafeStatus.isOpen
                    ? 'bg-emerald-950 text-emerald-100 border-emerald-900 shadow-sm'
                    : 'bg-stone-900 text-stone-100 border-stone-800 shadow-sm'
                }`}
                id="hours-dynamic-indicator"
              >
                <div className="flex items-center gap-3">
                  <div className={`p-2.5 rounded-full ${cafeStatus.isOpen ? 'bg-emerald-500/20 text-emerald-400' : 'bg-stone-800 text-stone-400'}`}>
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs font-mono uppercase tracking-wider block font-bold text-brand-light-gold">
                      Current Status
                    </span>
                    <span className="font-sans font-bold text-sm block text-white">
                      {cafeStatus.text}
                    </span>
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-[10px] font-mono uppercase block text-stone-400">Today's Hours</span>
                  <span className="font-mono text-xs font-semibold text-stone-300">{cafeStatus.activeDayHours}</span>
                </div>
              </div>

              {/* Weekly Schedule Grid */}
              <div className="flex flex-col gap-2 bg-brand-black/5 border border-brand-coffee/20 p-6 rounded-sm" id="hours-weekly-schedule">
                <div className="flex items-center gap-2 mb-3 pb-2 border-b border-brand-coffee/15">
                  <Calendar className="w-4 h-4 text-brand-coffee" />
                  <span className="font-display font-bold text-sm text-brand-rich-brown">Weekly Opening Times</span>
                </div>
                {BUSINESS_HOURS.map((h) => {
                  const isToday = h.day === currentDay;
                  return (
                    <div
                      key={h.day}
                      className={`flex justify-between items-center py-2 px-3 rounded-sm text-xs font-mono transition-all ${
                        isToday
                          ? 'bg-brand-gold text-brand-black font-bold scale-[1.01] shadow-md'
                          : 'text-brand-rich-brown/80 border-b border-brand-coffee/15 hover:bg-brand-black/5'
                      }`}
                      id={`weekly-day-${h.day.toLowerCase()}`}
                    >
                      <span className="flex items-center gap-2">
                        {h.day}
                        {isToday && (
                          <span className="text-[9px] bg-brand-black text-brand-gold font-bold px-1.5 py-0.2 rounded-none tracking-widest uppercase">
                            Today
                          </span>
                        )}
                      </span>
                      <span>
                        {h.isClosed ? 'Closed' : `${h.open} - ${h.close}`}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Quick Access Info Cards */}
            <div className="grid grid-cols-2 gap-4 mt-6" id="location-quick-cards">
              <div className="p-4 border border-brand-coffee/15 rounded-sm bg-brand-black/5 text-left flex flex-col gap-1">
                <span className="text-[10px] font-mono uppercase text-brand-coffee font-bold">Transit</span>
                <span className="text-xs text-brand-rich-brown/80 leading-relaxed font-sans font-semibold">
                  Minimal Square Station (2 min walk) • Bus Line 4 & 12
                </span>
              </div>
              <div className="p-4 border border-brand-coffee/15 rounded-sm bg-brand-black/5 text-left flex flex-col gap-1">
                <span className="text-[10px] font-mono uppercase text-brand-coffee font-bold">Parking</span>
                <span className="text-xs text-brand-rich-brown/80 leading-relaxed font-sans font-semibold">
                  Complimentary 2-hour parking at Central District Valet.
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Stylized Minimal Visual Map */}
          <div className="lg:col-span-7 flex flex-col gap-4 items-stretch" id="map-block-container">
            <div className="relative flex-grow min-h-[350px] lg:min-h-full rounded-sm overflow-hidden border border-brand-coffee/20 shadow-lg flex flex-col justify-between">
              
              {/* Premium, clean map-visual replacement that has real interactivity */}
              <div className="absolute inset-0 bg-brand-cream/80 z-0 flex flex-col items-center justify-center p-6 text-center">
                {/* Traditional styled grid paper lines for Japanese architectural blueprint style */}
                <div className="absolute inset-0 bg-[radial-gradient(#4e2c0e_1px,transparent_1px)] [background-size:16px_16px] opacity-15 pointer-events-none" />
                
                {/* Visual compass ring */}
                <div className="w-56 h-56 rounded-full border border-brand-coffee/25 absolute flex items-center justify-center animate-[spin_100s_linear_infinite] pointer-events-none">
                  <div className="w-48 h-48 rounded-full border border-dashed border-brand-coffee/30 flex items-center justify-center">
                    <span className="text-[9px] font-mono text-brand-coffee uppercase tracking-widest absolute top-2 font-bold">N</span>
                    <span className="text-[9px] font-mono text-brand-coffee uppercase tracking-widest absolute bottom-2 font-bold">S</span>
                  </div>
                </div>

                {/* Minimal landmark icons styled as map pin nodes */}
                <div className="z-10 flex flex-col items-center gap-4 relative">
                  <div className="w-16 h-16 rounded-full bg-brand-gold text-brand-black flex items-center justify-center shadow-2xl relative border-4 border-brand-black animate-bounce">
                    <MapPin className="w-6 h-6" />
                    <span className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-rose-500 rounded-full border-2 border-white animate-ping" />
                  </div>
                  
                  <div className="bg-brand-black border border-brand-coffee/30 shadow-xl max-w-sm text-left rounded-sm flex flex-col gap-2 p-5" id="map-landmark-card">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-mono font-bold uppercase tracking-widest text-brand-light-gold">
                        Bento Caafe Space
                      </span>
                    </div>
                    <span className="font-display font-bold text-base text-brand-cream leading-tight">
                      {CAFE_INFO.address}
                    </span>
                    <p className="text-xs text-brand-cream/70 leading-relaxed">
                      Located adjacent to the Serenity Public Garden, on the corner of 4th and Lotus Street.
                    </p>
                    <div className="flex items-center gap-4 mt-2 pt-2 border-t border-brand-coffee/20">
                      <a
                        href={CAFE_INFO.googleMapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs font-mono font-bold uppercase text-brand-gold hover:text-brand-light-gold flex items-center gap-1.5 transition-colors"
                        id="google-maps-redirect"
                      >
                        <Navigation className="w-3.5 h-3.5" />
                        <span>Google Maps</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* Float buttons over map view */}
              <div className="absolute top-4 right-4 z-10 flex flex-col gap-2" id="map-controls">
                <a
                  href={CAFE_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 bg-brand-gold hover:bg-brand-light-gold text-brand-black border border-brand-coffee/20 shadow-md transition-all flex items-center gap-2 text-xs font-mono font-semibold"
                  id="map-btn-navigate"
                >
                  <Compass className="w-4 h-4 animate-spin-slow text-brand-black" />
                  <span>Get Directions</span>
                </a>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
