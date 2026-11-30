import React, { useState, useEffect, useMemo } from 'react';
import {
  CheckCircle2,
  XCircle,
  Clock,
  Users,
  Calendar,
  MapPin,
  Phone,
  Mail,
  Building2,
  Crown,
  IndianRupee,
  ClipboardList,
  Store,
  Search,
  Sparkles,
} from 'lucide-react';
import { supabase } from '../utils/supabaseClient';

export default function AdminDashboard({
  profile,
  reservations = [],
  onApprove,
  onReject,
  onApproveReservation,
  onDeclineReservation,
  onUpdateStatus,
}) {
  const isSuperAdmin = profile?.role === 'superadmin';
  const isOwner = profile?.role === 'owner';

  const [activeTab, setActiveTab] = useState('orders'); // 'orders' | 'restaurants'
  const [statusFilter, setStatusFilter] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [registeredOwners, setRegisteredOwners] = useState([]);
  const [loadingOwners, setLoadingOwners] = useState(false);

  useEffect(() => {
    if (!isSuperAdmin) return;
    const fetchOwners = async () => {
      setLoadingOwners(true);
      try {
        const { data, error } = await supabase
          .from('restaurant_owners')
          .select('*')
          .order('created_at', { ascending: false });
        if (!error && data) {
          setRegisteredOwners(data);
        }
      } catch (err) {
        console.error('Failed to fetch restaurant owners:', err);
      } finally {
        setLoadingOwners(false);
      }
    };
    fetchOwners();
  }, [isSuperAdmin]);

  const scopedReservations = useMemo(() => {
    if (isSuperAdmin) return reservations;
    if (isOwner && profile?.restaurantName) {
      const target = profile.restaurantName.trim().toLowerCase();
      return reservations.filter((r) =>
        (r.restaurantName || '').toLowerCase().includes(target)
      );
    }
    return reservations;
  }, [reservations, isSuperAdmin, isOwner, profile?.restaurantName]);

  const filteredReservations = useMemo(() => {
    return scopedReservations.filter((r) => {
      const matchesStatus = statusFilter === 'All' || r.status === statusFilter;
      const q = searchTerm.trim().toLowerCase();
      const matchesSearch =
        !q ||
        (r.restaurantName || '').toLowerCase().includes(q) ||
        (r.fullName || '').toLowerCase().includes(q) ||
        (r.id || '').toLowerCase().includes(q);
      return matchesStatus && matchesSearch;
    });
  }, [scopedReservations, statusFilter, searchTerm]);

  const stats = useMemo(() => {
    const total = scopedReservations.length;
    const pending = scopedReservations.filter((r) => r.status === 'Pending').length;
    const confirmed = scopedReservations.filter((r) => r.status === 'Upcoming').length;
    const revenue = scopedReservations
      .filter((r) => r.status === 'Upcoming')
      .reduce((sum, r) => sum + Number(r.totalAmount || 0), 0);
    return { total, pending, confirmed, revenue };
  }, [scopedReservations]);

  const handleApprove = (res) => {
    if (onApprove) return onApprove(res.id);
    if (onApproveReservation) return onApproveReservation(res.id);
    if (onUpdateStatus) return onUpdateStatus(res.id, 'Upcoming');
  };

  const handleMarkFull = (res) => {
    if (onReject) return onReject(res.id);
    if (onDeclineReservation) return onDeclineReservation(res.id);
    if (onUpdateStatus) return onUpdateStatus(res.id, 'Unavailable');
  };

  return (
    <div className="min-h-screen bg-[#FAF6F0] py-8 sm:py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Top Role Header Card */}
        <div className="relative overflow-hidden bg-gradient-to-br from-[#0E231E] via-[#1A3C34] to-[#0B1E19] text-[#FAF6F0] rounded-[2rem] p-7 sm:p-9 shadow-[0_22px_50px_-15px_rgba(14,35,30,0.45)] border border-white/10">
          <div className="absolute -right-16 -top-16 w-72 h-72 rounded-full bg-[#E8A587]/15 blur-3xl pointer-events-none" />

          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div>
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 border border-white/15 text-[11px] font-bold uppercase tracking-widest text-[#E8A587] mb-3">
                {isSuperAdmin ? (
                  <>
                    <Crown className="w-3.5 h-3.5" />
                    <span>Super Admin Master Control</span>
                  </>
                ) : (
                  <>
                    <Building2 className="w-3.5 h-3.5" />
                    <span>Restaurant Owner Portal</span>
                  </>
                )}
              </div>

              <h1 className="font-serif text-3xl sm:text-4xl text-white leading-tight">
                {isSuperAdmin
                  ? 'All Restaurants & Approvals'
                  : profile?.restaurantName || 'Restaurant Dashboard'}
              </h1>

              {isOwner && (
                <div className="flex flex-wrap items-center gap-4 mt-3 text-xs text-[#FAF6F0]/80">
                  <span className="flex items-center gap-1.5">
                    <Users className="w-3.5 h-3.5 text-[#E8A587]" />
                    Owner: <strong className="text-white">{profile?.name}</strong>
                  </span>
                  {profile?.location && (
                    <span className="flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-[#E8A587]" />
                      {profile.location}
                    </span>
                  )}
                  {profile?.phone && (
                    <span className="flex items-center gap-1.5">
                      <Phone className="w-3.5 h-3.5 text-[#E8A587]" />
                      {profile.phone}
                    </span>
                  )}
                </div>
              )}

              {isSuperAdmin && (
                <p className="text-xs sm:text-sm text-[#FAF6F0]/75 mt-2 max-w-xl">
                  Monitor live table bookings across every city, approve pending requests, and manage all registered restaurant owners.
                </p>
              )}
            </div>

            {isSuperAdmin && (
              <div className="flex items-center gap-2 bg-white/10 p-1.5 rounded-2xl border border-white/15 self-start lg:self-center">
                <button
                  type="button"
                  onClick={() => setActiveTab('orders')}
                  className={`px-4 py-2 rounded-xl text-xs font-semibold transition cursor-pointer flex items-center gap-1.5 ${
                    activeTab === 'orders'
                      ? 'bg-[#E8A587] text-[#0E231E] shadow'
                      : 'text-[#FAF6F0] hover:bg-white/10'
                  }`}
                >
                  <ClipboardList className="w-3.5 h-3.5" />
                  All Orders ({stats.total})
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('restaurants')}
                  className={`px-4 py-2 rounded-xl text-xs font-semibold transition cursor-pointer flex items-center gap-1.5 ${
                    activeTab === 'restaurants'
                      ? 'bg-[#E8A587] text-[#0E231E] shadow'
                      : 'text-[#FAF6F0] hover:bg-white/10'
                  }`}
                >
                  <Store className="w-3.5 h-3.5" />
                  Restaurants ({registeredOwners.length})
                </button>
              </div>
            )}
          </div>
        </div>

        {/* KPI Stat Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {[
            { label: 'Total Orders', value: stats.total, icon: ClipboardList, accent: 'text-[#122B25]' },
            { label: 'Pending Approval', value: stats.pending, icon: Clock, accent: 'text-amber-600' },
            { label: 'Confirmed Tables', value: stats.confirmed, icon: CheckCircle2, accent: 'text-emerald-700' },
            { label: 'Confirmed Revenue', value: `₹${stats.revenue}`, icon: IndianRupee, accent: 'text-[#C45C3E]' },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.label}
                className="bg-white border border-[#E6DACB] rounded-3xl p-5 sm:p-6 shadow-[0_10px_28px_-10px_rgba(14,35,30,0.12)] hover:-translate-y-1 transition-transform duration-200"
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#7A756E]">
                    {item.label}
                  </span>
                  <div className="w-9 h-9 rounded-xl bg-[#FAF6F0] border border-[#E6DACB] flex items-center justify-center">
                    <Icon className={`w-4 h-4 ${item.accent}`} />
                  </div>
                </div>
                <p className={`font-serif text-3xl ${item.accent}`}>{item.value}</p>
              </div>
            );
          })}
        </div>

        {/* TAB 1: ORDERS & APPROVALS */}
        {activeTab === 'orders' && (
          <div className="space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex flex-wrap gap-2">
                {['All', 'Pending', 'Upcoming', 'Unavailable', 'Cancelled'].map((st) => (
                  <button
                    key={st}
                    type="button"
                    onClick={() => setStatusFilter(st)}
                    className={`px-4 py-2 rounded-full text-xs font-semibold transition cursor-pointer ${
                      statusFilter === st
                        ? 'bg-[#1A3C34] text-[#FAF6F0] shadow-sm'
                        : 'bg-white border border-[#E2D6C6] text-[#5A5751] hover:bg-[#EFE7DC]'
                    }`}
                  >
                    {st}
                  </button>
                ))}
              </div>

              <div className="relative w-full sm:w-72">
                <Search className="w-4 h-4 text-[#7A756E] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Search guest, ID, restaurant..."
                  className="w-full pl-10 pr-4 py-2.5 rounded-full bg-white border border-[#E2D6C6] text-xs focus:outline-none focus:border-[#1A3C34]"
                />
              </div>
            </div>

            {filteredReservations.length === 0 ? (
              <div className="bg-white border border-[#E6DACB] rounded-3xl p-12 text-center">
                <Sparkles className="w-8 h-8 text-[#C45C3E] mx-auto mb-2" />
                <h3 className="font-serif text-2xl text-[#122B25]">No orders yet</h3>
                <p className="text-xs text-[#5A5751] mt-1">
                  {isOwner
                    ? `No table bookings found for "${profile?.restaurantName}" yet.`
                    : 'No reservations match this filter.'}
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-4">
                {filteredReservations.map((res) => {
                  const isPending = res.status === 'Pending';
                  const isConfirmed = res.status === 'Upcoming';

                  return (
                    <div
                      key={res.id}
                      className="bg-white border border-[#E6DACB] rounded-3xl p-5 sm:p-6 shadow-[0_10px_25px_-12px_rgba(14,35,30,0.12)] flex flex-col lg:flex-row lg:items-center justify-between gap-5"
                    >
                      <div className="space-y-2 flex-1">
                        <div className="flex flex-wrap items-center gap-2.5">
                          <span className="font-mono text-xs font-bold text-[#C45C3E] bg-[#C45C3E]/10 px-2.5 py-0.5 rounded-full">
                            {res.id}
                          </span>
                          <span
                            className={`px-3 py-0.5 rounded-full text-[11px] font-semibold ${
                              isConfirmed
                                ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                                : isPending
                                ? 'bg-amber-50 text-amber-700 border border-amber-200'
                                : 'bg-red-50 text-red-700 border border-red-200'
                            }`}
                          >
                            {isConfirmed ? 'Confirmed' : res.status}
                          </span>
                        </div>

                        <h3 className="font-serif text-2xl text-[#122B25]">
                          {res.restaurantName}
                        </h3>

                        <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 text-xs text-[#5A5751]">
                          <span className="flex items-center gap-1">
                            <Users className="w-3.5 h-3.5 text-[#C45C3E]" />
                            <strong>{res.fullName}</strong> ({res.guests} Guests)
                          </span>
                          <span className="flex items-center gap-1">
                            <Calendar className="w-3.5 h-3.5 text-[#C45C3E]" />
                            {res.date} · {res.time}
                          </span>
                          <span className="flex items-center gap-1">
                            <Phone className="w-3.5 h-3.5 text-[#C45C3E]" />
                            {res.phone}
                          </span>
                          <span className="flex items-center gap-1">
                            <Mail className="w-3.5 h-3.5 text-[#C45C3E]" />
                            {res.email}
                          </span>
                          <span className="font-bold text-[#1A3C34]">
                            ₹{res.totalAmount}
                          </span>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                        {isPending && (
                          <>
                            <button
                              type="button"
                              onClick={() => handleApprove(res)}
                              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-gradient-to-b from-[#235247] to-[#122B25] hover:from-[#2A6053] hover:to-[#16342D] text-[#FAF6F0] text-xs font-semibold shadow-md transition cursor-pointer"
                            >
                              <CheckCircle2 className="w-4 h-4 text-emerald-300" />
                              Approve Table
                            </button>
                            <button
                              type="button"
                              onClick={() => handleMarkFull(res)}
                              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-red-50 hover:bg-red-100 border border-red-200 text-red-700 text-xs font-semibold transition cursor-pointer"
                            >
                              <XCircle className="w-4 h-4" />
                              Mark Full
                            </button>
                          </>
                        )}
                        {isConfirmed && (
                          <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-emerald-50 text-emerald-800 text-xs font-semibold border border-emerald-200">
                            <CheckCircle2 className="w-4 h-4" />
                            QR E-Ticket Sent
                          </span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* TAB 2: SUPER ADMIN REGISTERED RESTAURANTS DIRECTORY */}
        {isSuperAdmin && activeTab === 'restaurants' && (
          <div className="space-y-4">
            <h2 className="font-serif text-2xl text-[#122B25]">
              Registered Restaurant Owners
            </h2>

            {loadingOwners ? (
              <p className="text-sm text-[#5A5751]">Loading registered restaurants...</p>
            ) : registeredOwners.length === 0 ? (
              <div className="bg-white border border-[#E6DACB] rounded-3xl p-10 text-center">
                <Store className="w-8 h-8 text-[#C45C3E] mx-auto mb-2" />
                <p className="text-sm text-[#5A5751]">
                  No restaurant owners registered yet. Register one from the Login page!
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {registeredOwners.map((owner) => {
                  const ownerOrdersCount = reservations.filter((r) =>
                    (r.restaurantName || '')
                      .toLowerCase()
                      .includes((owner.restaurant_name || '').toLowerCase())
                  ).length;

                  return (
                    <div
                      key={owner.id}
                      className="bg-white border border-[#E6DACB] rounded-3xl p-6 shadow-sm space-y-3"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <span className="text-[10px] font-bold uppercase tracking-widest text-[#C45C3E]">
                            Partner Restaurant
                          </span>
                          <h3 className="font-serif text-2xl text-[#122B25] mt-0.5">
                            {owner.restaurant_name}
                          </h3>
                        </div>
                        <span className="px-3 py-1 rounded-full bg-[#1A3C34] text-[#FAF6F0] text-[11px] font-bold">
                          {ownerOrdersCount} Orders
                        </span>
                      </div>

                      <div className="space-y-1.5 text-xs text-[#5A5751] pt-2 border-t border-[#EFE7DC]">
                        <p className="flex items-center gap-2">
                          <Users className="w-3.5 h-3.5 text-[#C45C3E]" />
                          Owner: <strong className="text-[#122B25]">{owner.owner_name}</strong>
                        </p>
                        <p className="flex items-center gap-2">
                          <MapPin className="w-3.5 h-3.5 text-[#C45C3E]" />
                          {owner.location}
                        </p>
                        <p className="flex items-center gap-2">
                          <Phone className="w-3.5 h-3.5 text-[#C45C3E]" />
                          {owner.phone}
                        </p>
                        <p className="flex items-center gap-2">
                          <Mail className="w-3.5 h-3.5 text-[#C45C3E]" />
                          {owner.email}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}