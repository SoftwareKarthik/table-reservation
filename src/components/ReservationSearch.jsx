import React, { useState } from 'react';
import { MapPin, Calendar, Clock, Users, Search, AlertCircle } from 'lucide-react';
import { LOCATIONS, ALL_TIME_SLOTS } from '../data/restaurants';
import { getTodayISO, formatINR, getCoverCharge } from '../utils/validators';

export default function ReservationSearch({ initialValues, onSearch }) {
  const [location, setLocation] = useState(initialValues.location || 'Bengaluru');
  const [date, setDate] = useState(initialValues.date || getTodayISO());
  const [time, setTime] = useState(initialValues.time || '7:30 PM');
  const [guests, setGuests] = useState(initialValues.guests || 2);
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!date || date < getTodayISO()) {
      setError('Please select today or a future date.');
      return;
    }
    if (!guests || guests < 1) {
      setError('Please select at least 1 guest.');
      return;
    }
    setError('');
    onSearch({ location, date, time, guests });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-[#FAF6F0]/95 backdrop-blur-md border border-[#E6DACB] rounded-3xl p-3 sm:p-4 shadow-2xl max-w-5xl mx-auto"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3 items-end">
        <div className="lg:col-span-3">
          <label htmlFor="hero-location" className="block text-[11px] font-semibold uppercase tracking-wider text-[#5A5751] mb-1 pl-1">
            Location
          </label>
          <div className="flex items-center bg-white border border-[#DDD2C3] focus-within:border-[#1A3C34] rounded-2xl px-3.5 py-2.5">
            <MapPin className="w-4 h-4 text-[#C45C3E] mr-2 shrink-0" />
            <select id="hero-location" value={location} onChange={(e) => setLocation(e.target.value)} className="w-full bg-transparent text-sm font-medium text-[#1E1E1C] focus:outline-none">
              {LOCATIONS.map((loc) => <option key={loc} value={loc}>{loc}</option>)}
            </select>
          </div>
        </div>
        <div className="lg:col-span-3">
          <label htmlFor="hero-date" className="block text-[11px] font-semibold uppercase tracking-wider text-[#5A5751] mb-1 pl-1">
            Date
          </label>
          <div className="flex items-center bg-white border border-[#DDD2C3] focus-within:border-[#1A3C34] rounded-2xl px-3.5 py-2.5">
            <Calendar className="w-4 h-4 text-[#C45C3E] mr-2 shrink-0" />
            <input id="hero-date" type="date" min={getTodayISO()} value={date} onChange={(e) => setDate(e.target.value)} className="w-full bg-transparent text-sm font-medium text-[#1E1E1C] focus:outline-none" />
          </div>
        </div>
        <div className="lg:col-span-2">
          <label htmlFor="hero-time" className="block text-[11px] font-semibold uppercase tracking-wider text-[#5A5751] mb-1 pl-1">
            Time
          </label>
          <div className="flex items-center bg-white border border-[#DDD2C3] focus-within:border-[#1A3C34] rounded-2xl px-3.5 py-2.5">
            <Clock className="w-4 h-4 text-[#C45C3E] mr-2 shrink-0" />
            <select id="hero-time" value={time} onChange={(e) => setTime(e.target.value)} className="w-full bg-transparent text-sm font-medium text-[#1E1E1C] focus:outline-none">
              {ALL_TIME_SLOTS.map((t) => <option key={t} value={t}>{t}</option>)}
            </select>
          </div>
        </div>
        <div className="lg:col-span-2">
          <label htmlFor="hero-guests" className="block text-[11px] font-semibold uppercase tracking-wider text-[#5A5751] mb-1 pl-1">
            Guests
          </label>
          <div className="flex items-center bg-white border border-[#DDD2C3] focus-within:border-[#1A3C34] rounded-2xl px-3.5 py-2.5">
            <Users className="w-4 h-4 text-[#C45C3E] mr-2 shrink-0" />
            <select id="hero-guests" value={guests} onChange={(e) => setGuests(Number(e.target.value))} className="w-full bg-transparent text-sm font-medium text-[#1E1E1C] focus:outline-none">
              {[1, 2, 3, 4, 5, 6, 8, 10, 12].map((g) => <option key={g} value={g}>{g} {g === 1 ? 'Guest' : 'Guests'}</option>)}
            </select>
          </div>
        </div>
        <div className="lg:col-span-2">
          <button type="submit" className="w-full py-3 px-4 rounded-2xl bg-[#C45C3E] hover:bg-[#A9482D] text-[#FAF6F0] text-sm font-semibold shadow-md transition-all flex items-center justify-center gap-2">
            <Search className="w-4 h-4" />
            <span>Explore</span>
          </button>
        </div>
      </div>
      {error && (
        <p className="text-xs text-red-600 mt-2 pl-2 flex items-center gap-1.5">
          <AlertCircle className="w-3.5 h-3.5" />
          {error}
        </p>
      )}
    </form>
  );
}
