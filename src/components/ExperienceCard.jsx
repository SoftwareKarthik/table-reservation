import React from 'react';

export default function ExperienceCard({ experience, count, large = false, onSelect }) {
  return (
    <button
      type="button"
      onClick={() => onSelect(experience.id)}
      className={`group relative overflow-hidden rounded-3xl text-left cursor-pointer border border-[#E2D6C6]/60 shadow-sm hover:shadow-xl transition-all duration-300 ${
        large ? 'min-h-[280px] sm:min-h-[320px] lg:col-span-2' : 'min-h-[220px] sm:min-h-[240px]'
      }`}
    >
      <img
        src={experience.image}
        alt={experience.title}
        className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#122B25]/[0.92] via-[#122B25]/55 to-black/15" />
      <div className="relative h-full flex flex-col justify-end p-5 sm:p-6">
        <span className="inline-flex items-center w-fit px-2.5 py-1 rounded-full bg-[#122B25]/80 backdrop-blur-sm border border-white/20 text-[11px] font-semibold text-white mb-2.5">
          {count} {count === 1 ? 'Venue' : 'Venues'}
        </span>
        <h3 className={`font-serif text-white drop-shadow-sm font-semibold leading-snug mb-1 ${large ? 'text-2xl sm:text-3xl' : 'text-xl'}`}>
          {experience.title}
        </h3>
        <p className="text-xs sm:text-sm text-[#FAF6F0]/95 drop-shadow-sm line-clamp-2 max-w-md">
          {experience.description}
        </p>
      </div>
    </button>
  );
}