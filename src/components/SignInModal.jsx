import React from 'react';
import { X } from 'lucide-react';

export default function SignInModal({ isOpen, profile, setProfile, onClose, onNotify }) {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1E1E1C]/60 backdrop-blur-sm">
      <div className="bg-[#FAF6F0] border border-[#E2D6C6] rounded-3xl max-w-md w-full p-6 sm:p-8 shadow-2xl">
        <div className="flex items-start justify-between mb-4">
          <div>
            <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C45C3E]">Frontend Demo Profile</span>
            <h3 className="font-serif text-2xl text-[#1E1E1C] mt-1">{profile.signedIn ? 'Your Demo Profile' : 'Sign In (Demo UI)'}</h3>
          </div>
          <button type="button" onClick={onClose} aria-label="Close profile modal" className="p-1.5 rounded-full text-[#5A5751] hover:bg-[#EFE7DC]">
            <X className="w-5 h-5" />
          </button>
        </div>
        <p className="text-xs text-[#5A5751] mb-5">
          No real authentication is performed. Saving your demo profile pre-fills your details in the reservation form.
        </p>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setProfile((p) => ({ ...p, signedIn: true }));
            onClose();
            onNotify('Demo profile updated locally.');
          }}
          className="space-y-4"
        >
          <div>
            <label htmlFor="prof-name" className="block text-xs font-medium uppercase tracking-wider text-[#5A5751] mb-1">Full Name</label>
            <input id="prof-name" type="text" required value={profile.name} onChange={(e) => setProfile((p) => ({ ...p, name: e.target.value }))} className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#DDD2C3] text-sm" />
          </div>
          <div>
            <label htmlFor="prof-email" className="block text-xs font-medium uppercase tracking-wider text-[#5A5751] mb-1">Email</label>
            <input id="prof-email" type="email" required value={profile.email} onChange={(e) => setProfile((p) => ({ ...p, email: e.target.value }))} className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#DDD2C3] text-sm" />
          </div>
          <div>
            <label htmlFor="prof-phone" className="block text-xs font-medium uppercase tracking-wider text-[#5A5751] mb-1">Phone</label>
            <input id="prof-phone" type="tel" required value={profile.phone} onChange={(e) => setProfile((p) => ({ ...p, phone: e.target.value }))} className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#DDD2C3] text-sm" />
          </div>
          <div className="flex items-center justify-between gap-3 pt-2">
            {profile.signedIn && (
              <button type="button" onClick={() => { setProfile((p) => ({ ...p, signedIn: false })); onClose(); onNotify('Signed out of demo profile.'); }} className="px-4 py-2.5 rounded-full text-xs font-semibold text-[#C45C3E] hover:bg-[#C45C3E]/10">
                Sign Out
              </button>
            )}
            <button type="submit" className="ml-auto px-6 py-2.5 rounded-full bg-[#1A3C34] hover:bg-[#122B25] text-[#FAF6F0] text-sm font-semibold">
              Save Demo Profile
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
