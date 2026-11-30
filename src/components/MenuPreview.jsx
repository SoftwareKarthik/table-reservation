import React from 'react';

export default function MenuPreview({ items }) {
  return (
    <section className="py-8 border-t border-[#E6DACB]">
      <div className="mb-5">
        <h2 className="font-serif text-2xl sm:text-3xl text-[#1E1E1C]">Menu Preview</h2>
        <p className="text-xs text-[#7A746B] mt-0.5">Sample signature dishes for informational preview only</p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {items.map((item) => (
          <div key={item.name} className="flex gap-4 p-3.5 rounded-2xl bg-[#EFE7DC]/55 border border-[#E6DACB]">
            <img src={item.image} alt={item.name} className="w-20 h-20 rounded-xl object-cover shrink-0" />
            <div className="min-w-0 flex-1">
              <div className="flex items-start justify-between gap-2">
                <h3 className="font-serif text-base font-semibold text-[#1E1E1C] leading-snug">{item.name}</h3>
                <span className="text-sm font-semibold text-[#C45C3E] shrink-0">{item.price}</span>
              </div>
              <p className="text-xs text-[#5A5751] mt-1 leading-relaxed">{item.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
