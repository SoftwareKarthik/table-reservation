import React from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import {
  CheckCircle2,
  Calendar,
  Clock,
  Users,
  MapPin,
  QrCode,
  User,
  Mail,
  Phone,
  IndianRupee,
  ArrowLeft,
} from 'lucide-react';

export default function PassScanPage() {
  const [params] = useSearchParams();

  const resId = params.get('id') || 'N/A';
  const restaurant = params.get('rest') || 'Restaurant';
  const location = params.get('loc') || '';
  const guest = params.get('guest') || 'Guest';
  const email = params.get('email') || '';
  const phone = params.get('phone') || '';
  const date = params.get('date') || '';
  const time = params.get('time') || '';
  const guests = params.get('guests') || '';
  const amount = params.get('amount') || '';
  const status = params.get('status') || 'Pending';

  return (
    <div className="min-h-screen bg-[#0E231E] text-[#FAF6F0] flex items-center justify-center p-4 sm:p-6">
      <div className="w-full max-w-md rounded-[2rem] bg-gradient-to-br from-white/[0.14] via-white/[0.08] to-white/[0.04] backdrop-blur-2xl border border-white/20 shadow-2xl overflow-hidden">
        <div className="h-2 w-full bg-gradient-to-r from-[#1A3C34] via-[#C45C3E] to-[#E8A587]" />

        <div className="p-6 sm:p-8 space-y-6">
          <div className="flex items-start justify-between gap-3 border-b border-white/15 pb-4">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#E8A587] flex items-center gap-1.5">
                <QrCode className="w-3.5 h-3.5" />
                Verified Entry E-Ticket
              </span>
              <h1 className="font-serif text-3xl text-white mt-1">{restaurant}</h1>
              {location && (
                <p className="text-xs text-[#FAF6F0]/75 flex items-center gap-1 mt-1">
                  <MapPin className="w-3.5 h-3.5 text-[#E8A587] shrink-0" />
                  <span>{location}</span>
                </p>
              )}
            </div>

            <span
              className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold shrink-0 ${
                status === 'Upcoming'
                  ? 'bg-emerald-400/20 border border-emerald-300/35 text-emerald-200'
                  : 'bg-amber-400/20 border border-amber-300/35 text-amber-200'
              }`}
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
              {status}
            </span>
          </div>

          <div className="bg-black/25 border border-white/10 rounded-2xl p-4 space-y-3 text-xs">
            <div className="flex justify-between items-center border-b border-white/10 pb-2.5">
              <span className="text-[#FAF6F0]/65">Booking ID</span>
              <span className="font-mono text-sm font-bold text-[#E8A587]">{resId}</span>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-1">
              <div>
                <span className="text-[#FAF6F0]/60 flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5 text-[#E8A587]" />
                  Date
                </span>
                <p className="font-semibold text-white mt-0.5">{date || '—'}</p>
              </div>
              <div>
                <span className="text-[#FAF6F0]/60 flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-[#E8A587]" />
                  Time
                </span>
                <p className="font-semibold text-white mt-0.5">{time || '—'}</p>
              </div>
              <div>
                <span className="text-[#FAF6F0]/60 flex items-center gap-1">
                  <Users className="w-3.5 h-3.5 text-[#E8A587]" />
                  Guests
                </span>
                <p className="font-semibold text-white mt-0.5">
                  {guests ? `${guests} Guests` : '—'}
                </p>
              </div>
              <div>
                <span className="text-[#FAF6F0]/60 flex items-center gap-1">
                  <IndianRupee className="w-3.5 h-3.5 text-[#E8A587]" />
                  Cover Total
                </span>
                <p className="font-semibold text-[#E8A587] mt-0.5">
                  {amount ? `₹${amount}` : '—'}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white/[0.06] border border-white/10 rounded-2xl p-4 space-y-2 text-xs text-[#FAF6F0]/85">
            <p className="flex items-center gap-2">
              <User className="w-3.5 h-3.5 text-[#E8A587] shrink-0" />
              <strong className="text-white">Guest:</strong> {guest}
            </p>
            {email && (
              <p className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-[#E8A587] shrink-0" />
                <strong className="text-white">Email:</strong> {email}
              </p>
            )}
            {phone && (
              <p className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-[#E8A587] shrink-0" />
                <strong className="text-white">Phone:</strong> {phone}
              </p>
            )}
          </div>

          <Link
            to="/reservations"
            className="w-full py-3 rounded-2xl bg-[#E8A587] hover:bg-[#DFA080] text-[#0E231E] text-xs font-bold flex items-center justify-center gap-1.5 transition"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to My Reservations</span>
          </Link>
        </div>
      </div>
    </div>
  );
}