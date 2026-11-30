import React, { useState, useMemo } from 'react';
import { useParams, useLocation, useNavigate } from 'react-router-dom';
import {
  Calendar,
  Clock,
  Users,
  MapPin,
  User,
  Mail,
  Phone,
  MessageSquare,
  CheckCircle2,
  Sun,
  Sunset,
  Moon,
} from 'lucide-react';
import { RESTAURANTS } from '../data/restaurants';
import { getTodayISO, generateDemoReservationId, getCoverCharge } from '../utils/validators';
import { getGroupedTimeSlots } from '../utils/timeSlots';

const GUEST_OPTIONS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

const PERIOD_ICONS = {
  Morning: Sun,
  Afternoon: Sunset,
  'Evening & Night': Moon,
};

export default function ReservationFormPage({ profile, onAddReservation }) {
  const { id } = useParams();
  const location = useLocation();
  const navigate = useNavigate();

  const restaurant =
    location.state?.restaurant ||
    RESTAURANTS.find((r) => r.id === id) ||
    RESTAURANTS[0];

  const { groups, allSlots, hoursLabel } = useMemo(
    () => getGroupedTimeSlots(restaurant?.openingHours),
    [restaurant?.openingHours]
  );

  const availablePeriods = useMemo(
    () => Object.keys(groups).filter((key) => groups[key].length > 0),
    [groups]
  );

  const [selectedPeriod, setSelectedPeriod] = useState(
    availablePeriods.includes('Evening & Night') ? 'Evening & Night' : availablePeriods[0]
  );
  const [date, setDate] = useState(getTodayISO());
  const [time, setTime] = useState(
    allSlots.includes('7:30 PM') ? '7:30 PM' : allSlots[0] || '7:30 PM'
  );
  const [guests, setGuests] = useState(2);
  const [fullName, setFullName] = useState(profile?.name || '');
  const [email, setEmail] = useState(profile?.email || '');
  const [phone, setPhone] = useState(profile?.phone || '');
  const [specialRequest, setSpecialRequest] = useState('');
  const [error, setError] = useState('');

  // Interactive 3D Tilt state for Right Summary Card
  const [summaryTilt, setSummaryTilt] = useState({
    rotateX: 0,
    rotateY: 0,
    glareX: 50,
    glareY: 50,
    active: false,
  });

  const handleSummaryMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const rotateX = ((y - rect.height / 2) / (rect.height / 2)) * -8;
    const rotateY = ((x - rect.width / 2) / (rect.width / 2)) * 8;
    setSummaryTilt({
      rotateX,
      rotateY,
      glareX: (x / rect.width) * 100,
      glareY: (y / rect.height) * 100,
      active: true,
    });
  };

  const handleSummaryLeave = () => {
    setSummaryTilt({ rotateX: 0, rotateY: 0, glareX: 50, glareY: 50, active: false });
  };

  const coverChargePerGuest = getCoverCharge(restaurant);
  const totalAmount = coverChargePerGuest * Number(guests);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!fullName.trim() || !email.trim() || !phone.trim()) {
      setError('Please fill in your name, email, and phone number.');
      return;
    }

    const newRes = {
      id: generateDemoReservationId(),
      restaurantId: restaurant.id,
      restaurantName: restaurant.name,
      restaurantImage: restaurant.image,
      location: restaurant.location,
      cuisine: restaurant.cuisine || 'Multi-Cuisine',
      budgetTier: restaurant.budgetTier || '₹₹',
      distanceKm: restaurant.distanceKm || 2.5,
      travelTime: restaurant.travelTime || '10 mins',
      routeOrigin: restaurant.routeOrigin || 'City Center',
      routeSteps: restaurant.routeSteps || [],
      date,
      time,
      guests: Number(guests),
      coverChargePerGuest,
      totalAmount,
      fullName: fullName.trim(),
      email: email.trim(),
      phone: phone.trim(),
      specialRequest: specialRequest.trim(),
      status: 'Pending',
      ownerMessage: `Request sent to ${restaurant.name} manager for table confirmation.`,
      createdAt: new Date().toISOString(),
    };

    onAddReservation(newRes);
    navigate(`/confirmation/${newRes.id}`);
  };

  const currentPeriodSlots = groups[selectedPeriod] || [];

  return (
    <div className="min-h-screen bg-[#FAF6F0] py-10 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Subtle Ambient Background Depth */}
      <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-[#E8A587]/20 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -left-24 w-96 h-96 rounded-full bg-[#1A3C34]/10 blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Form Card with 3D Stacked Architectural Depth */}
        <div className="lg:col-span-7 relative">
          <div className="absolute inset-0 translate-x-2.5 translate-y-2.5 rounded-[2rem] bg-gradient-to-br from-[#1A3C34]/12 via-[#C45C3E]/10 to-transparent pointer-events-none" />

          <form
            onSubmit={handleSubmit}
            className="relative bg-white/95 backdrop-blur-xl border border-white ring-1 ring-[#E2D6C6] rounded-[2rem] overflow-hidden shadow-[0_24px_60px_-15px_rgba(14,35,30,0.16),0_6px_20px_-6px_rgba(14,35,30,0.06)]"
          >
            {/* Top Luxury Accent Bar */}
            <div className="h-1.5 w-full bg-gradient-to-r from-[#122B25] via-[#C45C3E] to-[#E8A587]" />

            <div className="p-6 sm:p-8 space-y-6">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#C45C3E]">
                    Table Reservation
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-[11px] font-semibold shadow-sm">
                    <Clock className="w-3.5 h-3.5" />
                    Open: {hoursLabel}
                  </span>
                </div>
                <h1 className="font-serif text-3xl text-[#122B25] mt-1">
                  Reserve at {restaurant.name}
                </h1>
                <p className="text-xs text-[#5A5751] flex items-center gap-1 mt-1">
                  <MapPin className="w-3.5 h-3.5 text-[#C45C3E]" />
                  {restaurant.location}
                </p>
              </div>

              {error && (
                <div className="p-3.5 rounded-2xl bg-red-50 border border-red-200 text-red-700 text-xs font-medium">
                  {error}
                </div>
              )}

              {/* Date & Guests */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="flex items-center gap-1.5 text-xs font-semibold text-[#5A5751] mb-1.5">
                    <Calendar className="w-3.5 h-3.5 text-[#C45C3E]" />
                    Date
                  </label>
                  <input
                    type="date"
                    min={getTodayISO()}
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-2xl bg-[#FAF6F0] border border-[#E2D6C6] text-sm shadow-[inset_0_2px_4px_rgba(0,0,0,0.04)] focus:outline-none focus:bg-white focus:border-[#1A3C34] focus:ring-4 focus:ring-[#1A3C34]/10 transition"
                  />
                </div>

                <div>
                  <label className="flex items-center gap-1.5 text-xs font-semibold text-[#5A5751] mb-1.5">
                    <Users className="w-3.5 h-3.5 text-[#C45C3E]" />
                    Guests
                  </label>
                  <select
                    value={guests}
                    onChange={(e) => setGuests(Number(e.target.value))}
                    className="w-full px-4 py-2.5 rounded-2xl bg-[#FAF6F0] border border-[#E2D6C6] text-sm shadow-[inset_0_2px_4px_rgba(0,0,0,0.04)] focus:outline-none focus:bg-white focus:border-[#1A3C34] focus:ring-4 focus:ring-[#1A3C34]/10 transition cursor-pointer"
                  >
                    {GUEST_OPTIONS.map((n) => (
                      <option key={n} value={n}>
                        {n} {n === 1 ? 'Guest' : 'Guests'}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Meal Period Tabs + Real Time Slots */}
              <div>
                <label className="flex items-center gap-1.5 text-xs font-semibold text-[#5A5751] mb-2.5">
                  <Clock className="w-3.5 h-3.5 text-[#C45C3E]" />
                  Select Time Slot
                </label>

                {/* 3D Inset Period Switcher */}
                <div className="grid grid-cols-3 gap-2 bg-[#EFE7DC] p-1.5 rounded-2xl mb-3 shadow-[inset_0_2px_6px_rgba(0,0,0,0.07)] border border-[#E2D6C6]/60">
                  {availablePeriods.map((period) => {
                    const Icon = PERIOD_ICONS[period] || Clock;
                    const active = selectedPeriod === period;
                    return (
                      <button
                        key={period}
                        type="button"
                        onClick={() => setSelectedPeriod(period)}
                        className={`py-2 px-2 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition-all duration-200 cursor-pointer ${
                          active
                            ? 'bg-gradient-to-b from-[#1F493F] to-[#122B25] text-[#FAF6F0] shadow-[0_6px_14px_-2px_rgba(18,43,37,0.4),inset_0_1px_0_rgba(255,255,255,0.2)]'
                            : 'text-[#5A5751] hover:text-[#122B25]'
                        }`}
                      >
                        <Icon className="w-3.5 h-3.5" />
                        <span className="truncate">{period}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Slots Grid */}
                <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                  {currentPeriodSlots.map((slot) => {
                    const active = time === slot;
                    return (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => setTime(slot)}
                        className={`py-2 px-3 rounded-xl text-xs font-semibold border transition-all duration-150 cursor-pointer ${
                          active
                            ? 'bg-gradient-to-b from-[#1F493F] to-[#122B25] border-[#122B25] text-[#FAF6F0] shadow-[0_6px_14px_-3px_rgba(18,43,37,0.45)] -translate-y-0.5'
                            : 'bg-[#FAF6F0] border-[#E2D6C6] text-[#1E1E1C] hover:border-[#1A3C34] hover:bg-white'
                        }`}
                      >
                        {slot}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Guest Info */}
              <div className="space-y-4 pt-2 border-t border-[#EFE7DC]">
                <div>
                  <label className="flex items-center gap-1.5 text-xs font-semibold text-[#5A5751] mb-1.5">
                    <User className="w-3.5 h-3.5 text-[#C45C3E]" />
                    Full Name
                  </label>
                  <input
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Your full name"
                    className="w-full px-4 py-2.5 rounded-2xl bg-[#FAF6F0] border border-[#E2D6C6] text-sm shadow-[inset_0_2px_4px_rgba(0,0,0,0.04)] focus:outline-none focus:bg-white focus:border-[#1A3C34] focus:ring-4 focus:ring-[#1A3C34]/10 transition"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="flex items-center gap-1.5 text-xs font-semibold text-[#5A5751] mb-1.5">
                      <Mail className="w-3.5 h-3.5 text-[#C45C3E]" />
                      Email (For Live Confirmation)
                    </label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@gmail.com"
                      className="w-full px-4 py-2.5 rounded-2xl bg-[#FAF6F0] border border-[#E2D6C6] text-sm shadow-[inset_0_2px_4px_rgba(0,0,0,0.04)] focus:outline-none focus:bg-white focus:border-[#1A3C34] focus:ring-4 focus:ring-[#1A3C34]/10 transition"
                    />
                  </div>

                  <div>
                    <label className="flex items-center gap-1.5 text-xs font-semibold text-[#5A5751] mb-1.5">
                      <Phone className="w-3.5 h-3.5 text-[#C45C3E]" />
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98765 43210"
                      className="w-full px-4 py-2.5 rounded-2xl bg-[#FAF6F0] border border-[#E2D6C6] text-sm shadow-[inset_0_2px_4px_rgba(0,0,0,0.04)] focus:outline-none focus:bg-white focus:border-[#1A3C34] focus:ring-4 focus:ring-[#1A3C34]/10 transition"
                    />
                  </div>
                </div>

                <div>
                  <label className="flex items-center gap-1.5 text-xs font-semibold text-[#5A5751] mb-1.5">
                    <MessageSquare className="w-3.5 h-3.5 text-[#C45C3E]" />
                    Special Request (Optional)
                  </label>
                  <textarea
                    rows={3}
                    value={specialRequest}
                    onChange={(e) => setSpecialRequest(e.target.value)}
                    placeholder="Window seat, birthday celebration, dietary preference..."
                    className="w-full px-4 py-2.5 rounded-2xl bg-[#FAF6F0] border border-[#E2D6C6] text-sm shadow-[inset_0_2px_4px_rgba(0,0,0,0.04)] focus:outline-none focus:bg-white focus:border-[#1A3C34] focus:ring-4 focus:ring-[#1A3C34]/10 transition"
                  />
                </div>
              </div>

              {/* 3D Tactile Confirm Button */}
              <button
                type="submit"
                className="w-full py-3.5 rounded-2xl bg-gradient-to-b from-[#235247] via-[#1A3C34] to-[#112822] hover:from-[#295E52] hover:to-[#16342D] text-[#FAF6F0] text-sm font-semibold shadow-[0_14px_26px_-6px_rgba(18,43,37,0.55),inset_0_1px_0_rgba(255,255,255,0.22)] active:translate-y-0.5 transition-all duration-150 flex items-center justify-center gap-2 cursor-pointer"
              >
                <CheckCircle2 className="w-4 h-4 text-[#E8A587]" />
                <span>Confirm Booking · ₹{totalAmount}</span>
              </button>
            </div>
          </form>
        </div>

        {/* Right Interactive 3D Tilting Summary Card */}
        <div
          className="lg:col-span-5 lg:sticky lg:top-24 relative"
          style={{ perspective: '1100px' }}
          onMouseMove={handleSummaryMove}
          onMouseLeave={handleSummaryLeave}
        >
          {/* 3D Back Depth Layer */}
          <div
            className="absolute inset-0 rounded-[2rem] bg-gradient-to-br from-[#C45C3E]/30 via-[#1A3C34]/25 to-transparent border border-[#1A3C34]/15 pointer-events-none transition-transform duration-300"
            style={{
              transform: summaryTilt.active
                ? `translate(14px, 14px) rotateX(${summaryTilt.rotateX * 0.45}deg) rotateY(${summaryTilt.rotateY * 0.45}deg)`
                : 'translate(10px, 10px)',
            }}
          />

          <div
            className="relative bg-gradient-to-br from-[#16352D] via-[#122B25] to-[#0B1C18] text-[#FAF6F0] rounded-[2rem] overflow-hidden border border-white/15"
            style={{
              transform: `rotateX(${summaryTilt.rotateX}deg) rotateY(${summaryTilt.rotateY}deg) scale(${
                summaryTilt.active ? 1.02 : 1
              })`,
              transformStyle: 'preserve-3d',
              transition: summaryTilt.active
                ? 'transform 0.08s ease-out'
                : 'transform 0.55s cubic-bezier(0.23, 1, 0.32, 1)',
              boxShadow: summaryTilt.active
                ? `${-summaryTilt.rotateY * 2.5}px ${summaryTilt.rotateX * 2.5 + 32}px 65px -12px rgba(11,28,24,0.65), 0 0 28px rgba(232,165,135,0.22)`
                : '0 26px 55px -15px rgba(11,28,24,0.5)',
            }}
          >
            {/* Mouse-Tracking 3D Glossy Glare */}
            <div
              className="pointer-events-none absolute inset-0 z-20 transition-opacity duration-300"
              style={{
                opacity: summaryTilt.active ? 1 : 0,
                background: `radial-gradient(circle 300px at ${summaryTilt.glareX}% ${summaryTilt.glareY}%, rgba(232, 165, 135, 0.24), transparent 70%)`,
              }}
            />

            <div className="h-48 overflow-hidden bg-[#1A3C34] relative">
              <img
                src={restaurant.image}
                alt={restaurant.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#122B25] via-transparent to-black/20" />
            </div>

            <div className="relative p-6 space-y-4" style={{ transformStyle: 'preserve-3d' }}>
              <div style={{ transform: 'translateZ(24px)' }}>
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#E8A587]">
                  Live Booking Summary
                </span>
                <h2 className="font-serif text-2xl text-white mt-0.5">{restaurant.name}</h2>
                <p className="text-xs text-[#FAF6F0]/70 mt-0.5">{restaurant.location}</p>
              </div>

              <div
                className="border-t border-white/15 pt-4 space-y-2.5 text-sm"
                style={{ transform: 'translateZ(16px)' }}
              >
                <div className="flex justify-between">
                  <span className="text-[#FAF6F0]/70">Hours</span>
                  <span className="font-medium text-emerald-300 text-xs">{hoursLabel}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#FAF6F0]/70">Date</span>
                  <span className="font-semibold">{date}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#FAF6F0]/70">Time</span>
                  <span className="font-semibold text-[#E8A587]">{time}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#FAF6F0]/70">Guests</span>
                  <span className="font-semibold">{guests}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#FAF6F0]/70">Cover Charge</span>
                  <span className="font-semibold">₹{coverChargePerGuest} / guest</span>
                </div>
              </div>

              <div
                className="border-t border-white/15 pt-4 flex items-center justify-between"
                style={{ transform: 'translateZ(30px)' }}
              >
                <span className="text-sm font-semibold">Total Payable</span>
                <span className="font-serif text-3xl text-[#E8A587]">₹{totalAmount}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}