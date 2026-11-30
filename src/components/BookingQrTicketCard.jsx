import React, { useState } from 'react';
import { MapPin, Calendar, QrCode, Users, IndianRupee } from 'lucide-react';

export function buildPassScanUrl(reservation) {
  const origin =
    typeof window !== 'undefined' && window.location?.origin
      ? window.location.origin
      : 'https://tablereservation.app';

  const query = new URLSearchParams({
    id: reservation.id || '',
    rest: reservation.restaurantName || '',
    loc: reservation.location || '',
    guest: reservation.fullName || '',
    email: reservation.email || '',
    phone: reservation.phone || '',
    date: reservation.date || '',
    time: reservation.time || '',
    guests: String(reservation.guests ?? ''),
    amount: String(reservation.totalAmount ?? ''),
    status: reservation.status || 'Pending',
  });

  return `${origin}/pass?${query.toString()}`;
}

export default function BookingQrTicketCard({ reservation }) {
  const [tilt, setTilt] = useState({
    rotateX: 0,
    rotateY: 0,
    glareX: 50,
    glareY: 50,
    active: false,
  });

  if (!reservation) return null;

  const scanUrl = buildPassScanUrl(reservation);
  const qrImageUrl = `https://api.qrserver.com/v1/create-qr-code/?size=180x180&color=122B25&bgcolor=FAF6F0&data=${encodeURIComponent(
    scanUrl
  )}`;

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const rotateX = ((y - rect.height / 2) / (rect.height / 2)) * -8;
    const rotateY = ((x - rect.width / 2) / (rect.width / 2)) * 8;
    const glareX = (x / rect.width) * 100;
    const glareY = (y / rect.height) * 100;
    setTilt({ rotateX, rotateY, glareX, glareY, active: true });
  };

  const handleMouseLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0, glareX: 50, glareY: 50, active: false });
  };

  const isConfirmed = reservation.status === 'Upcoming';

  return (
    <div
      className="relative w-full"
      style={{ perspective: '1100px' }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {/* 3D Back Depth Layer */}
      <div
        className="absolute inset-0 rounded-3xl bg-gradient-to-br from-[#1A3C34]/35 via-[#C45C3E]/20 to-transparent border border-white/10 pointer-events-none transition-transform duration-300"
        style={{
          transform: tilt.active
            ? `translate(12px, 12px) rotateX(${tilt.rotateX * 0.5}deg) rotateY(${tilt.rotateY * 0.5}deg)`
            : 'translate(8px, 8px)',
        }}
      />

      {/* Main 3D Dark Glass Card */}
      <div
        className="relative rounded-3xl bg-gradient-to-br from-[#18352E] via-[#122923] to-[#0B1B17] text-[#FAF6F0] border border-white/15 overflow-hidden"
        style={{
          transform: `rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg) scale(${
            tilt.active ? 1.015 : 1
          })`,
          transformStyle: 'preserve-3d',
          transition: tilt.active
            ? 'transform 0.08s ease-out'
            : 'transform 0.5s cubic-bezier(0.23, 1, 0.32, 1)',
          boxShadow: '0 25px 55px -12px rgba(0, 0, 0, 0.55), inset 0 1px 0 rgba(255, 255, 255, 0.14)',
        }}
      >
        {/* Mouse Glare */}
        <div
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            opacity: tilt.active ? 1 : 0,
            background: `radial-gradient(circle 260px at ${tilt.glareX}% ${tilt.glareY}%, rgba(232, 165, 135, 0.2), transparent 70%)`,
          }}
        />

        <div className="relative p-5 sm:p-6" style={{ transformStyle: 'preserve-3d' }}>
          {/* Top Row: Label + Status Pill */}
          <div
            className="flex items-start justify-between gap-3"
            style={{ transform: 'translateZ(20px)' }}
          >
            <div>
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#E8A587]">
                Instant Entry E-Ticket · {reservation.id}
              </span>
              <h3 className="font-serif text-2xl sm:text-[26px] text-white leading-snug mt-0.5">
                {reservation.restaurantName}
              </h3>
            </div>

            <span
              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold shrink-0 ${
                isConfirmed
                  ? 'bg-emerald-500/20 border border-emerald-400/35 text-emerald-200'
                  : 'bg-amber-500/20 border border-amber-400/35 text-amber-200'
              }`}
            >
              <span
                className={`w-1.5 h-1.5 rounded-full ${
                  isConfirmed ? 'bg-emerald-300 animate-pulse' : 'bg-amber-300'
                }`}
              />
              {isConfirmed ? 'Confirmed' : reservation.status}
            </span>
          </div>

          <div className="border-t border-white/12 my-4" />

          {/* Details Left + Scannable QR Pass Right */}
          <div className="flex items-center justify-between gap-4">
            <div
              className="space-y-2 text-xs sm:text-sm text-[#FAF6F0]/85 min-w-0"
              style={{ transform: 'translateZ(15px)' }}
            >
              <p className="flex items-center gap-2 truncate">
                <MapPin className="w-4 h-4 text-[#E8A587] shrink-0" />
                <span className="truncate">{reservation.location}</span>
              </p>
              <p className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-[#E8A587] shrink-0" />
                <span>
                  {reservation.date} · {reservation.time}
                </span>
              </p>
              <p className="flex items-center gap-3 text-[#E8A587] font-semibold text-xs sm:text-sm">
                <span className="inline-flex items-center gap-1">
                  <Users className="w-3.5 h-3.5" />
                  {reservation.guests} {reservation.guests === 1 ? 'Guest' : 'Guests'}
                </span>
                <span className="inline-flex items-center gap-0.5">
                  <IndianRupee className="w-3.5 h-3.5" />
                  {reservation.totalAmount} · {reservation.fullName}
                </span>
              </p>
            </div>

            {/* 3D Pop-Out Scannable QR Pass */}
            <div
              className="w-24 h-24 rounded-2xl bg-[#FAF6F0] text-[#122B25] p-1.5 flex flex-col items-center justify-center shadow-[0_14px_28px_rgba(0,0,0,0.45)] shrink-0"
              style={{ transform: 'translateZ(38px)' }}
            >
              <img
                src={qrImageUrl}
                alt={`QR Pass for ${reservation.id}`}
                className="w-16 h-16 rounded-lg object-contain"
              />
              <span className="text-[8px] font-extrabold tracking-widest uppercase mt-0.5 text-[#1A3C34] flex items-center gap-0.5">
                <QrCode className="w-2.5 h-2.5" />
                QR Pass
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}