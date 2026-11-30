import React from 'react';
import { MapPin, Calendar, Clock, Users, Navigation, Wallet } from 'lucide-react';
import { formatDisplayDate, formatINR } from '../utils/validators';

export default function ReservationCard({ reservation, onViewDetails, onRequestCancel }) {
  const statusStyles = {
    Upcoming: 'bg-[#1A3C34] text-[#FAF6F0]',
    Past: 'bg-[#EFE7DC] text-[#5A5751]',
    Cancelled: 'bg-[#C45C3E]/15 text-[#C45C3E]',
  };
  return (
    <article className="bg-[#FAF6F0] border border-[#E6DACB] rounded-3xl p-4 sm:p-5 flex flex-col md:flex-row gap-5 items-stretch md:items-center shadow-sm hover:shadow-md transition-shadow">
      <img src={reservation.restaurantImage} alt={reservation.restaurantName} className="w-full md:w-44 h-40 md:h-32 rounded-2xl object-cover shrink-0" />
      <div className="flex-1 min-w-0">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
          <span className={`px-3 py-1 rounded-full text-xs font-semibold ${statusStyles[reservation.status] || statusStyles.Upcoming}`}>{reservation.status}</span>
          <span className="text-xs font-mono font-semibold text-[#7A746B]">ID: {reservation.id}</span>
        </div>
        <h3 className="font-serif text-xl font-semibold text-[#1E1E1C] mb-1">{reservation.restaurantName}</h3>
        <p className="text-xs text-[#5A5751] flex items-center gap-1 mb-3"><MapPin className="w-3.5 h-3.5 text-[#C45C3E]" />{reservation.location}</p>
        <div className="flex flex-wrap gap-x-5 gap-y-2 text-xs font-medium text-[#1E1E1C]">
          <span className="flex items-center gap-1.5"><Calendar className="w-3.5 h-3.5 text-[#C45C3E]" />{formatDisplayDate(reservation.date)}</span>
          <span className="flex items-center gap-1.5"><Clock className="w-3.5 h-3.5 text-[#C45C3E]" />{reservation.time}</span>
          <span className="flex items-center gap-1.5"><Users className="w-3.5 h-3.5 text-[#C45C3E]" />{reservation.guests} {reservation.guests === 1 ? 'Guest' : 'Guests'}</span>
          {reservation.distanceKm && <span className="flex items-center gap-1.5 text-[#1A3C34]"><Navigation className="w-3.5 h-3.5 text-[#C45C3E]" />{reservation.distanceKm} ({reservation.travelTime})</span>}
          <span className="flex items-center gap-1.5 text-[#C45C3E] font-semibold"><Wallet className="w-3.5 h-3.5" />{formatINR(reservation.totalAmount || (reservation.guests * 300))} (Demo)</span>
        </div>
      </div>
      <div className="flex md:flex-col gap-2.5 justify-end shrink-0 pt-3 md:pt-0 border-t md:border-t-0 border-[#E6DACB]">
        <button type="button" onClick={() => onViewDetails(reservation)} className="flex-1 md:flex-none px-4 py-2.5 rounded-xl bg-[#EFE7DC] hover:bg-[#E4D8C8] text-[#1E1E1C] text-xs font-semibold">View Details</button>
        {reservation.status === 'Upcoming' && (
          <button type="button" onClick={() => onRequestCancel(reservation)} className="flex-1 md:flex-none px-4 py-2.5 rounded-xl border border-[#C45C3E]/40 text-[#C45C3E] hover:bg-[#C45C3E] hover:text-white text-xs font-semibold">Cancel</button>
        )}
      </div>
    </article>
  );
}
