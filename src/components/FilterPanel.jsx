import React from 'react';
import { Search, Clock, SlidersHorizontal, X } from 'lucide-react';
import { LOCATIONS, POPULAR_CUISINES, DINING_EXPERIENCES, ALL_TIME_SLOTS } from '../data/restaurants';
import DateSelector from './DateSelector';
import GuestSelector from './GuestSelector';

export default function FilterPanel({ filters, onChange, onClear, totalResults }) {
  const activeCount = [
    filters.query,
    filters.location !== 'All Locations' ? filters.location : '',
    filters.cuisine !== 'All' ? filters.cuisine : '',
    filters.budgetTier && filters.budgetTier !== 'All' ? filters.budgetTier : '',
    filters.price !== 'All' ? filters.price : '',
    filters.minRating > 0 ? String(filters.minRating) : '',
    filters.experience !== 'All' ? filters.experience : '',
  ].filter(Boolean).length;

  return (
    <div className="bg-[#EFE7DC]/70 border border-[#E2D6C6] rounded-3xl p-5 sm:p-6 mb-8">
      <div className="flex flex-wrap items-center gap-2 mb-4 pb-4 border-b border-[#DFD2C0]">
        <span className="text-[11px] font-semibold uppercase tracking-wider text-[#5A5751] mr-1">Dining Budget:</span>
        {['All', 'Pocket-Friendly', 'Mid-Range', 'Luxury'].map((tier) => {
          const active = (filters.budgetTier || 'All') === tier;
          return (
            <button key={tier} type="button" onClick={() => onChange({ budgetTier: tier })} className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors ${active ? 'bg-[#1A3C34] text-[#FAF6F0]' : 'bg-[#FAF6F0] text-[#1E1E1C] border border-[#DDD2C3] hover:border-[#C45C3E]'}`}>
              {tier === 'All' ? 'All Budgets' : tier}
            </button>
          );
        })}
      </div>
      <div className="grid grid-cols-1 md:grid-cols-12 gap-3.5 mb-4">
        <div className="md:col-span-5 relative">
          <Search className="w-4 h-4 text-[#C45C3E] absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={filters.query}
            onChange={(e) => onChange({ query: e.target.value })}
            placeholder="Search by restaurant name, cuisine, or neighbourhood..."
            aria-label="Search restaurants"
            className="w-full pl-11 pr-4 py-2.5 rounded-2xl bg-[#FAF6F0] border border-[#DDD2C3] focus:border-[#1A3C34] focus:outline-none text-sm text-[#1E1E1C]"
          />
        </div>
        <div className="md:col-span-3">
          <DateSelector id="discover-date" value={filters.date} onChange={(date) => onChange({ date })} compact />
        </div>
        <div className="md:col-span-2">
          <div className="flex items-center bg-[#FAF6F0] border border-[#DDD2C3] focus-within:border-[#1A3C34] rounded-xl px-3 py-2">
            <Clock className="w-4 h-4 text-[#C45C3E] mr-2 shrink-0" />
            <select aria-label="Filter by time" value={filters.time} onChange={(e) => onChange({ time: e.target.value })} className="w-full bg-transparent text-sm font-medium text-[#1E1E1C] focus:outline-none">
              <option value="Any Time">Any Time</option>
              {ALL_TIME_SLOTS.map((t) => <option key={t} value={t}>{t}</option>)}
            </select>
          </div>
        </div>
        <div className="md:col-span-2">
          <GuestSelector id="discover-guests" value={filters.guests} onChange={(guests) => onChange({ guests })} compact />
        </div>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        <div>
          <label htmlFor="f-loc" className="block text-[11px] font-semibold uppercase tracking-wider text-[#5A5751] mb-1">Location</label>
          <select id="f-loc" value={filters.location} onChange={(e) => onChange({ location: e.target.value })} className="w-full px-3 py-2 rounded-xl bg-[#FAF6F0] border border-[#DDD2C3] text-sm">
            {LOCATIONS.map((loc) => <option key={loc} value={loc}>{loc}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor="f-cuisine" className="block text-[11px] font-semibold uppercase tracking-wider text-[#5A5751] mb-1">Cuisine</label>
          <select id="f-cuisine" value={filters.cuisine} onChange={(e) => onChange({ cuisine: e.target.value })} className="w-full px-3 py-2 rounded-xl bg-[#FAF6F0] border border-[#DDD2C3] text-sm">
            <option value="All">All Cuisines</option>
            {POPULAR_CUISINES.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor="f-exp" className="block text-[11px] font-semibold uppercase tracking-wider text-[#5A5751] mb-1">Experience</label>
          <select id="f-exp" value={filters.experience} onChange={(e) => onChange({ experience: e.target.value })} className="w-full px-3 py-2 rounded-xl bg-[#FAF6F0] border border-[#DDD2C3] text-sm">
            <option value="All">All Experiences</option>
            {DINING_EXPERIENCES.map((e) => <option key={e.id} value={e.id}>{e.title}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor="f-price" className="block text-[11px] font-semibold uppercase tracking-wider text-[#5A5751] mb-1">Price</label>
          <select id="f-price" value={filters.price} onChange={(e) => onChange({ price: e.target.value })} className="w-full px-3 py-2 rounded-xl bg-[#FAF6F0] border border-[#DDD2C3] text-sm">
            <option value="All">Any Price</option>
            <option value="1">₹ — Casual</option>
            <option value="2">₹₹ — Moderate</option>
            <option value="3">₹₹₹ — Upscale</option>
            <option value="4">₹₹₹₹ — Luxury</option>
          </select>
        </div>
        <div>
          <label htmlFor="f-rating" className="block text-[11px] font-semibold uppercase tracking-wider text-[#5A5751] mb-1">Rating</label>
          <select id="f-rating" value={filters.minRating} onChange={(e) => onChange({ minRating: Number(e.target.value) })} className="w-full px-3 py-2 rounded-xl bg-[#FAF6F0] border border-[#DDD2C3] text-sm">
            <option value={0}>Any Rating</option>
            <option value={4.5}>4.5+ Stars</option>
            <option value={4.7}>4.7+ Stars</option>
            <option value={4.8}>4.8+ Stars</option>
          </select>
        </div>
        <div>
          <label htmlFor="f-sort" className="block text-[11px] font-semibold uppercase tracking-wider text-[#5A5751] mb-1">Sort By</label>
          <select id="f-sort" value={filters.sortBy} onChange={(e) => onChange({ sortBy: e.target.value })} className="w-full px-3 py-2 rounded-xl bg-[#FAF6F0] border border-[#DDD2C3] text-sm">
            <option value="popularity">Popularity</option>
            <option value="rating">Highest Rated</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
          </select>
        </div>
      </div>
      <div className="mt-4 pt-3.5 border-t border-[#DFD2C0] flex flex-wrap items-center justify-between gap-2 text-xs text-[#5A5751]">
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="w-3.5 h-3.5 text-[#1A3C34]" />
          <span>Showing <strong className="text-[#1E1E1C]">{totalResults}</strong> {totalResults === 1 ? 'restaurant' : 'restaurants'} from local demo collection</span>
        </div>
        {activeCount > 0 && (
          <button type="button" onClick={onClear} className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#C45C3E]/12 text-[#C45C3E] font-semibold hover:bg-[#C45C3E] hover:text-white transition-colors">
            <X className="w-3.5 h-3.5" />
            <span>Clear Filters ({activeCount})</span>
          </button>
        )}
      </div>
    </div>
  );
}
