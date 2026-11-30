import React from 'react';
import { Users } from 'lucide-react';

export default function GuestSelector({ value, onChange, label, id, compact = false, error }) {
  return (
    <div className="flex flex-col">
      {label && (
        <label htmlFor={id} className="text-xs font-medium uppercase tracking-wider text-[#5A5751] mb-1.5">
          {label}
        </label>
      )}
      <div className={`relative flex items-center bg-[#FAF6F0] border rounded-xl transition-colors ${error ? 'border-red-500' : 'border-[#DDD2C3] focus-within:border-[#1A3C34]'} ${compact ? 'px-3 py-2' : 'px-3.5 py-2.5'}`}>
        <Users className="w-4 h-4 text-[#C45C3E] mr-2 shrink-0" />
        <select
          id={id}
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          className="w-full bg-transparent text-sm font-medium text-[#1E1E1C] focus:outline-none cursor-pointer"
        >
          {[1, 2, 3, 4, 5, 6, 7, 8, 10, 12].map((n) => (
            <option key={n} value={n}>
              {n} {n === 1 ? 'Guest' : 'Guests'}
            </option>
          ))}
        </select>
      </div>
      {error && <p className="text-xs text-red-600 mt-1">{error}</p>}
    </div>
  );
}
