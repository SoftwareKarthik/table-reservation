import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Star, Trash2, MapPin, Heart } from 'lucide-react';
import { RESTAURANTS } from '../data/restaurants';
import EmptyState from '../components/EmptyState';

export default function FavouritesPage({ favourites, onToggleFavourite }) {
  const navigate = useNavigate();
  const saved = RESTAURANTS.filter((r) => favourites.includes(r.id));

  return (
    <section className="py-10 sm:py-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="mb-8">
        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C45C3E]">Saved Collection</span>
        <h1 className="font-serif text-3xl sm:text-5xl text-[#1E1E1C] mt-1.5">Your Favourites</h1>
        <p className="text-sm text-[#5A5751] mt-2">Restaurants bookmarked locally in your browser.</p>
      </div>
      {saved.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {saved.map((r) => (
            <article key={r.id} className="bg-[#FAF6F0] border border-[#E6DACB] rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all flex flex-col">
              <div className="relative aspect-[4/3] overflow-hidden">
                <img src={r.image} alt={r.name} className="w-full h-full object-cover" />
                <span className="absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-[#1A3C34]/90 text-xs font-semibold text-[#FAF6F0] flex items-center gap-1">
                  <Star className="w-3 h-3 fill-[#E8A587] text-[#E8A587]" />{r.rating.toFixed(1)}
                </span>
                <button type="button" onClick={() => onToggleFavourite(r.id)} aria-label={`Remove ${r.name}`} className="absolute top-3.5 right-3.5 w-9 h-9 rounded-full bg-[#C45C3E] text-white flex items-center justify-center shadow hover:bg-[#A9482D]">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
              <div className="p-5 flex-1 flex flex-col">
                <div className="flex items-start justify-between gap-2 mb-1">
                  <h3 className="font-serif text-xl font-semibold text-[#1E1E1C]">{r.name}</h3>
                  <span className="text-xs font-semibold text-[#C45C3E]">{r.priceCategory}</span>
                </div>
                <p className="text-xs text-[#5A5751] flex items-center gap-1 mb-3"><MapPin className="w-3.5 h-3.5 text-[#C45C3E]" />{r.location} · {r.cuisine}</p>
                <p className="text-sm text-[#5A5751] line-clamp-2 mb-5 flex-1">{r.shortDescription}</p>
                <div className="grid grid-cols-2 gap-2.5 pt-3 border-t border-[#E6DACB]">
                  <button type="button" onClick={() => navigate(`/restaurant/${r.id}`)} className="py-2.5 px-3 rounded-xl bg-[#EFE7DC] hover:bg-[#E2D6C6] text-[#1E1E1C] text-xs font-semibold">View Details</button>
                  <button type="button" onClick={() => navigate(`/reserve/${r.id}`)} className="py-2.5 px-3 rounded-xl bg-[#1A3C34] hover:bg-[#122B25] text-[#FAF6F0] text-xs font-semibold">Reserve Table</button>
                </div>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <EmptyState icon={Heart} title="No saved favourites yet" description="Tap the heart icon on any restaurant card to save it here." actionLabel="Explore Restaurants" onAction={() => navigate('/discover')} />
      )}
    </section>
  );
}
