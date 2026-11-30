import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  Utensils,
  Bell,
  User,
  Menu,
  X,
  ShieldCheck,
  Crown,
  CheckCheck,
  Sparkles,
} from 'lucide-react';

export default function Navbar({
  upcomingCount = 0,
  pendingCount = 0,
  favCount = 0,
  profile,
  onOpenProfile,
  notifications = [],
  onMarkNotificationsRead,
  onOpenAlternativesFromNotif,
}) {
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const notifRef = useRef(null);

  const unreadCount = notifications.filter((n) => !n.read).length;
  const isOwner = profile?.role === 'owner';
  const isSuperAdmin = profile?.role === 'superadmin';
  const hasAdminAccess = isOwner || isSuperAdmin;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (notifRef.current && !notifRef.current.contains(e.target)) {
        setNotifOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const navLinks = [
    { to: '/', label: 'Home' },
    { to: '/discover', label: 'Discover' },
    { to: '/reservations', label: 'My Reservations', badge: upcomingCount + pendingCount },
    { to: '/favourites', label: 'Favourites', badge: favCount },
  ];

  const isActive = (path) =>
    path === '/' ? location.pathname === '/' : location.pathname.startsWith(path);

  return (
    <header
      style={{ backgroundColor: '#FAF6F0' }}
      className={`sticky top-0 z-50 w-full bg-[#FAF6F0] transition-shadow duration-300 ${
        scrolled
          ? 'shadow-[0_14px_34px_-10px_rgba(14,35,30,0.25)] border-b border-[#E2D6C6]'
          : 'shadow-[0_6px_20px_-8px_rgba(14,35,30,0.12)] border-b border-[#E6DACB]'
      }`}
    >
      {/* Top 3D Metallic Accent Line */}
      <div className="h-[3px] w-full bg-gradient-to-r from-[#122B25] via-[#C45C3E] to-[#E8A587]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[72px] flex items-center justify-between gap-4">
        {/* 3D Brand Logo */}
        <Link to="/" className="flex items-center gap-3 group shrink-0">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#F2B99E] via-[#D97959] to-[#B54B2D] group-hover:from-emerald-400 group-hover:via-emerald-500 group-hover:to-emerald-700 text-[#0B1E19] group-hover:text-white flex items-center justify-center shadow-[0_8px_18px_-4px_rgba(196,92,62,0.5),inset_0_1px_1px_rgba(255,255,255,0.5)] group-hover:shadow-[0_8px_22px_-4px_rgba(16,185,129,0.55)] transition-all duration-300 group-hover:scale-105 group-hover:rotate-6">
            <Utensils className="w-4 h-4" />
          </div>
          <div>
            <span className="font-serif text-xl sm:text-2xl text-[#122B25] tracking-tight block leading-none">
              Table Reservation
            </span>
            <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-[#C45C3E]">
              Live Dining Platform
            </span>
          </div>
        </Link>

        {/* Center 3D Inset Nav Pill Bar (Desktop) */}
        <nav className="hidden lg:flex items-center gap-1.5 bg-[#EFE7DC] p-1.5 rounded-2xl shadow-[inset_0_2px_5px_rgba(0,0,0,0.06)] border border-[#E2D6C6]">
          {navLinks.map((item) => {
            const active = isActive(item.to);
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all duration-200 flex items-center gap-1.5 ${
                  active
                    ? 'bg-gradient-to-b from-[#1F493F] to-[#122B25] text-[#FAF6F0] shadow-[0_6px_14px_-3px_rgba(18,43,37,0.45),inset_0_1px_0_rgba(255,255,255,0.2)] -translate-y-[1px]'
                    : 'text-[#3F3D39] hover:text-[#122B25] hover:bg-white'
                }`}
              >
                <span>{item.label}</span>
                {item.badge > 0 && (
                  <span
                    className={`px-1.5 py-0.5 rounded-full text-[10px] font-bold leading-none ${
                      active
                        ? 'bg-[#E8A587] text-[#0E231E]'
                        : 'bg-[#C45C3E]/15 text-[#C45C3E]'
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>

        {/* Right Actions: Owner / Super Admin + Notifications + Profile */}
        <div className="flex items-center gap-2.5">
          {hasAdminAccess && (
            <Link
              to="/admin"
              className={`hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold transition-all duration-200 ${
                isActive('/admin')
                  ? 'bg-gradient-to-b from-[#D46B4C] to-[#B0492B] text-white shadow-[0_8px_18px_-4px_rgba(196,92,62,0.55)]'
                  : 'bg-gradient-to-b from-[#1F493F] to-[#122B25] text-[#FAF6F0] hover:-translate-y-0.5 shadow-[0_6px_14px_-3px_rgba(18,43,37,0.4)]'
              }`}
            >
              {isSuperAdmin ? (
                <Crown className="w-3.5 h-3.5 text-[#E8A587]" />
              ) : (
                <ShieldCheck className="w-3.5 h-3.5 text-[#E8A587]" />
              )}
              <span>{isSuperAdmin ? 'Super Admin' : 'Owner Panel'}</span>
            </Link>
          )}

          {/* 3D Notification Bell */}
          <div className="relative" ref={notifRef}>
            <button
              type="button"
              onClick={() => {
                setNotifOpen((prev) => !prev);
                if (!notifOpen && unreadCount > 0 && onMarkNotificationsRead) {
                  onMarkNotificationsRead();
                }
              }}
              aria-label="Notifications"
              className="relative w-10 h-10 rounded-xl bg-white hover:bg-[#EFE7DC] border border-[#E2D6C6] text-[#122B25] flex items-center justify-center shadow-[0_4px_10px_-2px_rgba(14,35,30,0.1)] hover:-translate-y-0.5 transition cursor-pointer"
            >
              <Bell className="w-4 h-4" />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#C45C3E] text-white text-[10px] font-bold flex items-center justify-center shadow">
                  {unreadCount}
                </span>
              )}
            </button>

            {notifOpen && (
              <div className="absolute right-0 mt-3 w-80 sm:w-96 bg-white border border-[#E2D6C6] rounded-3xl shadow-[0_24px_60px_-15px_rgba(14,35,30,0.28)] overflow-hidden z-50">
                <div className="px-5 py-3.5 bg-[#122B25] text-[#FAF6F0] flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 text-[#E8A587]">
                    <Sparkles className="w-3.5 h-3.5" />
                    Live Updates
                  </span>
                  <button
                    type="button"
                    onClick={() => onMarkNotificationsRead && onMarkNotificationsRead()}
                    className="text-[11px] text-[#FAF6F0]/75 hover:text-white flex items-center gap-1 cursor-pointer"
                  >
                    <CheckCheck className="w-3.5 h-3.5" />
                    Mark read
                  </button>
                </div>

                <div className="max-h-80 overflow-y-auto divide-y divide-[#EFE7DC]">
                  {notifications.length === 0 ? (
                    <div className="p-6 text-center text-xs text-[#5A5751]">
                      No notifications yet.
                    </div>
                  ) : (
                    notifications.slice(0, 8).map((n) => (
                      <div key={n.id} className="p-4 hover:bg-[#FAF6F0] transition">
                        <p className="text-xs font-bold text-[#122B25]">{n.title}</p>
                        <p className="text-xs text-[#5A5751] mt-0.5 leading-relaxed">
                          {n.message}
                        </p>
                        {n.type === 'unavailable' && onOpenAlternativesFromNotif && (
                          <button
                            type="button"
                            onClick={() => {
                              setNotifOpen(false);
                              onOpenAlternativesFromNotif(n.reservationId);
                            }}
                            className="mt-2 px-3 py-1 rounded-full bg-[#1A3C34] text-[#FAF6F0] text-[11px] font-semibold cursor-pointer"
                          >
                            View Free Tables
                          </button>
                        )}
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}
          </div>

          {/* 3D Profile Pill Button */}
          <button
            type="button"
            onClick={onOpenProfile}
            className="inline-flex items-center gap-2 pl-2.5 pr-3.5 py-1.5 rounded-xl bg-white hover:bg-[#EFE7DC] border border-[#E2D6C6] text-[#122B25] shadow-[0_4px_10px_-2px_rgba(14,35,30,0.1)] hover:-translate-y-0.5 transition cursor-pointer"
          >
            <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-[#1F493F] to-[#122B25] text-[#E8A587] flex items-center justify-center">
              <User className="w-3.5 h-3.5" />
            </div>
            <span className="hidden sm:inline text-xs font-semibold max-w-[100px] truncate">
              {profile?.name || 'Guest'}
            </span>
          </button>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle menu"
            className="lg:hidden w-10 h-10 rounded-xl bg-white border border-[#E2D6C6] text-[#122B25] flex items-center justify-center shadow-sm cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Nav */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#FAF6F0] border-t border-[#E6DACB] px-4 py-4 space-y-2 shadow-xl">
          {navLinks.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              onClick={() => setMobileOpen(false)}
              className={`flex items-center justify-between px-4 py-2.5 rounded-xl text-sm font-semibold ${
                isActive(item.to)
                  ? 'bg-[#1A3C34] text-[#FAF6F0]'
                  : 'text-[#1E1E1C] hover:bg-[#EFE7DC]'
              }`}
            >
              <span>{item.label}</span>
              {item.badge > 0 && (
                <span className="px-2 py-0.5 rounded-full text-xs bg-[#E8A587] text-[#0E231E] font-bold">
                  {item.badge}
                </span>
              )}
            </Link>
          ))}
          {hasAdminAccess && (
            <Link
              to="/admin"
              onClick={() => setMobileOpen(false)}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold bg-[#C45C3E] text-white"
            >
              {isSuperAdmin ? <Crown className="w-4 h-4" /> : <ShieldCheck className="w-4 h-4" />}
              <span>{isSuperAdmin ? 'Super Admin Dashboard' : 'Owner Dashboard'}</span>
            </Link>
          )}
        </div>
      )}
    </header>
  );
}