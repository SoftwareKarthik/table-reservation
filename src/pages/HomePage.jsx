import React, { useState, useMemo } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
  MapPin,
  Calendar,
  Clock,
  Users,
  Search,
  Sparkles,
  QrCode,
  BellRing,
  ShieldCheck,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react';
import { generateTimeSlots } from '../utils/timeSlots';

const CITIES = ['Hyderabad', 'Bengaluru', 'Visakhapatnam', 'Vijayawada', 'Chennai', 'Mumbai'];
const GUEST_OPTIONS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

function Feature3DCard({ icon: Icon, title, desc }) {
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0, glareX: 50, glareY: 50, active: false });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const rotateX = ((y - rect.height / 2) / (rect.height / 2)) * -7;
    const rotateY = ((x - rect.width / 2) / (rect.width / 2)) * 7;
    setTilt({
      rotateX,
      rotateY,
      glareX: (x / rect.width) * 100,
      glareY: (y / rect.height) * 100,
      active: true,
    });
  };

  return (
    <div
      style={{ perspective: '1000px' }}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setTilt({ rotateX: 0, rotateY: 0, glareX: 50, glareY: 50, active: false })}
    >
      <div
        className="relative bg-white border border-[#E6DACB] rounded-3xl p-7 h-full overflow-hidden"
        style={{
          transform: `rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg) scale(${tilt.active ? 1.02 : 1})`,
          transformStyle: 'preserve-3d',
          transition: tilt.active ? 'transform 0.08s ease-out' : 'transform 0.45s cubic-bezier(0.23, 1, 0.32, 1)',
          boxShadow: tilt.active
            ? `${-tilt.rotateY * 2}px ${tilt.rotateX * 2 + 20}px 40px -12px rgba(18, 43, 37, 0.22), 0 0 20px rgba(232, 165, 135, 0.28)`
            : '0 8px 24px -8px rgba(18, 43, 37, 0.08)',
        }}
      >
        <div
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            opacity: tilt.active ? 1 : 0,
            background: `radial-gradient(circle 240px at ${tilt.glareX}% ${tilt.glareY}%, rgba(232, 165, 135, 0.22), transparent 70%)`,
          }}
        />
        <div
          className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#1F493F] to-[#0E231E] text-[#E8A587] flex items-center justify-center mb-5 shadow-lg"
          style={{ transform: 'translateZ(26px)' }}
        >
          <Icon className="w-6 h-6" />
        </div>
        <h3 className="font-serif text-2xl text-[#1E1E1C]" style={{ transform: 'translateZ(18px)' }}>
          {title}
        </h3>
        <p className="text-sm text-[#5A5751] mt-2 leading-relaxed" style={{ transform: 'translateZ(12px)' }}>
          {desc}
        </p>
      </div>
    </div>
  );
}

export default function HomePage({ searchPrefs, setSearchPrefs }) {
  const navigate = useNavigate();

  // Interactive 3D Tilt state for Bottom Owner CTA Banner
  const [ctaTilt, setCtaTilt] = useState({
    rotateX: 0,
    rotateY: 0,
    glareX: 50,
    glareY: 50,
    active: false,
  });

  const handleCtaMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const rotateX = ((y - rect.height / 2) / (rect.height / 2)) * -5;
    const rotateY = ((x - rect.width / 2) / (rect.width / 2)) * 5;
    setCtaTilt({
      rotateX,
      rotateY,
      glareX: (x / rect.width) * 100,
      glareY: (y / rect.height) * 100,
      active: true,
    });
  };

  const handleCtaLeave = () => {
    setCtaTilt({ rotateX: 0, rotateY: 0, glareX: 50, glareY: 50, active: false });
  };

  const timeOptions = useMemo(() => {
    const { slots } = generateTimeSlots('09:00-24:00', 30);
    return slots.map((s) => s.label);
  }, []);

  const handleExplore = (e) => {
    e.preventDefault();
    navigate('/discover');
  };

  return (
    <div className="bg-[#FAF6F0]">
      {/* 3D Depth Luxury Hero */}
      <section className="relative min-h-[82vh] flex items-center justify-center overflow-hidden bg-[#0B1E19] text-[#FAF6F0]">
        <img
          src="/hero-3d.jpg"
          onError={(e) => {
            e.currentTarget.src =
              'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1800&q=80';
          }}
          alt="3D fine dining table reservation"
          className="absolute inset-0 w-full h-full object-cover opacity-35 scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0B1E19]/85 via-[#133129]/80 to-[#0B1E19]/95" />

        {/* Ambient 3D Orbs */}
        <div className="absolute -top-24 left-1/4 w-96 h-96 rounded-full bg-[#E8A587]/15 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 right-1/4 w-96 h-96 rounded-full bg-emerald-400/10 blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 text-center py-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-xs font-semibold text-[#E8A587] mb-6 shadow-inner">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Live Location Dining Discovery · Instant QR Passes</span>
          </div>

          <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl leading-tight tracking-tight">
            Every great evening starts <br className="hidden sm:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#F2B99E] to-[#E8A587] italic">
              with the right table.
            </span>
          </h1>

          <p className="text-sm sm:text-lg text-[#FAF6F0]/80 mt-4 max-w-2xl mx-auto leading-relaxed">
            Discover real restaurants in your city, reserve your table in seconds, and get live owner confirmation with an entry QR e-ticket.
          </p>

          {/* 3D Floating Elevated Glass Search Bar */}
          <div className="relative mt-10 max-w-4xl mx-auto group">
            {/* Soft 3D Back Glow under Search Pill */}
            <div className="absolute -inset-1 rounded-[2rem] lg:rounded-full bg-gradient-to-r from-[#E8A587]/35 via-emerald-400/20 to-[#C45C3E]/35 blur-xl opacity-70 group-hover:opacity-100 transition duration-500 pointer-events-none" />

            <form
              onSubmit={handleExplore}
              className="relative bg-white/95 backdrop-blur-xl text-[#1E1E1C] p-2.5 rounded-3xl lg:rounded-full shadow-[0_30px_65px_-12px_rgba(0,0,0,0.65),inset_0_1px_1px_rgba(255,255,255,1)] border border-white grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2 items-center transform transition-all duration-300 hover:-translate-y-1"
            >
              <div className="flex items-center gap-2 px-4 py-2 text-left">
                <MapPin className="w-4 h-4 text-[#C45C3E] shrink-0" />
                <div className="w-full">
                  <span className="block text-[10px] font-bold uppercase tracking-wider text-[#7A756E]">City</span>
                  <select
                    value={searchPrefs.location}
                    onChange={(e) => setSearchPrefs({ ...searchPrefs, location: e.target.value })}
                    className="w-full text-sm font-semibold bg-transparent focus:outline-none cursor-pointer"
                  >
                    {CITIES.map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="flex items-center gap-2 px-4 py-2 text-left border-t sm:border-t-0 sm:border-l border-[#E6DACB]">
                <Calendar className="w-4 h-4 text-[#C45C3E] shrink-0" />
                <div className="w-full">
                  <span className="block text-[10px] font-bold uppercase tracking-wider text-[#7A756E]">Date</span>
                  <input
                    type="date"
                    value={searchPrefs.date}
                    onChange={(e) => setSearchPrefs({ ...searchPrefs, date: e.target.value })}
                    className="w-full text-sm font-semibold bg-transparent focus:outline-none"
                  />
                </div>
              </div>

              <div className="flex items-center gap-2 px-4 py-2 text-left border-t lg:border-t-0 lg:border-l border-[#E6DACB]">
                <Clock className="w-4 h-4 text-[#C45C3E] shrink-0" />
                <div className="w-full">
                  <span className="block text-[10px] font-bold uppercase tracking-wider text-[#7A756E]">Time (9 AM – 12 AM)</span>
                  <select
                    value={searchPrefs.time}
                    onChange={(e) => setSearchPrefs({ ...searchPrefs, time: e.target.value })}
                    className="w-full text-sm font-semibold bg-transparent focus:outline-none cursor-pointer"
                  >
                    {timeOptions.map((t) => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="flex items-center gap-2 px-4 py-2 text-left border-t lg:border-t-0 sm:border-l border-[#E6DACB]">
                <Users className="w-4 h-4 text-[#C45C3E] shrink-0" />
                <div className="w-full">
                  <span className="block text-[10px] font-bold uppercase tracking-wider text-[#7A756E]">Guests</span>
                  <select
                    value={searchPrefs.guests}
                    onChange={(e) => setSearchPrefs({ ...searchPrefs, guests: Number(e.target.value) })}
                    className="w-full text-sm font-semibold bg-transparent focus:outline-none cursor-pointer"
                  >
                    {GUEST_OPTIONS.map((n) => (
                      <option key={n} value={n}>{n} {n === 1 ? 'Guest' : 'Guests'}</option>
                    ))}
                  </select>
                </div>
              </div>

              <button
                type="submit"
                className="w-full h-full py-3.5 px-6 rounded-2xl lg:rounded-full bg-gradient-to-b from-[#D96F50] to-[#B0492B] hover:from-[#E37A5A] hover:to-[#C05131] text-[#FAF6F0] text-sm font-semibold shadow-[0_12px_24px_-6px_rgba(196,92,62,0.55),inset_0_1px_0_rgba(255,255,255,0.28)] active:translate-y-0.5 transition flex items-center justify-center gap-2 cursor-pointer"
              >
                <Search className="w-4 h-4" />
                <span>Find Tables</span>
              </button>
            </form>
          </div>

          {/* Trust Highlights */}
          <div className="flex flex-wrap items-center justify-center gap-6 mt-8 text-xs text-[#FAF6F0]/80">
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-[#E8A587]" />
              Real Location-Based Restaurants
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-[#E8A587]" />
              Live Owner Approval &amp; Sync
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-[#E8A587]" />
              Instant QR E-Ticket via Email
            </span>
          </div>
        </div>
      </section>

      {/* 3D Interactive Feature Cards */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-widest text-[#C45C3E]">Seamless Experience</span>
          <h2 className="font-serif text-3xl sm:text-4xl text-[#1E1E1C] mt-1">
            From discovery to your table in 3 steps
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          <Feature3DCard
            icon={MapPin}
            title="1. Pick Your City"
            desc="Search any Indian city or neighbourhood to explore real restaurants with live distance and map links."
          />
          <Feature3DCard
            icon={BellRing}
            title="2. Live Owner Approval"
            desc="Your request reaches the restaurant dashboard in real time—no phone calls or waiting queues."
          />
          <Feature3DCard
            icon={QrCode}
            title="3. Walk In with QR Pass"
            desc="Get an instant email confirmation with your scannable Entry QR E-Ticket ready for the reception desk."
          />
        </div>
      </section>

      {/* Interactive 3D Tilting Owner CTA Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div
          className="relative"
          style={{ perspective: '1400px' }}
          onMouseMove={handleCtaMove}
          onMouseLeave={handleCtaLeave}
        >
          {/* 3D Back Depth Layer */}
          <div
            className="absolute inset-0 rounded-[2rem] bg-gradient-to-br from-[#C45C3E]/30 via-[#1A3C34]/20 to-transparent pointer-events-none transition-transform duration-300"
            style={{
              transform: ctaTilt.active
                ? `translate(12px, 12px) rotateX(${ctaTilt.rotateX * 0.4}deg) rotateY(${ctaTilt.rotateY * 0.4}deg)`
                : 'translate(8px, 8px)',
            }}
          />

          <div
            className="relative overflow-hidden bg-gradient-to-br from-[#0E231E] via-[#1A3C34] to-[#0B1E19] text-[#FAF6F0] rounded-[2rem] p-8 sm:p-12 border border-white/15 flex flex-col lg:flex-row items-center justify-between gap-8"
            style={{
              transform: `rotateX(${ctaTilt.rotateX}deg) rotateY(${ctaTilt.rotateY}deg) scale(${
                ctaTilt.active ? 1.015 : 1
              })`,
              transformStyle: 'preserve-3d',
              transition: ctaTilt.active
                ? 'transform 0.08s ease-out'
                : 'transform 0.55s cubic-bezier(0.23, 1, 0.32, 1)',
              boxShadow: ctaTilt.active
                ? `${-ctaTilt.rotateY * 3}px ${ctaTilt.rotateX * 3 + 30}px 65px -15px rgba(14,35,30,0.65), 0 0 30px rgba(232,165,135,0.22)`
                : '0 25px 60px -15px rgba(14,35,30,0.45)',
            }}
          >
            {/* Top Metallic Sheen Line */}
            <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-[#E8A587]/75 to-transparent pointer-events-none" />

            {/* Mouse-Tracking 3D Glossy Glare */}
            <div
              className="pointer-events-none absolute inset-0 transition-opacity duration-300"
              style={{
                opacity: ctaTilt.active ? 1 : 0,
                background: `radial-gradient(circle 420px at ${ctaTilt.glareX}% ${ctaTilt.glareY}%, rgba(232, 165, 135, 0.22), transparent 70%)`,
              }}
            />

            <div className="absolute -right-20 -top-20 w-72 h-72 rounded-full bg-[#E8A587]/15 blur-3xl pointer-events-none" />

            <div className="relative z-10 max-w-2xl" style={{ transform: 'translateZ(22px)' }}>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-[#E8A587] mb-2">
                <ShieldCheck className="w-4 h-4" />
                Built for Restaurant Owners
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl leading-snug">
                Manage live tables, approvals &amp; revenue from one control center.
              </h2>
              <p className="text-sm text-[#FAF6F0]/80 mt-2 leading-relaxed">
                Zero manual registers. Track live cover-charge revenue, update free table counts in one tap, and notify guests automatically via email.
              </p>
            </div>

            <Link
              to="/discover"
              style={{ transform: 'translateZ(36px)' }}
              className="relative z-10 shrink-0 inline-flex items-center gap-2 px-7 py-4 rounded-full bg-gradient-to-b from-[#F2B99E] to-[#D98866] hover:from-[#F6C5AE] hover:to-[#E29372] text-[#0E231E] text-sm font-bold shadow-[0_14px_28px_-6px_rgba(232,165,135,0.5),inset_0_1px_0_rgba(255,255,255,0.6)] transition"
            >
              <span>Explore Live Restaurants</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}