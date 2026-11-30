import React from 'react';
import { X, MapPin, Star, ArrowRight } from 'lucide-react';
import { RESTAURANTS } from '../data/restaurants';
import { formatDisplayDate } from '../utils/validators';

export default function AlternativeSlotsModal({
  isOpen,
  originalReservation,
  tableSlots,
  onClose,
  onBookAlternative,
}) {
  if (!isOpen || !originalReservation) return null;

  const alternatives = RESTAURANTS.filter(
    (r) => r.id !== originalReservation.restaurantId && (tableSlots[r.id] ?? 0) > 0
  ).sort((a, b) => (tableSlots[b.id] ?? 0) - (tableSlots[a.id] ?? 0));

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1E1E1C]/60 backdrop-blur-sm">
      <div className="bg-[#FAF6F0] border border-[#E2D6C6] rounded-3xl max-w-2xl w-full max-h-[85vh] flex flex-col shadow-2xl overflow-hidden">
        <div className="p-6 border-b border-[#E6DACB] flex items-start justify-between gap-4">
          <div>
            <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C45C3E]">
              Alternative Restaurants Available
            </span>
            <h3 className="font-serif text-2xl text-[#1E1E1C] mt-1">
              Free Table Slots Nearby
            </h3>
            <p className="text-xs text-[#5A5751] mt-1">
              For {originalReservation.guests} guests · {formatDisplayDate(originalReservation.date)} at {originalReservation.time}
            </p>
          </div>
          <button type="button" onClick={onClose} aria-label="Close modal" className="p-1.5 rounded-full hover:bg-[#EFE7DC]">
            <X className="w-5 h-5 text-[#5A5751]" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto space-y-3.5">
          {alternatives.length === 0 ? (
            <p className="text-sm text-[#5A5751] text-center py-8">
              Currently no other restaurants have free table slots. Please check again shortly.
            </p>
          ) : (
            alternatives.map((rest) => {
              const freeCount = tableSlots[rest.id] ?? 0;
              return (
                <div
                  key={rest.id}
                  className="bg-white border border-[#E6DACB] rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:shadow-md transition-shadow"
                >
                  <div className="flex items-center gap-3.5">
                    <img src={rest.image} alt={rest.name} className="w-16 h-16 rounded-xl object-cover shrink-0" />
                    <div>
                      <div className="flex items-center gap-2">
                        <h4 className="font-serif text-lg font-semibold text-[#1E1E1C]">{rest.name}</h4>
                        <span className="inline-flex items-center gap-0.5 text-xs font-semibold text-[#1A3C34]">
                          <Star className="w-3 h-3 fill-[#E8A587] text-[#E8A587]" />
                          {rest.rating.toFixed(1)}
                        </span>
                      </div>
                      <p className="text-xs text-[#5A5751] flex items-center gap-1 mt-0.5">
                        <MapPin className="w-3 h-3 text-[#C45C3E]" />
                        {rest.location} · {rest.cuisine}
                      </p>
                      <span className="inline-block mt-1.5 px-2.5 py-0.5 rounded-full bg-[#1A3C34]/12 text-[#1A3C34] text-[11px] font-semibold">
                        {freeCount} {freeCount === 1 ? 'Table Slot' : 'Table Slots'} Free
                      </span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => onBookAlternative(rest)}
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full bg-[#1A3C34] hover:bg-[#122B25] text-[#FAF6F0] text-xs font-semibold shrink-0 cursor-pointer"
                  >
                    <span>Book Slot</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}