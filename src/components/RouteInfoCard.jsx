import React from 'react';
import { Navigation, Car, MapPin, ExternalLink } from 'lucide-react';

export default function RouteInfoCard({ name, location, distanceKm, travelTime, routeOrigin, routeSteps = [] }) {
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${name}, ${location}`)}`;
  return (
    <div className="bg-[#FAF6F0] border border-[#E2D6C6] rounded-2xl p-4 sm:p-5 space-y-3.5 text-left">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-[#1A3C34]/10 text-[#1A3C34] flex items-center justify-center">
            <Navigation className="w-4 h-4" />
          </div>
          <div>
            <h4 className="font-serif text-base font-semibold text-[#1E1E1C]">Distance & Route Guide</h4>
            <p className="text-[11px] text-[#7A746B]">Demo route from {routeOrigin || 'City Centre'} (no live GPS)</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="px-2.5 py-1 rounded-full bg-[#1A3C34] text-[#FAF6F0] text-xs font-semibold">{distanceKm || '3.0 km'}</span>
          <span className="px-2.5 py-1 rounded-full bg-[#EFE7DC] text-[#1E1E1C] text-xs font-semibold flex items-center gap-1">
            <Car className="w-3.5 h-3.5 text-[#C45C3E]" />
            {travelTime || '12 min drive'}
          </span>
        </div>
      </div>
      {routeSteps.length > 0 && (
        <ol className="space-y-2 pl-1">
          {routeSteps.map((step, i) => (
            <li key={i} className="flex items-start gap-2.5 text-xs text-[#4A4741]">
              <span className="w-5 h-5 rounded-full bg-[#EFE7DC] text-[#1A3C34] font-semibold flex items-center justify-center shrink-0 text-[11px]">{i + 1}</span>
              <span className="pt-0.5 leading-relaxed">{step}</span>
            </li>
          ))}
        </ol>
      )}
      <div className="pt-2 border-t border-[#E6DACB] flex flex-wrap items-center justify-between gap-2">
        <span className="text-[11px] text-[#7A746B] flex items-center gap-1"><MapPin className="w-3.5 h-3.5 text-[#C45C3E]" />{location}</span>
        <a href={mapsUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#C45C3E] hover:bg-[#A9482D] text-[#FAF6F0] text-xs font-semibold">
          <span>Open Route in Maps</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </div>
    </div>
  );
}
