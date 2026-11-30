import React, { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  MapPin,
  Search,
  Star,
  Heart,
  ExternalLink,
  CalendarCheck,
  Loader2,
  Navigation,
  Utensils,
  Sparkles,
  Clock,
} from 'lucide-react';
import { fetchRealRestaurantsByLocation } from '../utils/liveRestaurantsApi';

const POPULAR_LOCATIONS = [
  'Hyderabad',
  'Bengaluru',
  'Visakhapatnam',
  'Vijayawada',
  'Chennai',
  'Mumbai',
];

function Restaurant3DCard({ restaurant, isFav, isSelected, onSelect, onToggleFavourite, onBookNow }) {
  const [tilt, setTilt] = useState({
    rotateX: 0,
    rotateY: 0,
    glareX: 50,
    glareY: 50,
    active: false,
  });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const rotateX = ((y - rect.height / 2) / (rect.height / 2)) * -6;
    const rotateY = ((x - rect.width / 2) / (rect.width / 2)) * 6;
    const glareX = (x / rect.width) * 100;
    const glareY = (y / rect.height) * 100;
    setTilt({ rotateX, rotateY, glareX, glareY, active: true });
  };

  const handleMouseLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0, glareX: 50, glareY: 50, active: false });
  };

  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${restaurant.name}, ${restaurant.location}`
  )}`;

  return (
    <div
      style={{ perspective: '1000px' }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={() => onSelect(restaurant.id)}
      className="cursor-pointer"
    >
      <div
        className={`relative group bg-white rounded-3xl overflow-hidden flex flex-col h-full border transition-colors duration-300 ${
          isSelected
            ? 'border-[#C45C3E] ring-2 ring-[#C45C3E]/50'
            : 'border-[#E6DACB] hover:border-[#C45C3E]/60'
        }`}
        style={{
          transform: `rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg) scale(${
            tilt.active || isSelected ? 1.02 : 1
          })`,
          transformStyle: 'preserve-3d',
          transition: tilt.active
            ? 'transform 0.08s ease-out'
            : 'transform 0.45s cubic-bezier(0.23, 1, 0.32, 1)',
          boxShadow: isSelected
            ? '0 0 35px rgba(196, 92, 62, 0.35), 0 22px 45px -12px rgba(18, 43, 37, 0.3)'
            : tilt.active
            ? `${-tilt.rotateY * 2}px ${tilt.rotateX * 2 + 22}px 45px -10px rgba(18, 43, 37, 0.25), 0 0 24px rgba(232, 165, 135, 0.3)`
            : '0 6px 20px -6px rgba(18, 43, 37, 0.08)',
        }}
      >
        {/* Dynamic 3D Glow Overlay */}
        <div
          className="pointer-events-none absolute inset-0 z-20 transition-opacity duration-300"
          style={{
            opacity: tilt.active || isSelected ? 1 : 0,
            background: `radial-gradient(circle 280px at ${tilt.glareX}% ${tilt.glareY}%, rgba(232, 165, 135, 0.24), transparent 70%)`,
          }}
        />

        {/* Image */}
        <div className="relative h-56 overflow-hidden bg-[#EFE7DC]">
          <img
            src={restaurant.image}
            alt={restaurant.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-black/20" />

          <div className="absolute top-3.5 left-3.5 flex items-center gap-1.5 bg-[#122B25]/85 backdrop-blur-md text-[#FAF6F0] px-3 py-1 rounded-full text-xs font-semibold border border-white/15">
            <Star className="w-3.5 h-3.5 fill-[#E8A587] text-[#E8A587]" />
            <span>{restaurant.rating}</span>
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onToggleFavourite && onToggleFavourite(restaurant.id);
            }}
            aria-label="Toggle favourite"
            className="absolute top-3.5 right-3.5 p-2.5 rounded-full bg-white/90 hover:bg-white shadow-md transition cursor-pointer z-30"
          >
            <Heart
              className={`w-4 h-4 transition ${
                isFav ? 'fill-[#C45C3E] text-[#C45C3E] scale-110' : 'text-[#1E1E1C]'
              }`}
            />
          </button>

          <div className="absolute bottom-3.5 left-3.5 right-3.5 flex items-center justify-between">
            <span className="bg-white/95 backdrop-blur-md text-[#1E1E1C] px-3 py-1 rounded-full text-[11px] font-semibold shadow-sm flex items-center gap-1">
              <Clock className="w-3 h-3 text-[#C45C3E]" />
              {restaurant.distanceKm} km · {restaurant.travelTime}
            </span>
            <span className="bg-[#1A3C34]/90 backdrop-blur-md text-[#E8A587] px-2.5 py-1 rounded-full text-[11px] font-bold">
              {restaurant.budgetTier}
            </span>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 flex-1 flex flex-col relative z-10">
          <div className="text-[11px] font-bold uppercase tracking-wider text-[#C45C3E]">
            {restaurant.cuisine}
          </div>
          <h3 className="font-serif text-2xl text-[#1E1E1C] leading-snug mt-1 group-hover:text-[#1A3C34] transition">
            {restaurant.name}
          </h3>
          <p className="text-xs text-[#5A5751] flex items-center gap-1.5 mt-2">
            <MapPin className="w-3.5 h-3.5 shrink-0 text-[#C45C3E]" />
            <span className="truncate">{restaurant.location}</span>
          </p>

          <div className="mt-6 pt-4 border-t border-[#EFE7DC] flex items-center gap-2.5">
            <a
              href={mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full bg-[#FAF6F0] hover:bg-[#EFE7DC] border border-[#E2D6C6] text-[#1E1E1C] text-xs font-semibold transition"
            >
              <ExternalLink className="w-3.5 h-3.5 text-[#C45C3E]" />
              <span>View Map</span>
            </a>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onBookNow(restaurant);
              }}
              className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full bg-gradient-to-b from-[#235247] to-[#122B25] hover:from-[#295E52] hover:to-[#16342D] text-[#FAF6F0] text-xs font-semibold shadow-md transition cursor-pointer"
            >
              <CalendarCheck className="w-4 h-4" />
              <span>Reserve Table</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function DiscoverPage({ favourites = [], onToggleFavourite }) {
  const navigate = useNavigate();

  const [selectedLocation, setSelectedLocation] = useState('Hyderabad');
  const [locationInput, setLocationInput] = useState('Hyderabad');
  const [searchTerm, setSearchTerm] = useState('');
  const [restaurants, setRestaurants] = useState([]);
  const [selectedCardId, setSelectedCardId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadRestaurants = async (loc) => {
    setLoading(true);
    setError('');
    try {
      const result = await fetchRealRestaurantsByLocation(loc);
      setRestaurants(result.restaurants);
      setSelectedLocation(result.locationName);
    } catch (err) {
      setError(err.message || 'Failed to load live restaurants. Please try again.');
      setRestaurants([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadRestaurants(selectedLocation);
  }, []);

  const handleLocationSubmit = (e) => {
    e.preventDefault();
    if (!locationInput.trim()) return;
    loadRestaurants(locationInput.trim());
  };

  const handleQuickCity = (city) => {
    setLocationInput(city);
    loadRestaurants(city);
  };

  const handleBookNow = (restaurant) => {
    navigate(`/reserve/${restaurant.id}`, { state: { restaurant } });
  };

  const filteredRestaurants = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    if (!q) return restaurants;
    return restaurants.filter(
      (r) =>
        r.name.toLowerCase().includes(q) ||
        r.cuisine.toLowerCase().includes(q) ||
        r.location.toLowerCase().includes(q)
    );
  }, [restaurants, searchTerm]);

  return (
    <div className="min-h-screen bg-[#FAF6F0]">
      {/* Luxury Full-Bleed Hero Banner */}
      <div className="relative overflow-hidden bg-[#122B25] text-[#FAF6F0]">
        <img
          src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1600&q=80"
          alt="Fine dining ambiance"
          className="absolute inset-0 w-full h-full object-cover opacity-25 scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#122B25] via-[#1A3C34]/90 to-[#122B25]/80" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-xs font-semibold tracking-wider uppercase text-[#E8A587] mb-4">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>Live Location-Based Dining Discovery</span>
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl leading-tight tracking-tight">
              Reserve the finest tables in{' '}
              <span className="text-[#E8A587] italic">{selectedLocation}</span>
            </h1>
            <p className="text-sm sm:text-base text-[#FAF6F0]/80 mt-3 max-w-xl leading-relaxed">
              Explore real-time verified restaurants around any city, check exact distances, and get instant QR e-ticket confirmation.
            </p>
          </div>

          <form
            onSubmit={handleLocationSubmit}
            className="mt-8 bg-white/10 backdrop-blur-xl border border-white/20 p-2 rounded-3xl sm:rounded-full max-w-2xl shadow-2xl flex flex-col sm:flex-row gap-2"
          >
            <div className="relative flex-1">
              <MapPin className="w-4 h-4 text-[#E8A587] absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={locationInput}
                onChange={(e) => setLocationInput(e.target.value)}
                placeholder="Search any city or area (e.g. Vizag, Jubilee Hills, Indiranagar)"
                className="w-full pl-11 pr-4 py-3 rounded-full bg-transparent text-[#FAF6F0] text-sm placeholder:text-[#FAF6F0]/60 focus:outline-none"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="px-7 py-3 rounded-full bg-[#C45C3E] hover:bg-[#B04D31] text-[#FAF6F0] text-sm font-semibold shadow-lg transition-all duration-200 cursor-pointer disabled:opacity-60 flex items-center justify-center gap-2"
            >
              <Navigation className="w-4 h-4" />
              {loading ? 'Searching...' : 'Explore City'}
            </button>
          </form>

          <div className="flex flex-wrap items-center gap-2 mt-6">
            <span className="text-xs text-[#FAF6F0]/65 mr-1">Trending cities:</span>
            {POPULAR_LOCATIONS.map((city) => {
              const active = selectedLocation.toLowerCase() === city.toLowerCase();
              return (
                <button
                  key={city}
                  type="button"
                  onClick={() => handleQuickCity(city)}
                  className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all duration-200 cursor-pointer ${
                    active
                      ? 'bg-[#E8A587] text-[#122B25] shadow-md'
                      : 'bg-white/10 text-[#FAF6F0] hover:bg-white/20 border border-white/10'
                  }`}
                >
                  {city}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <h2 className="font-serif text-2xl sm:text-3xl text-[#1E1E1C] flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-[#C45C3E]" />
              Curated Live Venues
            </h2>
            <p className="text-xs sm:text-sm text-[#5A5751] mt-0.5">
              {loading
                ? `Fetching real restaurants in ${locationInput}...`
                : `Showing ${filteredRestaurants.length} live restaurants in ${selectedLocation}`}
            </p>
          </div>

          <div className="relative w-full sm:w-80">
            <Search className="w-4 h-4 text-[#7A756E] absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Filter by restaurant name or cuisine..."
              className="w-full pl-11 pr-4 py-3 rounded-full bg-white border border-[#E2D6C6] text-sm text-[#1E1E1C] shadow-sm focus:outline-none focus:border-[#1A3C34] focus:ring-2 focus:ring-[#1A3C34]/10"
            />
          </div>
        </div>

        {loading && (
          <div className="flex flex-col items-center justify-center py-24 text-[#1A3C34]">
            <Loader2 className="w-10 h-10 animate-spin mb-3 text-[#C45C3E]" />
            <p className="text-sm font-medium">Discovering live restaurants in {locationInput}...</p>
          </div>
        )}

        {!loading && error && (
          <div className="bg-red-50 border border-red-200 text-red-800 rounded-3xl p-8 text-center max-w-lg mx-auto">
            <p className="font-medium text-sm">{error}</p>
            <button
              type="button"
              onClick={() => loadRestaurants(locationInput)}
              className="mt-4 px-6 py-2.5 rounded-full bg-[#1A3C34] text-[#FAF6F0] text-xs font-semibold cursor-pointer"
            >
              Try Again
            </button>
          </div>
        )}

        {!loading && !error && filteredRestaurants.length === 0 && (
          <div className="bg-white border border-[#E6DACB] rounded-3xl p-12 text-center shadow-sm">
            <Utensils className="w-10 h-10 text-[#C45C3E] mx-auto mb-3" />
            <h3 className="font-serif text-2xl text-[#1E1E1C]">No restaurants found</h3>
            <p className="text-sm text-[#5A5751] mt-1">
              Try searching a nearby city or clearing your cuisine filter.
            </p>
          </div>
        )}

        {!loading && !error && filteredRestaurants.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {filteredRestaurants.map((restaurant) => (
              <Restaurant3DCard
                key={restaurant.id}
                restaurant={restaurant}
                isFav={favourites.includes(restaurant.id)}
                isSelected={selectedCardId === restaurant.id}
                onSelect={(id) => setSelectedCardId(id)}
                onToggleFavourite={onToggleFavourite}
                onBookNow={handleBookNow}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}