import React from 'react';
import { Edit3, MapPin, Calendar, Clock, Users, Info, CheckCircle2 } from 'lucide-react';
import { formatDisplayDate, formatINR, getCoverCharge } from '../utils/validators';

export default function BookingSummary({ restaurant, form, onEdit, onConfirm }) {
  return (
    <div className="bg-[#EFE7DC]/65 border border-[#E2D6C6] rounded-3xl p-6 sm:p-8 space-y-6">
      <div className="flex items-center justify-between gap-4 pb-5 border-b border-[#DDD2C3]">
        <div>
          <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C45C3E]">Step 4 · Review & Confirm</span>
          <h2 className="font-serif text-2xl sm:text-3xl text-[#1E1E1C] mt-1">Review Your Reservation</h2>
        </div>
        <button type="button" onClick={onEdit} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#FAF6F0] border border-[#DDD2C3] text-xs font-semibold text-[#1A3C34] hover:border-[#1A3C34]">
          <Edit3 className="w-3.5 h-3.5" />
          <span>Edit Details</span>
        </button>
      </div>
      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center bg-[#FAF6F0] p-4 rounded-2xl border border-[#E6DACB]">
        <img src={restaurant.image} alt={restaurant.name} className="w-full sm:w-28 h-24 rounded-xl object-cover shrink-0" />
        <div>
          <span className="text-xs font-semibold text-[#C45C3E]">{restaurant.cuisine} · {restaurant.priceCategory}</span>
          <h3 className="font-serif text-xl font-semibold text-[#1E1E1C]">{restaurant.name}</h3>
          <p className="text-xs text-[#5A5751] flex items-center gap-1 mt-1"><MapPin className="w-3.5 h-3.5 text-[#C45C3E]" />{restaurant.location}</p>
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
        <div className="bg-[#FAF6F0] p-4 rounded-2xl border border-[#E6DACB]">
          <p className="text-[11px] uppercase tracking-wider text-[#7A746B] mb-1">Date</p>
          <p className="text-sm font-semibold text-[#1E1E1C] flex items-center gap-1.5"><Calendar className="w-4 h-4 text-[#C45C3E]" />{formatDisplayDate(form.date)}</p>
        </div>
        <div className="bg-[#FAF6F0] p-4 rounded-2xl border border-[#E6DACB]">
          <p className="text-[11px] uppercase tracking-wider text-[#7A746B] mb-1">Time Slot</p>
          <p className="text-sm font-semibold text-[#1E1E1C] flex items-center gap-1.5"><Clock className="w-4 h-4 text-[#C45C3E]" />{form.time}</p>
        </div>
        <div className="bg-[#FAF6F0] p-4 rounded-2xl border border-[#E6DACB]">
          <p className="text-[11px] uppercase tracking-wider text-[#7A746B] mb-1">Party Size</p>
          <p className="text-sm font-semibold text-[#1E1E1C] flex items-center gap-1.5"><Users className="w-4 h-4 text-[#C45C3E]" />{form.guests} {form.guests === 1 ? 'Guest' : 'Guests'}</p>
        </div>
      </div>
      <div className="bg-[#1A3C34] text-[#FAF6F0] p-5 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <p className="text-[11px] uppercase tracking-wider text-[#E8A587] font-semibold">Simulated Table Reservation Amount</p>
          <p className="text-xs text-[#EFE7DC]/80 mt-0.5">{formatINR(getCoverCharge(restaurant))} per guest × {form.guests} {Number(form.guests) === 1 ? 'guest' : 'guests'} (Demo only · no real payment)</p>
        </div>
        <div className="text-2xl font-serif font-semibold text-[#FAF6F0]">{formatINR(getCoverCharge(restaurant) * Number(form.guests || 1))}</div>
      </div>
      <div className="bg-[#FAF6F0] p-5 rounded-2xl border border-[#E6DACB] space-y-2 text-sm text-[#5A5751]">
        <h4 className="font-serif text-base font-semibold text-[#1E1E1C]">Guest Information</h4>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          <p><strong className="text-[#1E1E1C]">Name:</strong> {form.fullName}</p>
          <p><strong className="text-[#1E1E1C]">Phone:</strong> {form.phone}</p>
          <p className="sm:col-span-2"><strong className="text-[#1E1E1C]">Email:</strong> {form.email}</p>
          {form.specialRequest && <p className="sm:col-span-2"><strong className="text-[#1E1E1C]">Special Request:</strong> {form.specialRequest}</p>}
        </div>
      </div>
      <div className="flex items-start gap-3 p-4 rounded-2xl bg-[#1A3C34]/8 border border-[#1A3C34]/20 text-xs text-[#1A3C34]">
        <Info className="w-4 h-4 shrink-0 mt-0.5" />
        <p>This is a simulated frontend reservation stored locally in your browser. No real booking or payment is processed.</p>
      </div>
      <div className="flex flex-col sm:flex-row gap-3">
        <button type="button" onClick={onEdit} className="sm:w-1/3 py-3.5 px-5 rounded-2xl border border-[#1A3C34]/30 text-[#1A3C34] text-sm font-semibold hover:bg-[#FAF6F0]">Back to Edit</button>
        <button type="button" onClick={onConfirm} className="sm:w-2/3 py-3.5 px-6 rounded-2xl bg-[#C45C3E] hover:bg-[#A9482D] text-[#FAF6F0] text-sm font-semibold shadow-md flex items-center justify-center gap-2">
          <CheckCircle2 className="w-4 h-4" />
          <span>Confirm Demo Reservation</span>
        </button>
      </div>
    </div>
  );
}
