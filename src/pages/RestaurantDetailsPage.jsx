import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ChevronLeft, Star, Heart, MapPin, Clock, Check, ArrowRight } from 'lucide-react';
import { RESTAURANTS } from '../data/restaurants';
import { getTodayISO, formatINR, getCoverCharge } from '../utils/validators';
import RestaurantGallery from '../components/RestaurantGallery';
import MenuPreview from '../components/MenuPreview';
import RouteInfoCard from '../components/RouteInfoCard';
import ReviewCard from '../components/ReviewCard';
import GuestSelector from '../components/GuestSelector';
import DateSelector from '../components/DateSelector';
import TimeSlotSelector from '../components/TimeSlotSelector';

export default function RestaurantDetailsPage({ favourites, onToggleFavourite, searchPrefs }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const restaurant = RESTAURANTS.find((r) => r.id === id) || RESTAURANTS[0];

  const [guests, setGuests] = useState(searchPrefs.guests || 2);
  const [date, setDate] = useState(searchPrefs.date || getTodayISO());
  const [time, setTime] = useState(restaurant.timeSlots[0] || '7:30 PM');

  const isFav = favourites.includes(restaurant.id);

  return (
    <section className="py-8 sm:py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <button type="button" onClick={() => navigate('/discover')} className="inline-flex items-center gap-1.5 text-sm font-medium text-[#5A5751] hover:text-[#1A3C34] mb-6">
        <ChevronLeft className="w-4 h-4" />
        <span>Back to Discover</span>
      </button>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
        <div className="lg:col-span-8 space-y-8">
          <RestaurantGallery images={restaurant.gallery} name={restaurant.name} />
          <div>
            <div className="flex flex-wrap items-center justify-between gap-4 mb-3">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-3 py-1 rounded-full bg-[#1A3C34] text-[#FAF6F0] text-xs font-semibold">{restaurant.cuisine}</span>
                <span className="px-3 py-1 rounded-full bg-[#EFE7DC] text-[#1E1E1C] text-xs font-semibold">{restaurant.priceCategory} · {restaurant.avgCostForTwo}</span>
                <span className="px-3 py-1 rounded-full bg-[#C45C3E]/15 text-[#C45C3E] text-xs font-semibold flex items-center gap-1">
                  <Star className="w-3.5 h-3.5 fill-current" />
                  {restaurant.rating.toFixed(1)} ({restaurant.reviewCount} demo reviews)
                </span>
              </div>
              <button type="button" onClick={() => onToggleFavourite(restaurant.id)} className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold border ${isFav ? 'bg-[#C45C3E] text-white border-[#C45C3E]' : 'bg-[#FAF6F0] text-[#1E1E1C] border-[#DDD2C3]'}`}>
                <Heart className={`w-4 h-4 ${isFav ? 'fill-current' : ''}`} />
                <span>{isFav ? 'Saved' : 'Save'}</span>
              </button>
            </div>
            <h1 className="font-serif text-3xl sm:text-5xl text-[#1E1E1C] mb-3">{restaurant.name}</h1>
            <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-[#5A5751] mb-5">
              <span className="flex items-center gap-1.5"><MapPin className="w-4 h-4 text-[#C45C3E]" />{restaurant.location}</span>
              <span className="flex items-center gap-1.5"><Clock className="w-4 h-4 text-[#C45C3E]" />{restaurant.openingHours}</span>
            </div>
            <p className="text-base text-[#3F3D38] leading-relaxed mb-6">{restaurant.description}</p>
            <div className="mb-6">
              <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#7A746B] mb-2.5">Dining Experiences</h3>
              <div className="flex flex-wrap gap-2">
                {restaurant.experiences.map((tag) => (
                  <button key={tag} type="button" onClick={() => navigate(`/discover?experience=${encodeURIComponent(tag)}`)} className="px-3.5 py-1.5 rounded-full bg-[#EFE7DC] hover:bg-[#1A3C34] hover:text-[#FAF6F0] text-xs font-medium transition-colors">
                    {tag}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#7A746B] mb-2.5">Amenities & Highlights</h3>
              <div className="flex flex-wrap gap-2">
                {restaurant.amenities.map((am) => (
                  <span key={am} className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#FAF6F0] border border-[#E6DACB] text-xs text-[#4A4741]">
                    <Check className="w-3.5 h-3.5 text-[#1A3C34]" />{am}
                  </span>
                ))}
              </div>
            </div>
          </div>
          <RouteInfoCard name={restaurant.name} location={restaurant.location} distanceKm={restaurant.distanceKm} travelTime={restaurant.travelTime} routeOrigin={restaurant.routeOrigin} routeSteps={restaurant.routeSteps} />
          <MenuPreview items={restaurant.menu} />
          <section className="py-8 border-t border-[#E6DACB]">
            <div className="flex items-baseline justify-between mb-5">
              <h2 className="font-serif text-2xl sm:text-3xl text-[#1E1E1C]">Guest Impressions</h2>
              <span className="text-xs text-[#7A746B]">Sample demo reviews</span>
            </div>
            <div className="space-y-4">
              {restaurant.reviews.map((rev) => <ReviewCard key={rev.id} review={rev} />)}
            </div>
          </section>
        </div>

        <aside className="lg:col-span-4 lg:sticky lg:top-24">
          <div className="bg-[#EFE7DC]/80 border border-[#DFD2C0] rounded-3xl p-6 shadow-lg space-y-5">
            <div>
              <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C45C3E]">Simulated Booking</span>
              <h2 className="font-serif text-2xl text-[#1E1E1C] mt-1">Reserve a Table</h2>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <GuestSelector id="detail-guests" label="Guests" value={guests} onChange={setGuests} compact />
              <DateSelector id="detail-date" label="Date" value={date} onChange={setDate} compact />
            </div>
            <TimeSlotSelector label="Available Demo Slots" slots={restaurant.timeSlots} selected={time} onSelect={setTime} />
            <div className="bg-[#FAF6F0] border border-[#E2D6C6] rounded-2xl p-3.5 space-y-1 text-xs">
              <div className="flex items-center justify-between text-[#5A5751]">
                <span>Table Cover ({formatINR(getCoverCharge(restaurant))} × {guests})</span>
                <strong className="text-sm text-[#1A3C34]">{formatINR(getCoverCharge(restaurant) * guests)}</strong>
              </div>
              <p className="text-[11px] text-[#7A746B]">Simulated booking amount · No real payment charged</p>
            </div>
            <button
              type="button"
              onClick={() => navigate(`/reserve/${restaurant.id}`, { state: { guests, date, time } })}
              className="w-full py-3.5 px-6 rounded-2xl bg-[#C45C3E] hover:bg-[#A9482D] text-[#FAF6F0] text-sm font-semibold shadow-md flex items-center justify-center gap-2"
            >
              <span>Continue to Reservation</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <p className="text-[11px] text-[#7A746B] text-center">Free simulated booking · Details carry forward automatically.</p>
          </div>
        </aside>
      </div>
    </section>
  );
}
