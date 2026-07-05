/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Star, MessageSquare } from 'lucide-react';
import { GOOGLE_REVIEWS } from '../data';

export default function Reviews() {
  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }).map((_, i) => (
      <Star
        key={i}
        className={`w-4 h-4 ${
          i < rating ? 'text-brand-gold fill-brand-gold' : 'text-stone-700'
        }`}
      />
    ));
  };

  return (
    <section id="reviews" className="py-20 bg-brand-black text-brand-cream border-t border-b border-brand-coffee/20">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header Block */}
        <div className="flex flex-col items-center text-center mb-16 gap-4" id="reviews-header">
          <span className="text-xs font-mono uppercase tracking-[0.25em] text-brand-light-gold font-semibold">
            Guest Experience
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-brand-cream tracking-tight" id="reviews-title">
            Words From Our Guests
          </h2>
          
          {/* Main Google rating scorecard */}
          <div className="flex flex-col sm:flex-row items-center gap-4 bg-brand-black px-6 py-4 border border-brand-coffee/30 rounded-sm shadow-md mt-2 text-brand-cream" id="rating-scorecard">
            <div className="flex items-center gap-2">
              <span className="text-3xl font-display font-extrabold text-brand-gold">4.9</span>
              <div className="flex flex-col items-start">
                <div className="flex gap-0.5">{renderStars(5)}</div>
                <span className="text-[10px] text-brand-cream/60 font-mono">128 Google Reviews</span>
              </div>
            </div>
            <span className="hidden sm:inline text-brand-coffee/40">|</span>
            <div className="text-xs text-brand-cream/85 font-medium">
              Ranked <span className="text-brand-gold font-bold">#1 Zen Cafe</span> in the Cultural District
            </div>
          </div>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8" id="reviews-grid">
          {GOOGLE_REVIEWS.map((review) => (
            <div
              key={review.id}
              className="bg-brand-black border border-brand-coffee/30 p-8 rounded-sm hover:shadow-lg hover:shadow-brand-gold/5 hover:border-brand-gold/30 transition-all duration-300 flex flex-col justify-between text-left"
              id={`review-card-${review.id}`}
            >
              <div className="flex flex-col gap-4">
                <div className="flex items-center justify-between">
                  <div className="flex flex-col">
                    <span className="font-display font-bold text-sm text-brand-cream">
                      {review.author}
                    </span>
                    <span className="text-[10px] font-mono text-brand-light-gold/80">
                      {review.date}
                    </span>
                  </div>
                  <div className="flex gap-0.5">{renderStars(review.rating)}</div>
                </div>
                
                <p className="text-xs text-brand-cream/80 leading-relaxed italic">
                  "{review.comment}"
                </p>
              </div>

              <div className="border-t border-brand-coffee/20 pt-4 mt-6 flex items-center justify-between text-[10px] font-mono text-brand-cream/40">
                <span className="flex items-center gap-1">
                  <MessageSquare className="w-3.5 h-3.5 text-brand-gold/60" />
                  <span>Verified Guest</span>
                </span>
                <span className="uppercase tracking-widest">{review.source}</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
