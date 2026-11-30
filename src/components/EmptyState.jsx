import React from 'react';
import { Compass, ArrowRight } from 'lucide-react';

export default function EmptyState({ icon: Icon = Compass, title, description, actionLabel, onAction }) {
  return (
    <div className="bg-[#EFE7DC]/60 border border-[#E2D6C6] rounded-3xl p-10 md:p-14 text-center max-w-xl mx-auto my-6">
      <div className="w-14 h-14 rounded-2xl bg-[#1A3C34]/10 text-[#1A3C34] flex items-center justify-center mx-auto mb-5">
        <Icon className="w-7 h-7" />
      </div>
      <h3 className="font-serif text-2xl text-[#1E1E1C] mb-2">{title}</h3>
      <p className="text-sm text-[#5A5751] leading-relaxed mb-6">{description}</p>
      {actionLabel && onAction && (
        <button
          type="button"
          onClick={onAction}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#1A3C34] text-[#FAF6F0] text-sm font-medium hover:bg-[#122B25] transition-colors cursor-pointer"
        >
          {actionLabel}
          <ArrowRight className="w-4 h-4" />
        </button>
      )}
    </div>
  );
}
