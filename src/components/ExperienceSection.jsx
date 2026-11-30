import React, { useMemo } from 'react';
import { DINING_EXPERIENCES, RESTAURANTS } from '../data/restaurants';
import ExperienceCard from './ExperienceCard';

export default function ExperienceSection({ onSelectExperience }) {
  const counts = useMemo(() => {
    const map = {};
    DINING_EXPERIENCES.forEach((exp) => {
      map[exp.id] = RESTAURANTS.filter((r) => r.experiences.includes(exp.id)).length;
    });
    return map;
  }, []);

  return (
    <section id="experiences-section" className="py-16 sm:py-20 bg-[#FAF6F0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C45C3E]">Curated Moods</span>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#1E1E1C] mt-1.5">Dining Experiences</h2>
          </div>
          <p className="text-sm text-[#5A5751] max-w-md">
            From candlelit rooftops to sunlit weekend brunch, choose the atmosphere that fits your evening.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {DINING_EXPERIENCES.map((exp, idx) => (
            <ExperienceCard
              key={exp.id}
              experience={exp}
              count={counts[exp.id] || 0}
              large={idx < 2}
              onSelect={onSelectExperience}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
