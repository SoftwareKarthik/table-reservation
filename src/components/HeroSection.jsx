import React from 'react';
import { Sparkles, Check } from 'lucide-react';
import { IMAGES } from '../data/restaurants';
import ReservationSearch from './ReservationSearch';

export default function HeroSection({ searchPrefs, onHeroSearch }) {
  return (
    <section className="relative overflow-hidden bg-[#1A3C34]">
      <div className="absolute inset-0">
        <img
          src={IMAGES.heroRooftop}
          alt="Candlelit rooftop restaurant terrace at twilight"
          className="w-full h-full object-cover object-center scale-105 opacity-75"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#122B25]/80 via-[#1A3C34]/55 to-[#122B25]/92" />
      </div>
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-14 sm:pt-24 sm:pb-20 lg:pt-28 lg:pb-24">
        <div className="max-w-3xl mx-auto text-center mb-10 sm:mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FAF6F0]/12 border border-[#FAF6F0]/25 text-[#FAF6F0] text-xs font-medium tracking-wide mb-6 backdrop-blur-sm">
            <Sparkles className="w-3.5 h-3.5 text-[#E8A587]" />
            <span>Editorial Dining Discovery · Simulated Demo Reservations</span>
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold text-[#FAF6F0] leading-[1.1] tracking-tight mb-5">
            Every great evening starts with a table.
          </h1>
          <p className="text-base sm:text-lg text-[#EFE7DC]/90 max-w-2xl mx-auto leading-relaxed font-light">
            Find your next favourite place to dine, celebrate and create unforgettable moments.
          </p>
        </div>
        <ReservationSearch initialValues={searchPrefs} onSearch={onHeroSearch} />
        <div className="mt-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-2 text-xs text-[#EFE7DC]/80">
          <span className="flex items-center gap-1.5"><Check className="w-3.5 h-3.5 text-[#E8A587]" /> 12 Curated Demo Venues</span>
          <span className="flex items-center gap-1.5"><Check className="w-3.5 h-3.5 text-[#E8A587]" /> 8 Dining Experiences</span>
          <span className="flex items-center gap-1.5"><Check className="w-3.5 h-3.5 text-[#E8A587]" /> Instant Simulated Booking</span>
        </div>
      </div>
    </section>
  );
}
