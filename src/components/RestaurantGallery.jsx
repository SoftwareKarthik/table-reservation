import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function RestaurantGallery({ images, name }) {
  const [activeIdx, setActiveIdx] = useState(0);
  return (
    <div className="space-y-3">
      <div className="relative aspect-[16/10] sm:aspect-[16/9] rounded-3xl overflow-hidden bg-[#EFE7DC] border border-[#E6DACB]">
        <img src={images[activeIdx] || images[0]} alt={`${name} view ${activeIdx + 1}`} className="w-full h-full object-cover transition-all duration-300" />
        {images.length > 1 && (
          <div className="absolute bottom-4 right-4 flex items-center gap-2">
            <button type="button" onClick={() => setActiveIdx((i) => (i - 1 + images.length) % images.length)} aria-label="Previous photo" className="w-9 h-9 rounded-full bg-[#FAF6F0]/90 hover:bg-white text-[#1E1E1C] flex items-center justify-center shadow">
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button type="button" onClick={() => setActiveIdx((i) => (i + 1) % images.length)} aria-label="Next photo" className="w-9 h-9 rounded-full bg-[#FAF6F0]/90 hover:bg-white text-[#1E1E1C] flex items-center justify-center shadow">
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
      <div className="grid grid-cols-3 gap-3">
        {images.map((img, i) => (
          <button key={i} type="button" onClick={() => setActiveIdx(i)} className={`relative aspect-[4/3] rounded-2xl overflow-hidden border-2 transition-all ${i === activeIdx ? 'border-[#C45C3E] shadow-md' : 'border-transparent opacity-75 hover:opacity-100'}`}>
            <img src={img} alt={`${name} thumbnail ${i + 1}`} className="w-full h-full object-cover" />
          </button>
        ))}
      </div>
    </div>
  );
}
