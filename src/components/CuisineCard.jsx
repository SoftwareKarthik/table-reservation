import React from 'react';
import { ArrowRight } from 'lucide-react';

export default function CuisineCard({ cuisine, count, onSelect }) {
  return (
    <button
      type="button"
      onClick={() => onSelect(cuisine.id)}
      className="group flex items-center gap-4 p-3.5 rounded-2xl bg-[#FAF6F0]/8 hover:bg-[#FAF6F0]/15 border border-[#FAF6F0]/15 hover:border-[#E8A587]/60 transition-all text-left cursor-pointer"
    >
      <img src={cuisine.image} alt={cuisine.name} className="w-16 h-16 rounded-xl object-cover shrink-0 group-hover:scale-105 transition-transform duration-300" />
      <div className="min-w-0 flex-1">
        <div className="flex items-center justify-between gap-2">
          <h3 className="font-serif text-lg font-semibold text-[#FAF6F0] truncate">{cuisine.name}</h3>
          <ArrowRight className="w-4 h-4 text-[#E8A587] opacity-70 group-hover:translate-x-1 group-hover:opacity-100 transition-all shrink-0" />
        </div>
        <p className="text-xs text-[#EFE7DC]/75 truncate mt-0.5">{cuisine.subtitle}</p>
        <p className="text-[11px] text-[#E8A587] mt-1 font-medium">{count} {count === 1 ? 'table' : 'tables'}</p>
      </div>
    </button>
  );
}
