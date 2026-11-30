import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  Calendar,
  MapPin,
  ArrowRight,
  Printer,
  User,
  Sparkles,
  CheckCircle2,
  Clock,
} from 'lucide-react';

export default function ReservationConfirmationPage({ reservations = [] }) {
  const { reservationId } = useParams();
  const reservation = reservations.find((r) => r.id === reservationId);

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
    const rotateX = ((y - rect.height / 2) / (rect.height / 2)) * -9;
    const rotateY = ((x - rect.width / 2) / (rect.width / 2)) * 9;
    const glareX = (x / rect.width) * 100;
    const glareY = (y / rect.height) * 100;
    setTilt({ rotateX, rotateY, glareX, glareY, active: true });
  };

  const handleMouseLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0, glareX: 50, glareY: 50, active: false });
  };

  if (!reservation) {
    return (
      <div className="max-w-xl mx-auto px-4 py-20 text-center">
        <h2 className="font-serif text-3xl text-[#1E1E1C] mb-3">Reservation Not Found</h2>
        <p className="text-sm text-[#5A5751] mb-6">
          We couldn&apos;t find booking ID {reservationId}. Check your reservations list.
        </p>
        <Link
          to="/reservations"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#1A3C34] text-[#FAF6F0] text-sm font-semibold"
        >
          View My Reservations
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    );
  }

  // Crisp, high-contrast payload so phone cameras & Google Lens decode it instantly
  const qrPayload = [
    'BOOKING SUCCESSFUL',
    `ID: ${reservation.id}`,
    `Restaurant: ${reservation.restaurantName}`,
    `Guest: ${reservation.fullName}`,
    `Date: ${reservation.date} | ${reservation.time}`,
    `Guests: ${reservation.guests} | Rs.${reservation.totalAmount}`,
  ].join('\n');

  const qrImageUrl = `https://api.qrserver.com/v1/create-qr-code/?size=300x300&ecc=L&margin=10&color=000000&bgcolor=FFFFFF&data=${encodeURIComponent(
    qrPayload
  )}`;

  const isConfirmed = reservation.status === 'Upcoming';

  return (
    <div className="min-h-[85vh] bg-gradient-to-br from-[#0B1E19] via-[#122D26] to-[#081511] py-12 sm:py-16 px-4 sm:px-6 flex flex-col items-center justify-center relative overflow-hidden">
      {/* Ambient 3D Glows */}
      <div className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-[#E8A587]/15 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -right-24 w-96 h-96 rounded-full bg-emerald-400/15 blur-3xl pointer-events-none" />

      <div className="relative z-10 w-full max-w-2xl space-y-8">
        {/* Top Heading */}
        <div className="text-center space-y-2">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-xs font-semibold text-[#E8A587]">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Scan QR with your phone camera to view booking details</span>
          </div>
          <h1 className="font-serif text-3xl sm:text-4xl text-white">
            Your Digital Entry Pass
          </h1>
        </div>

        {/* 3D Interactive Glassmorphic E-Ticket Card */}
        <div
          className="relative mx-auto w-full"
          style={{ perspective: '1200px' }}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
        >
          {/* 3D Back Depth Layer */}
          <div
            className="absolute inset-0 rounded-[2rem] bg-gradient-to-br from-[#E8A587]/25 via-[#1A3C34]/30 to-transparent border border-white/10 pointer-events-none transition-transform duration-300"
            style={{
              transform: tilt.active
                ? `translate(14px, 14px) rotateX(${tilt.rotateX * 0.4}deg) rotateY(${tilt.rotateY * 0.4}deg)`
                : 'translate(10px, 10px)',
            }}
          />

          {/* Main 3D Card */}
          <div
            className="relative rounded-[2rem] bg-gradient-to-br from-[#233E37]/95 via-[#1B332D]/95 to-[#132621]/95 backdrop-blur-2xl border border-white/20 overflow-hidden"
            style={{
              transform: `rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg) scale(${
                tilt.active ? 1.02 : 1
              })`,
              transformStyle: 'preserve-3d',
              transition: tilt.active
                ? 'transform 0.08s ease-out'
                : 'transform 0.55s cubic-bezier(0.23, 1, 0.32, 1)',
              boxShadow: tilt.active
                ? `${-tilt.rotateY * 2.5}px ${tilt.rotateX * 2.5 + 32}px 70px -12px rgba(0,0,0,0.8), inset 0 1px 1px rgba(255,255,255,0.25)`
                : '0 30px 65px -15px rgba(0,0,0,0.75), inset 0 1px 1px rgba(255,255,255,0.2)',
            }}
          >
            {/* Dynamic Mouse-Tracking Glossy Glare */}
            <div
              className="pointer-events-none absolute inset-0 transition-opacity duration-300"
              style={{
                opacity: tilt.active ? 1 : 0,
                background: `radial-gradient(circle 340px at ${tilt.glareX}% ${tilt.glareY}%, rgba(232, 165, 135, 0.22), transparent 70%)`,
              }}
            />

            {/* Top Metallic Accent */}
            <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-[#E8A587]/80 to-transparent" />

            <div className="relative p-6 sm:p-8" style={{ transformStyle: 'preserve-3d' }}>
              {/* Card Header */}
              <div
                className="flex flex-wrap items-start justify-between gap-4 border-b border-white/15 pb-5"
                style={{ transform: 'translateZ(24px)' }}
              >
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#E8A587] block">
                    Instant Entry E-Ticket
                  </span>
                  <h2 className="font-serif text-2xl sm:text-4xl text-white mt-1 leading-tight">
                    {reservation.restaurantName}
                  </h2>
                </div>

                <span
                  className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold border shadow-sm ${
                    isConfirmed
                      ? 'bg-emerald-400/20 border-emerald-300/40 text-emerald-200'
                      : 'bg-amber-400/20 border-amber-300/40 text-amber-200'
                  }`}
                >
                  <span
                    className={`w-2 h-2 rounded-full animate-pulse ${
                      isConfirmed ? 'bg-emerald-300' : 'bg-amber-300'
                    }`}
                  />
                  {isConfirmed ? 'Booking Successful' : reservation.status}
                </span>
              </div>

              {/* Card Body: Guest Details Left + High-Contrast Scannable QR Right */}
              <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
                <div
                  className="space-y-3 text-sm text-[#FAF6F0]/90 flex-1"
                  style={{ transform: 'translateZ(18px)' }}
                >
                  <div className="flex items-center gap-2.5">
                    <MapPin className="w-4 h-4 text-[#E8A587] shrink-0" />
                    <span>{reservation.location}</span>
                  </div>

                  <div className="flex items-center gap-2.5">
                    <Calendar className="w-4 h-4 text-[#E8A587] shrink-0" />
                    <span>
                      {reservation.date} · {reservation.time} · {reservation.guests}{' '}
                      {reservation.guests === 1 ? 'Guest' : 'Guests'}
                    </span>
                  </div>

                  <div className="flex items-center gap-2.5">
                    <User className="w-4 h-4 text-[#E8A587] shrink-0" />
                    <span>
                      {reservation.fullName} ·{' '}
                      <span className="font-mono text-[#E8A587] font-semibold">
                        {reservation.id}
                      </span>
                    </span>
                  </div>

                  <div className="flex items-center gap-2.5 pt-1 text-[#E8A587] font-semibold text-xs">
                    {isConfirmed ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-300 shrink-0" />
                    ) : (
                      <Clock className="w-4 h-4 text-amber-300 shrink-0" />
                    )}
                    <span>
                      Cover Charge: ₹{reservation.totalAmount} · Show QR at reception
                    </span>
                  </div>
                </div>

                {/* High-Contrast Black on White Scannable QR Pass Box */}
                <div
                  className="self-center sm:self-auto bg-white rounded-2xl p-3 shadow-[0_18px_36px_rgba(0,0,0,0.5)] border border-white flex flex-col items-center shrink-0"
                  style={{ transform: 'translateZ(46px)' }}
                >
                  <img
                    src={qrImageUrl}
                    alt={`Scannable QR Pass for ${reservation.id}`}
                    className="w-36 h-36 sm:w-40 sm:h-40 rounded-lg"
                  />
                  <span className="text-[10px] font-extrabold tracking-[0.2em] uppercase text-[#122B25] mt-2">
                    QR PASS
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-[#FAF6F0] text-xs font-semibold backdrop-blur-md transition cursor-pointer"
          >
            <Printer className="w-4 h-4 text-[#E8A587]" />
            Print / Save Pass
          </button>

          <Link
            to="/discover"
            className="px-5 py-3 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-[#FAF6F0] text-xs font-semibold backdrop-blur-md transition"
          >
            Explore More
          </Link>

          <Link
            to="/reservations"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-[#E8A587] to-[#D98866] hover:from-[#F0B498] hover:to-[#E09270] text-[#0E231E] text-xs font-bold shadow-lg transition"
          >
            My Reservations
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}