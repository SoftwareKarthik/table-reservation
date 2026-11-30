import React from 'react';
import { Link } from 'react-router-dom';
import { Utensils, Instagram, Twitter, Facebook } from 'lucide-react';

export default function Footer({ onOpenInfoModal, onNotify }) {
  const infoLinks = [
    { key: 'about', label: 'About' },
    { key: 'contact', label: 'Contact' },
    { key: 'help', label: 'Help' },
    { key: 'privacy', label: 'Privacy Policy' },
    { key: 'terms', label: 'Terms and Conditions' },
  ];
  return (
    <footer className="bg-[#122B25] text-[#EFE7DC] border-t border-[#1A3C34]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-[#FAF6F0]/12">
          <div className="md:col-span-5">
            <Link to="/" className="flex items-center gap-2.5 mb-4">
              <div className="w-9 h-9 rounded-xl bg-[#C45C3E] text-[#FAF6F0] flex items-center justify-center"><Utensils className="w-4 h-4" /></div>
              <span className="font-serif text-2xl font-semibold text-[#FAF6F0]">Table Reservation</span>
            </Link>
            <p className="text-sm text-[#EFE7DC]/75 leading-relaxed max-w-sm">
              An editorial dining discovery and simulated table reservation experience designed to celebrate great rooms, seasonal menus, and memorable evenings.
            </p>
          </div>
          <div className="md:col-span-3">
            <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E8A587] mb-4">Explore</h4>
            <ul className="space-y-2.5 text-sm">
              <li><Link to="/discover" className="hover:text-[#E8A587]">Discover Restaurants</Link></li>
              <li><Link to="/reservations" className="hover:text-[#E8A587]">My Reservations</Link></li>
              <li><Link to="/favourites" className="hover:text-[#E8A587]">Saved Favourites</Link></li>
            </ul>
          </div>
          <div className="md:col-span-4">
            <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E8A587] mb-4">Information</h4>
            <div className="flex flex-wrap gap-x-5 gap-y-2.5 text-sm mb-6">
              {infoLinks.map((item) => (
                <button key={item.key} type="button" onClick={() => onOpenInfoModal(item.key)} className="hover:text-[#E8A587]">
                  {item.label}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-3">
              {[{ name: 'Instagram', Icon: Instagram }, { name: 'Twitter', Icon: Twitter }, { name: 'Facebook', Icon: Facebook }].map(({ name, Icon }) => (
                <button key={name} type="button" aria-label={`${name} demo link`} onClick={() => onNotify(`${name} social link is a frontend demo control.`)} className="w-9 h-9 rounded-full bg-[#FAF6F0]/10 hover:bg-[#C45C3E] text-[#FAF6F0] flex items-center justify-center">
                  <Icon className="w-4 h-4" />
                </button>
              ))}
            </div>
          </div>
        </div>
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#EFE7DC]/60">
          <p>© {new Date().getFullYear()} Table Reservation. Frontend-only demonstration using curated demo data.</p>
          <p>No live restaurant availability or real payments are processed.</p>
        </div>
      </div>
    </footer>
  );
}
