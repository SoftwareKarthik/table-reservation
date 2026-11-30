import React, { useMemo } from 'react';
import { POPULAR_CUISINES, RESTAURANTS } from '../data/restaurants';
import CuisineCard from './CuisineCard';

export default function CuisineSection({ onSelectCuisine }) {
  const counts = useMemo(() => {
    const map = {};
    POPULAR_CUISINES.forEach((c) => {
      map[c.id] = RESTAURANTS.filter((r) => r.cuisine === c.id).length;
    });
    return map;
  }, []);

  return (
    <section className="py-16 sm:py-20 bg-[#1A3C34] text-[#FAF6F0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E8A587]">Global Kitchens</span>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#FAF6F0] mt-1.5">Popular Cuisines</h2>
          </div>
          <p className="text-sm text-[#EFE7DC]/80 max-w-md">
            Select any culinary tradition to filter our curated demo collection instantly.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {POPULAR_CUISINES.map((c) => (
            <CuisineCard key={c.id} cuisine={c} count={counts[c.id] || 0} onSelect={onSelectCuisine} />
          ))}
        </div>
      </div>
    </section>
  );
}
