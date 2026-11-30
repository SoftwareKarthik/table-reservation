import React from 'react';
import { Star } from 'lucide-react';

export default function ReviewCard({ review }) {
  return (
    <div className="p-5 rounded-2xl bg-[#EFE7DC]/50 border border-[#E6DACB]">
      <div className="flex items-center justify-between gap-2 mb-2.5">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-full bg-[#1A3C34] text-[#FAF6F0] flex items-center justify-center text-xs font-semibold">
            {review.user.split(' ').map((n) => n[0]).join('').slice(0, 2)}
          </div>
          <div>
            <p className="text-sm font-semibold text-[#1E1E1C]">{review.user}</p>
            <p className="text-[11px] text-[#7A746B]">{review.date} · Sample Review</p>
          </div>
        </div>
        <div className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#FAF6F0] border border-[#E2D6C6] text-xs font-semibold text-[#1E1E1C]">
          <Star className="w-3.5 h-3.5 fill-[#C45C3E] text-[#C45C3E]" />
          <span>{review.rating}.0</span>
        </div>
      </div>
      <p className="text-sm text-[#4A4741] leading-relaxed">{review.comment}</p>
    </div>
  );
}
