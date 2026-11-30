import React from 'react';
import { User, Mail, Phone, MessageSquare, ArrowRight } from 'lucide-react';
import GuestSelector from './GuestSelector';
import DateSelector from './DateSelector';
import TimeSlotSelector from './TimeSlotSelector';

export default function BookingForm({ restaurant, form, errors, onChange, onProceedReview }) {
  return (
    <form onSubmit={onProceedReview} className="space-y-7" noValidate>
      <div className="bg-[#EFE7DC]/55 border border-[#E6DACB] rounded-3xl p-5 sm:p-7 space-y-5">
        <div className="flex items-center gap-2.5">
          <span className="w-7 h-7 rounded-full bg-[#1A3C34] text-[#FAF6F0] text-xs font-bold flex items-center justify-center">1</span>
          <h2 className="font-serif text-xl sm:text-2xl text-[#1E1E1C]">Select Table & Demo Time Slot</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <GuestSelector id="booking-guests" label="Number of Guests" value={form.guests} onChange={(guests) => onChange({ guests })} error={errors.guests} />
          <DateSelector id="booking-date" label="Reservation Date" value={form.date} onChange={(date) => onChange({ date })} error={errors.date} />
        </div>
        <TimeSlotSelector label="Choose Time Slot" slots={restaurant.timeSlots} selected={form.time} onSelect={(time) => onChange({ time })} error={errors.time} />
      </div>

      <div className="bg-[#EFE7DC]/55 border border-[#E6DACB] rounded-3xl p-5 sm:p-7 space-y-5">
        <div className="flex items-center gap-2.5">
          <span className="w-7 h-7 rounded-full bg-[#1A3C34] text-[#FAF6F0] text-xs font-bold flex items-center justify-center">2</span>
          <h2 className="font-serif text-xl sm:text-2xl text-[#1E1E1C]">Your Details</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="sm:col-span-2">
            <label htmlFor="full-name" className="block text-xs font-medium uppercase tracking-wider text-[#5A5751] mb-1.5">Full Name *</label>
            <div className={`flex items-center bg-[#FAF6F0] border rounded-xl px-3.5 py-2.5 ${errors.fullName ? 'border-red-500' : 'border-[#DDD2C3] focus-within:border-[#1A3C34]'}`}>
              <User className="w-4 h-4 text-[#C45C3E] mr-2.5 shrink-0" />
              <input id="full-name" type="text" value={form.fullName} onChange={(e) => onChange({ fullName: e.target.value })} placeholder="e.g. Ananya Rao" className="w-full bg-transparent text-sm text-[#1E1E1C] focus:outline-none" />
            </div>
            {errors.fullName && <p className="text-xs text-red-600 mt-1">{errors.fullName}</p>}
          </div>
          <div>
            <label htmlFor="guest-email" className="block text-xs font-medium uppercase tracking-wider text-[#5A5751] mb-1.5">Email Address *</label>
            <div className={`flex items-center bg-[#FAF6F0] border rounded-xl px-3.5 py-2.5 ${errors.email ? 'border-red-500' : 'border-[#DDD2C3] focus-within:border-[#1A3C34]'}`}>
              <Mail className="w-4 h-4 text-[#C45C3E] mr-2.5 shrink-0" />
              <input id="guest-email" type="email" value={form.email} onChange={(e) => onChange({ email: e.target.value })} placeholder="you@example.com" className="w-full bg-transparent text-sm text-[#1E1E1C] focus:outline-none" />
            </div>
            {errors.email && <p className="text-xs text-red-600 mt-1">{errors.email}</p>}
          </div>
          <div>
            <label htmlFor="guest-phone" className="block text-xs font-medium uppercase tracking-wider text-[#5A5751] mb-1.5">Phone Number *</label>
            <div className={`flex items-center bg-[#FAF6F0] border rounded-xl px-3.5 py-2.5 ${errors.phone ? 'border-red-500' : 'border-[#DDD2C3] focus-within:border-[#1A3C34]'}`}>
              <Phone className="w-4 h-4 text-[#C45C3E] mr-2.5 shrink-0" />
              <input id="guest-phone" type="tel" value={form.phone} onChange={(e) => onChange({ phone: e.target.value })} placeholder="+91 98765 43210" className="w-full bg-transparent text-sm text-[#1E1E1C] focus:outline-none" />
            </div>
            {errors.phone && <p className="text-xs text-red-600 mt-1">{errors.phone}</p>}
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="special-request" className="block text-xs font-medium uppercase tracking-wider text-[#5A5751] mb-1.5">Special Request (Optional)</label>
            <div className="flex items-start bg-[#FAF6F0] border border-[#DDD2C3] focus-within:border-[#1A3C34] rounded-xl px-3.5 py-2.5">
              <MessageSquare className="w-4 h-4 text-[#C45C3E] mr-2.5 mt-0.5 shrink-0" />
              <textarea id="special-request" rows={3} value={form.specialRequest} onChange={(e) => onChange({ specialRequest: e.target.value })} placeholder="Dietary notes, celebration, seating preference..." className="w-full bg-transparent text-sm text-[#1E1E1C] focus:outline-none resize-none" />
            </div>
          </div>
        </div>
        <button type="submit" className="w-full py-3.5 px-6 rounded-2xl bg-[#1A3C34] hover:bg-[#122B25] text-[#FAF6F0] text-sm font-semibold shadow-md transition-all flex items-center justify-center gap-2">
          <span>Review Reservation</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </form>
  );
}
