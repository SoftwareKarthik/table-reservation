import React from 'react';
import { Crown, Wallet, ArrowRight } from 'lucide-react';
import { BUDGET_TIERS, RESTAURANTS } from '../data/restaurants';

export default function BudgetTierSection({ onSelectTier }) {
  return (
    <section className="py-14 sm:py-16 bg-[#EFE7DC]/50 border-b border-[#E6DACB]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-9">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C45C3E]">Every Occasion & Budget</span>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#1E1E1C] mt-1.5">Choose Your Dining Tier</h2>
          </div>
          <p className="text-sm text-[#5A5751] max-w-md">
            Whether you’re planning an everyday pocket-friendly meal, a comfortable mid-range dinner, or a luxury evening out.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {BUDGET_TIERS.map((tier) => {
            const count = RESTAURANTS.filter((r) => r.budgetTier === tier.id).length;
            const isLuxury = tier.id === 'Luxury';
            return (
              <button
                key={tier.id}
                type="button"
                onClick={() => onSelectTier(tier.id)}
                className={`group text-left rounded-3xl p-6 border transition-all duration-300 cursor-pointer hover:-translate-y-1 hover:shadow-xl flex flex-col justify-between ${
                  isLuxury ? 'bg-[#1A3C34] text-[#FAF6F0] border-[#1A3C34]' : 'bg-[#FAF6F0] text-[#1E1E1C] border-[#E2D6C6]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className={`px-3 py-1 rounded-full text-[11px] font-semibold ${isLuxury ? 'bg-[#C45C3E] text-white' : 'bg-[#EFE7DC] text-[#1A3C34]'}`}>{tier.badge}</span>
                    {isLuxury ? <Crown className="w-5 h-5 text-[#E8A587]" /> : <Wallet className="w-5 h-5 text-[#C45C3E]" />}
                  </div>
                  <h3 className="font-serif text-2xl font-semibold mb-1.5">{tier.label}</h3>
                  <p className={`text-xs font-semibold mb-2.5 ${isLuxury ? 'text-[#E8A587]' : 'text-[#C45C3E]'}`}>{tier.range} · {count} {count === 1 ? 'Venue' : 'Venues'}</p>
                  <p className={`text-sm leading-relaxed ${isLuxury ? 'text-[#EFE7DC]/80' : 'text-[#5A5751]'}`}>{tier.description}</p>
                </div>
                <div className={`mt-5 pt-4 border-t flex items-center justify-between text-xs font-semibold ${isLuxury ? 'border-[#FAF6F0]/15 text-[#FAF6F0]' : 'border-[#E6DACB] text-[#1A3C34]'}`}>
                  <span>Explore {tier.label}</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
