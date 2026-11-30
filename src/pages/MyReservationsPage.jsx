import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  Calendar,
  Clock,
  Users,
  MapPin,
  QrCode,
  XCircle,
  ExternalLink,
  Utensils,
  Maximize2,
  X,
  CheckCircle2,
  AlertCircle,
  Sparkles,
} from 'lucide-react';
import AlternativeSlotsModal from '../components/AlternativeSlotsModal';

const TABS = ['All', 'Upcoming', 'Pending', 'Unavailable', 'Cancelled'];

function buildQrUrl(res, size = 280) {
  const payload = [
    'BOOKING SUCCESSFUL',
    `ID: ${res.id}`,
    `Restaurant: ${res.restaurantName}`,
    `Guest: ${res.fullName}`,
    `Date: ${res.date} | ${res.time}`,
    `Guests: ${res.guests} | Rs.${res.totalAmount}`,
  ].join('\n');

  return `https://api.qrserver.com/v1/create-qr-code/?size=${size}x${size}&ecc=L&margin=10&color=000000&bgcolor=FFFFFF&data=${encodeURIComponent(
    payload
  )}`;
}

function Ticket3DCard({ res, onZoom, onCancel, onFindAlternatives }) {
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
    const rotateX = ((y - rect.height / 2) / (rect.height / 2)) * -5;
    const rotateY = ((x - rect.width / 2) / (rect.width / 2)) * 5;
    setTilt({
      rotateX,
      rotateY,
      glareX: (x / rect.width) * 100,
      glareY: (y / rect.height) * 100,
      active: true,
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0, glareX: 50, glareY: 50, active: false });
  };

  const isConfirmed = res.status === 'Upcoming';
  const isPending = res.status === 'Pending';
  const isUnavailable = res.status === 'Unavailable';
  const isCancelled = res.status === 'Cancelled';

  return (
    <div
      className="relative"
      style={{ perspective: '1300px' }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {/* 3D Back Depth Layer */}
      <div
        className="absolute inset-0 rounded-[2rem] bg-gradient-to-br from-[#C45C3E]/25 via-[#1A3C34]/20 to-transparent pointer-events-none transition-transform duration-300"
        style={{
          transform: tilt.active
            ? `translate(12px, 12px) rotateX(${tilt.rotateX * 0.4}deg) rotateY(${tilt.rotateY * 0.4}deg)`
            : 'translate(8px, 8px)',
        }}
      />

      {/* Main 3D Tilting Ticket */}
      <div
        className="relative bg-gradient-to-br from-[#16332C] via-[#1A3C34] to-[#0D201B] text-[#FAF6F0] rounded-[2rem] border border-white/15 overflow-hidden flex flex-col md:flex-row"
        style={{
          transform: `rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg) scale(${
            tilt.active ? 1.015 : 1
          })`,
          transformStyle: 'preserve-3d',
          transition: tilt.active
            ? 'transform 0.08s ease-out'
            : 'transform 0.55s cubic-bezier(0.23, 1, 0.32, 1)',
          boxShadow: tilt.active
            ? `${-tilt.rotateY * 3}px ${tilt.rotateX * 3 + 28}px 60px -14px rgba(14,35,30,0.6), 0 0 28px rgba(232,165,135,0.22)`
            : '0 22px 50px -15px rgba(14,35,30,0.42)',
        }}
      >
        {/* Top Metallic Sheen Line */}
        <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-[#E8A587]/75 to-transparent pointer-events-none" />

        {/* Dynamic Mouse-Tracking 3D Glossy Glare */}
        <div
          className="pointer-events-none absolute inset-0 z-20 transition-opacity duration-300"
          style={{
            opacity: tilt.active ? 1 : 0,
            background: `radial-gradient(circle 360px at ${tilt.glareX}% ${tilt.glareY}%, rgba(232, 165, 135, 0.2), transparent 70%)`,
          }}
        />

        {/* Left Section: Booking Details */}
        <div
          className="relative z-10 flex-1 p-6 sm:p-7 flex flex-col justify-between gap-5"
          style={{ transformStyle: 'preserve-3d' }}
        >
          <div style={{ transform: 'translateZ(20px)' }}>
            <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#E8A587]">
                Entry E-Ticket · {res.id}
              </span>
              <span
                className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold border ${
                  isConfirmed
                    ? 'bg-emerald-400/20 border-emerald-300/40 text-emerald-200'
                    : isPending
                    ? 'bg-amber-400/20 border-amber-300/40 text-amber-200'
                    : isUnavailable
                    ? 'bg-red-400/20 border-red-300/40 text-red-200'
                    : 'bg-white/10 border-white/20 text-white/70'
                }`}
              >
                {isConfirmed ? (
                  <CheckCircle2 className="w-3.5 h-3.5" />
                ) : (
                  <AlertCircle className="w-3.5 h-3.5" />
                )}
                {isConfirmed ? 'Booking Successful' : res.status}
              </span>
            </div>

            <h2 className="font-serif text-2xl sm:text-3xl text-white leading-tight">
              {res.restaurantName}
            </h2>
            <p className="text-xs text-[#FAF6F0]/75 flex items-center gap-1.5 mt-1">
              <MapPin className="w-3.5 h-3.5 text-[#E8A587] shrink-0" />
              <span>{res.location}</span>
            </p>
          </div>

          {/* Ticket Metadata Grid */}
          <div
            className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-white/[0.07] border border-white/10 rounded-2xl p-4 text-xs shadow-inner"
            style={{ transform: 'translateZ(14px)' }}
          >
            <div>
              <span className="text-[10px] uppercase tracking-wider text-[#FAF6F0]/60 block">
                Date
              </span>
              <span className="font-semibold text-white flex items-center gap-1 mt-0.5">
                <Calendar className="w-3.5 h-3.5 text-[#E8A587]" />
                {res.date}
              </span>
            </div>
            <div>
              <span className="text-[10px] uppercase tracking-wider text-[#FAF6F0]/60 block">
                Time
              </span>
              <span className="font-semibold text-white flex items-center gap-1 mt-0.5">
                <Clock className="w-3.5 h-3.5 text-[#E8A587]" />
                {res.time}
              </span>
            </div>
            <div>
              <span className="text-[10px] uppercase tracking-wider text-[#FAF6F0]/60 block">
                Guests
              </span>
              <span className="font-semibold text-white flex items-center gap-1 mt-0.5">
                <Users className="w-3.5 h-3.5 text-[#E8A587]" />
                {res.guests} {res.guests === 1 ? 'Guest' : 'Guests'}
              </span>
            </div>
            <div>
              <span className="text-[10px] uppercase tracking-wider text-[#FAF6F0]/60 block">
                Cover Charge
              </span>
              <span className="font-bold text-[#E8A587] block mt-0.5">
                ₹{res.totalAmount}
              </span>
            </div>
          </div>

          {/* Owner Message + Action Buttons */}
          <div
            className="flex flex-wrap items-center justify-between gap-3 pt-1"
            style={{ transform: 'translateZ(18px)' }}
          >
            <p className="text-xs text-[#FAF6F0]/75 max-w-md">
              {res.ownerMessage || `Booked under ${res.fullName}`}
            </p>

            <div className="flex flex-wrap items-center gap-2">
              <Link
                to={`/confirmation/${res.id}`}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-xs font-semibold text-white transition"
              >
                <ExternalLink className="w-3.5 h-3.5 text-[#E8A587]" />
                3D Pass
              </Link>

              {isUnavailable && (
                <button
                  type="button"
                  onClick={() => onFindAlternatives(res)}
                  className="px-4 py-2 rounded-full bg-[#E8A587] hover:bg-[#DFA080] text-[#0E231E] text-xs font-bold transition cursor-pointer"
                >
                  Find Free Tables
                </button>
              )}

              {(isPending || isConfirmed) && (
                <button
                  type="button"
                  onClick={() => onCancel && onCancel(res.id)}
                  className="inline-flex items-center gap-1 px-4 py-2 rounded-full bg-red-500/20 hover:bg-red-500/30 border border-red-400/30 text-red-200 text-xs font-semibold transition cursor-pointer"
                >
                  <XCircle className="w-3.5 h-3.5" />
                  Cancel
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Perforated Ticket Divider */}
        <div className="relative flex md:flex-col items-center justify-center">
          <div className="w-full h-px md:w-px md:h-full border-t md:border-t-0 md:border-l border-dashed border-white/25" />
          <div className="hidden md:block absolute -top-3.5 w-7 h-7 rounded-full bg-[#FAF6F0]" />
          <div className="hidden md:block absolute -bottom-3.5 w-7 h-7 rounded-full bg-[#FAF6F0]" />
        </div>

        {/* Right Section: 3D Pop-Out Scannable QR Stub */}
        <div
          className="relative z-10 md:w-64 p-6 flex flex-col items-center justify-center bg-black/15 text-center shrink-0"
          style={{ transformStyle: 'preserve-3d' }}
        >
          {isCancelled ? (
            <div className="py-6 text-white/50 text-xs font-medium">
              <QrCode className="w-12 h-12 mx-auto mb-2 opacity-40" />
              Ticket Cancelled
            </div>
          ) : (
            <>
              <button
                type="button"
                onClick={() => onZoom(res)}
                style={{ transform: 'translateZ(36px)' }}
                className="group relative bg-white p-2.5 rounded-2xl shadow-[0_18px_36px_rgba(0,0,0,0.45)] hover:scale-105 transition cursor-pointer"
                title="Tap to enlarge QR code"
              >
                <img
                  src={buildQrUrl(res, 260)}
                  alt={`QR Pass for ${res.id}`}
                  className="w-36 h-36 rounded-lg"
                />
                <span className="absolute top-2 right-2 p-1 rounded-full bg-[#122B25]/80 text-white opacity-0 group-hover:opacity-100 transition">
                  <Maximize2 className="w-3 h-3" />
                </span>
              </button>
              <span
                className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#E8A587] mt-3"
                style={{ transform: 'translateZ(20px)' }}
              >
                Scan at Reception
              </span>
              <span className="text-[11px] text-[#FAF6F0]/65 mt-0.5">
                Tap QR to enlarge
              </span>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default function MyReservationsPage({
  reservations = [],
  onCancelReservation,
  tableSlots = {},
  onRebookAlternative,
}) {
  const [activeTab, setActiveTab] = useState('All');
  const [zoomedTicket, setZoomedTicket] = useState(null);
  const [altModalTarget, setAltModalTarget] = useState(null);

  const filtered = useMemo(() => {
    if (activeTab === 'All') return reservations;
    return reservations.filter((r) => r.status === activeTab);
  }, [reservations, activeTab]);

  return (
    <div className="min-h-screen bg-[#FAF6F0] py-8 sm:py-10">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#C45C3E]">
              <Sparkles className="w-3.5 h-3.5" />
              Your Digital Passes
            </span>
            <h1 className="font-serif text-3xl sm:text-4xl text-[#122B25] mt-1">
              My Reservations
            </h1>
            <p className="text-xs sm:text-sm text-[#5A5751] mt-1">
              Tap any QR code to enlarge and scan with your phone camera.
            </p>
          </div>

          <Link
            to="/discover"
            className="self-start sm:self-auto px-5 py-2.5 rounded-full bg-gradient-to-b from-[#1F493F] to-[#122B25] hover:from-[#26574B] hover:to-[#16342D] text-[#FAF6F0] text-xs font-semibold shadow-md transition"
          >
            + Book Another Table
          </Link>
        </div>

        {/* Status Filter Tabs */}
        <div className="flex flex-wrap gap-2">
          {TABS.map((tab) => {
            const count =
              tab === 'All'
                ? reservations.length
                : reservations.filter((r) => r.status === tab).length;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2 rounded-full text-xs font-semibold transition cursor-pointer flex items-center gap-1.5 ${
                  activeTab === tab
                    ? 'bg-gradient-to-b from-[#1F493F] to-[#122B25] text-[#FAF6F0] shadow-md'
                    : 'bg-white border border-[#E2D6C6] text-[#5A5751] hover:bg-[#EFE7DC]'
                }`}
              >
                <span>{tab}</span>
                <span
                  className={`px-1.5 py-0.5 rounded-full text-[10px] ${
                    activeTab === tab
                      ? 'bg-white/20 text-white'
                      : 'bg-[#EFE7DC] text-[#1E1E1C]'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Empty State */}
        {filtered.length === 0 ? (
          <div className="bg-white border border-[#E6DACB] rounded-3xl p-12 text-center shadow-sm">
            <Utensils className="w-10 h-10 text-[#C45C3E] mx-auto mb-3" />
            <h3 className="font-serif text-2xl text-[#1E1E1C]">No tickets found</h3>
            <p className="text-sm text-[#5A5751] mt-1 mb-6">
              You don&apos;t have any reservations in this category yet.
            </p>
            <Link
              to="/discover"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#1A3C34] text-[#FAF6F0] text-xs font-semibold"
            >
              Explore Restaurants
            </Link>
          </div>
        ) : (
          <div className="space-y-7">
            {filtered.map((res) => (
              <Ticket3DCard
                key={res.id}
                res={res}
                onZoom={(ticket) => setZoomedTicket(ticket)}
                onCancel={onCancelReservation}
                onFindAlternatives={(ticket) => setAltModalTarget(ticket)}
              />
            ))}
          </div>
        )}
      </div>

      {/* Fullscreen Enlarged QR Modal */}
      {zoomedTicket && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
          onClick={() => setZoomedTicket(null)}
        >
          <div
            className="bg-[#FAF6F0] text-[#1E1E1C] rounded-3xl max-w-sm w-full p-6 sm:p-8 text-center shadow-2xl relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setZoomedTicket(null)}
              aria-label="Close QR"
              className="absolute top-4 right-4 p-2 rounded-full hover:bg-[#EFE7DC] cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#C45C3E]">
              Entry E-Ticket Pass
            </span>
            <h3 className="font-serif text-2xl text-[#122B25] mt-1">
              {zoomedTicket.restaurantName}
            </h3>
            <p className="text-xs text-[#5A5751] mt-0.5">
              {zoomedTicket.date} · {zoomedTicket.time} · {zoomedTicket.guests} Guests
            </p>

            <div className="my-5 inline-block bg-white p-3 rounded-2xl border border-[#E6DACB] shadow-md">
              <img
                src={buildQrUrl(zoomedTicket, 320)}
                alt={`Large QR for ${zoomedTicket.id}`}
                className="w-60 h-60 rounded-xl"
              />
            </div>

            <p className="font-mono text-sm font-bold text-[#1A3C34]">{zoomedTicket.id}</p>
            <p className="text-xs text-[#5A5751] mt-1">
              Guest: {zoomedTicket.fullName}
            </p>
          </div>
        </div>
      )}

      {/* Alternative Slots Modal */}
      <AlternativeSlotsModal
        isOpen={Boolean(altModalTarget)}
        originalReservation={altModalTarget}
        tableSlots={tableSlots}
        onClose={() => setAltModalTarget(null)}
        onBookAlternative={(newRestaurant) => {
          if (onRebookAlternative && altModalTarget) {
            onRebookAlternative(altModalTarget, newRestaurant);
          }
          setAltModalTarget(null);
        }}
      />
    </div>
  );
}