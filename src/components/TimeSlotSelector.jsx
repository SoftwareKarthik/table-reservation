import React from 'react';
import { ALL_TIME_SLOTS } from '../data/restaurants';

export default function TimeSlotSelector({ slots = ALL_TIME_SLOTS, selected, onSelect, label, error }) {
  return (
    <div className="flex flex-col">
      {label && (
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-medium uppercase tracking-wider text-[#5A5751]">{label}</span>
          <span className="text-[11px] text-[#7A746B]">9:00 AM – 12:30 AM (demo)</span>
        </div>
      )}
      <div className="grid grid-cols-3 sm:grid-cols-4 gap-2 max-h-56 overflow-y-auto pr-1">
        {slots.map((slot) => {
          const isSelected = selected === slot;
          return (
            <button
              key={slot}
              type="button"
              onClick={() => onSelect(slot)}
              className={`px-2.5 py-2 rounded-xl text-xs font-semibold transition-all duration-200 border cursor-pointer text-center ${
                isSelected
                  ? 'bg-[#1A3C34] text-[#FAF6F0] border-[#1A3C34] shadow-sm'
                  : 'bg-[#FAF6F0] text-[#1E1E1C] border-[#DDD2C3] hover:border-[#C45C3E] hover:text-[#C45C3E]'
              }`}
            >
              {slot}
            </button>
          );
        })}
      </div>
      {error && <p className="text-xs text-red-600 mt-1.5">{error}</p>}
    </div>
  );
}
