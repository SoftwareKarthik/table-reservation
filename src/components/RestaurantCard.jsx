import React from 'react';
import { Star, Heart, MapPin, ChevronRight } from 'lucide-react';
import { formatINR, getCoverCharge } from '../utils/validators';

export default function RestaurantCard({ restaurant, isFavourite, onToggleFavourite, onViewDetails, onQuickSlot, showSlots = true }) {
  return (
    <article className="group bg-[#FAF6F0] border border-[#E6DACB] rounded-3xl overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col">
      <div className="relative aspect-[4/3] overflow-hidden bg-[#EFE7DC]">
        <button type="button" onClick={() => onViewDetails(restaurant.id)} className="w-full h-full block cursor-pointer" aria-label={`View details for ${restaurant.name}`}>
          <img src={restaurant.image} alt={restaurant.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
        </button>
        <div className="absolute top-3.5 left-3.5 flex items-center gap-2">
          <span className="px-3 py-1 rounded-full bg-[#FAF6F0]/92 backdrop-blur-sm text-xs font-semibold text-[#1A3C34] shadow-sm">{restaurant.cuisine}</span>
          <span className="px-2.5 py-1 rounded-full bg-[#1A3C34]/90 text-xs font-semibold text-[#FAF6F0] flex items-center gap-1 shadow-sm">
            <Star className="w-3 h-3 fill-[#E8A587] text-[#E8A587]" />
            {restaurant.rating.toFixed(1)}
          </span>
        </div>
        <button
          type="button"
          onClick={(e) => { e.stopPropagation(); onToggleFavourite(restaurant.id); }}
          aria-label={isFavourite ? `Remove ${restaurant.name} from favourites` : `Save ${restaurant.name} to favourites`}
          className={`absolute top-3.5 right-3.5 w-9 h-9 rounded-full flex items-center justify-center backdrop-blur-sm transition-all cursor-pointer shadow-sm ${
            isFavourite ? 'bg-[#C45C3E] text-white' : 'bg-[#FAF6F0]/90 text-[#1E1E1C] hover:bg-white hover:text-[#C45C3E]'
          }`}
        >
          <Heart className={`w-4 h-4 ${isFavourite ? 'fill-current' : ''}`} />
        </button>
      </div>
      <div className="p-5 flex-1 flex flex-col">
        <div className="flex items-start justify-between gap-2 mb-1.5">
          <button type="button" onClick={() => onViewDetails(restaurant.id)} className="font-serif text-xl font-semibold text-[#1E1E1C] group-hover:text-[#1A3C34] transition-colors text-left cursor-pointer leading-snug">
            {restaurant.name}
          </button>
          <span className="text-xs font-semibold text-[#C45C3E] shrink-0 pt-1">{restaurant.priceCategory}</span>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#5A5751] mb-3">
          <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5 text-[#C45C3E] shrink-0" /><span>{restaurant.location}</span></span>
          <span className="px-2 py-0.5 rounded-full bg-[#EFE7DC] text-[11px] font-semibold text-[#1A3C34]">{restaurant.budgetTier} · {restaurant.distanceKm}</span>
        </div>
        <p className="text-sm text-[#5A5751] leading-relaxed line-clamp-2 mb-4 flex-1">{restaurant.shortDescription}</p>
        {showSlots && (
          <div className="mb-4 flex flex-wrap gap-1.5">
            {restaurant.timeSlots.slice(0, 3).map((slot) => (
              <button
                key={slot}
                type="button"
                onClick={() => (onQuickSlot ? onQuickSlot(restaurant.id, slot) : onViewDetails(restaurant.id))}
                className="px-2.5 py-1 rounded-lg bg-[#EFE7DC] hover:bg-[#1A3C34] text-[#1E1E1C] hover:text-[#FAF6F0] text-[11px] font-semibold transition-colors cursor-pointer"
              >
                {slot}
              </button>
            ))}
          </div>
        )}
        <div className="pt-3 border-t border-[#E6DACB] flex items-center justify-between">
          <span className="text-xs font-semibold text-[#1A3C34]">Booking: {formatINR(getCoverCharge(restaurant))}/guest</span>
          <button type="button" onClick={() => onViewDetails(restaurant.id)} className="inline-flex items-center gap-1 text-sm font-semibold text-[#1A3C34] hover:text-[#C45C3E] transition-colors cursor-pointer">
            <span>View Details</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </article>
  );
}
