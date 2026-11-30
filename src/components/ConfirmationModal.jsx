import React from 'react';
import { AlertCircle, X } from 'lucide-react';

export default function ConfirmationModal({
  isOpen,
  title,
  message,
  confirmLabel = 'Confirm',
  cancelLabel = 'Keep It',
  tone = 'danger',
  onConfirm,
  onCancel,
}) {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1E1E1C]/60 backdrop-blur-sm">
      <div className="bg-[#FAF6F0] border border-[#E2D6C6] rounded-3xl max-w-md w-full p-6 md:p-8 shadow-2xl">
        <div className="flex items-start justify-between mb-4">
          <div className={`w-11 h-11 rounded-2xl flex items-center justify-center ${tone === 'danger' ? 'bg-[#C45C3E]/15 text-[#C45C3E]' : 'bg-[#1A3C34]/15 text-[#1A3C34]'}`}>
            <AlertCircle className="w-5 h-5" />
          </div>
          <button
            type="button"
            onClick={onCancel}
            aria-label="Close modal"
            className="p-1.5 rounded-full text-[#5A5751] hover:bg-[#EFE7DC] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        <h3 className="font-serif text-2xl text-[#1E1E1C] mb-2">{title}</h3>
        <p className="text-sm text-[#5A5751] leading-relaxed mb-6">{message}</p>
        <div className="flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={onCancel}
            className="px-5 py-2.5 rounded-full text-sm font-medium text-[#1E1E1C] bg-[#EFE7DC] hover:bg-[#E4D8C8] transition-colors cursor-pointer"
          >
            {cancelLabel}
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className={`px-5 py-2.5 rounded-full text-sm font-medium text-[#FAF6F0] transition-colors cursor-pointer ${
              tone === 'danger' ? 'bg-[#C45C3E] hover:bg-[#A9482D]' : 'bg-[#1A3C34] hover:bg-[#122B25]'
            }`}
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
