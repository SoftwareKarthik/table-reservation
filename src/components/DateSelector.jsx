import React from 'react';
import { Calendar } from 'lucide-react';
import { getTodayISO, formatINR, getCoverCharge } from '../utils/validators';

export default function DateSelector({ value, onChange, min = getTodayISO(), label, id, compact = false, error }) {
  return (
    <div className="flex flex-col">
      {label && (
        <label htmlFor={id} className="text-xs font-medium uppercase tracking-wider text-[#5A5751] mb-1.5">
          {label}
        </label>
      )}
      <div className={`relative flex items-center bg-[#FAF6F0] border rounded-xl transition-colors ${error ? 'border-red-500' : 'border-[#DDD2C3] focus-within:border-[#1A3C34]'} ${compact ? 'px-3 py-2' : 'px-3.5 py-2.5'}`}>
        <Calendar className="w-4 h-4 text-[#C45C3E] mr-2 shrink-0" />
        <input
          id={id}
          type="date"
          min={min}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full bg-transparent text-sm font-medium text-[#1E1E1C] focus:outline-none cursor-pointer"
        />
      </div>
      {error && <p className="text-xs text-red-600 mt-1">{error}</p>}
    </div>
  );
}
