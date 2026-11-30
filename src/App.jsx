import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import { Check, X } from 'lucide-react';
import { RESTAURANTS, createInitialReservations, createInitialTableSlots } from './data/restaurants';
import { STORAGE_KEYS } from './utils/storage';
import { getTodayISO, generateDemoReservationId, getCoverCharge } from './utils/validators';
import { useLocalStorage } from './hooks/useLocalStorage';
import { supabase } from './utils/supabaseClient';
import { sendBookingEmail } from './utils/emailService';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import SignInModal from './components/SignInModal';
import AlternativeSlotsModal from './components/AlternativeSlotsModal';
import LoginPage from './pages/LoginPage';
import AdminDashboard from './pages/AdminDashboardPage';
import HomePage from './pages/HomePage';
import DiscoverPage from './pages/DiscoverPage';
import RestaurantDetailsPage from './pages/RestaurantDetailsPage';
import ReservationFormPage from './pages/ReservationFormPage';
import ReservationConfirmationPage from './pages/ReservationConfirmationPage';
import MyReservationsPage from './pages/MyReservationsPage';
import FavouritesPage from './pages/FavouritesPage';

const INFO_CONTENT = {
  about: {
    title: 'About Table Reservation',
    body: 'Table Reservation is a restaurant discovery and booking application built with React, React Router, and Supabase PostgreSQL.',
  },
  contact: {
    title: 'Contact Concierge (Demo)',
    body: 'Reach our sample concierge desk at concierge@tablereservation.demo.',
  },
  help: {
    title: 'Help & FAQ',
    body: 'Filter venues by cuisine, experience, or city, bookmark favourites, and reserve tables with live owner approval.',
  },
  privacy: {
    title: 'Privacy Policy (Demo)',
    body: 'Reservations, users, and table slots are persisted in Supabase PostgreSQL.',
  },
  terms: {
    title: 'Terms and Conditions (Demo)',
    body: 'All venues, menus, and reservation IDs are demonstration data.',
  },
};

export default function App() {
  const navigate = useNavigate();
  const [favourites, setFavourites] = useLocalStorage(STORAGE_KEYS.FAVOURITES, [
    'verandah-sky-lounge',
    'saffron-and-stone',
  ]);
  const [reservations, setReservations] = useLocalStorage(
    STORAGE_KEYS.RESERVATIONS,
    createInitialReservations
  );
  const [tableSlots, setTableSlots] = useLocalStorage(
    STORAGE_KEYS.TABLE_SLOTS,
    createInitialTableSlots
  );
  const [notifications, setNotifications] = useLocalStorage(STORAGE_KEYS.NOTIFICATIONS, []);
  const [searchPrefs, setSearchPrefs] = useLocalStorage(STORAGE_KEYS.PREFS, {
    location: 'Bengaluru',
    date: getTodayISO(),
    time: '7:30 PM',
    guests: 2,
  });
  const [profile, setProfile] = useLocalStorage(STORAGE_KEYS.PROFILE, {
    signedIn: false,
    role: 'guest',
    restaurantId: 'all',
    restaurantName: '',
    location: '',
    name: 'Guest Diner',
    email: 'guest@tablereservation.demo',
    phone: '+91 98765 43210',
  });

  const [profileModalOpen, setProfileModalOpen] = useState(false);
  const [infoModalKey, setInfoModalKey] = useState(null);
  const [notifAltResId, setNotifAltResId] = useState(null);
  const [toast, setToast] = useState('');

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(''), 3400);
    return () => clearTimeout(t);
  }, [toast]);

  const loadFromDB = useCallback(async () => {
    const [{ data: resData }, { data: slotData }, { data: notifData }] = await Promise.all([
      supabase.from('reservations').select('*').order('created_at', { ascending: false }),
      supabase.from('restaurant_slots').select('*'),
      supabase.from('notifications').select('*').order('created_at', { ascending: false }),
    ]);

    if (resData) {
      setReservations(
        resData.map((r) => ({
          id: r.id,
          restaurantId: r.restaurant_id,
          restaurantName: r.restaurant_name,
          restaurantImage: r.restaurant_image,
          location: r.location,
          cuisine: r.cuisine,
          budgetTier: r.budget_tier,
          distanceKm: r.distance_km,
          travelTime: r.travel_time,
          routeOrigin: r.route_origin,
          routeSteps: r.route_steps || [],
          date: r.date,
          time: r.time,
          guests: r.guests,
          coverChargePerGuest: r.cover_charge_per_guest,
          totalAmount: r.total_amount,
          fullName: r.full_name,
          email: r.email,
          phone: r.phone,
          specialRequest: r.special_request,
          status: r.status,
          ownerMessage: r.owner_message,
          createdAt: r.created_at,
        }))
      );
    }

    if (slotData && slotData.length > 0) {
      const mappedSlots = {};
      slotData.forEach((s) => {
        mappedSlots[s.restaurant_id] = s.free_tables;
      });
      setTableSlots(mappedSlots);
    }

    if (notifData) {
      setNotifications(
        notifData.map((n) => ({
          id: n.id,
          reservationId: n.reservation_id,
          type: n.type,
          title: n.title,
          message: n.message,
          read: n.read,
          createdAt: n.created_at,
        }))
      );
    }
  }, [setReservations, setTableSlots, setNotifications]);

  useEffect(() => {
    loadFromDB();

    const channel = supabase
      .channel('live-reservation-sync')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'reservations' }, () => {
        loadFromDB();
      })
      .on('postgres_changes', { event: '*', schema: 'public', table: 'restaurant_slots' }, () => {
        loadFromDB();
      })
      .on('postgres_changes', { event: '*', schema: 'public', table: 'notifications' }, () => {
        loadFromDB();
      })
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [loadFromDB]);

  const toggleFavourite = (id) => {
    const rest = RESTAURANTS.find((r) => r.id === id);
    setFavourites((prev) => {
      if (prev.includes(id)) {
        setToast(`Removed ${rest ? rest.name : 'restaurant'} from favourites.`);
        return prev.filter((item) => item !== id);
      }
      setToast(`Saved ${rest ? rest.name : 'restaurant'} to favourites.`);
      return [...prev, id];
    });
  };

  const handleAddReservation = async (newRes) => {
    setReservations((prev) => [newRes, ...prev]);
    await supabase.from('reservations').insert([
      {
        id: newRes.id,
        restaurant_id: newRes.restaurantId,
        restaurant_name: newRes.restaurantName,
        restaurant_image: newRes.restaurantImage,
        location: newRes.location,
        cuisine: newRes.cuisine,
        budget_tier: newRes.budgetTier,
        distance_km: newRes.distanceKm,
        travel_time: newRes.travelTime,
        route_origin: newRes.routeOrigin,
        route_steps: newRes.routeSteps || [],
        date: newRes.date,
        time: newRes.time,
        guests: newRes.guests,
        cover_charge_per_guest: newRes.coverChargePerGuest,
        total_amount: newRes.totalAmount,
        full_name: newRes.fullName,
        email: newRes.email,
        phone: newRes.phone,
        special_request: newRes.specialRequest || '',
        status: newRes.status,
        owner_message: newRes.ownerMessage || '',
      },
    ]);

    const notif = {
      id: `notif-${Date.now()}`,
      type: 'pending',
      reservationId: newRes.id,
      title: `Request Sent · ${newRes.restaurantName}`,
      message: `Your table request for ${newRes.guests} guests on ${newRes.date} at ${newRes.time} has been sent to ${newRes.restaurantName} owner & super admin.`,
      read: false,
      createdAt: new Date().toISOString(),
    };
    setNotifications((prev) => [notif, ...prev]);
    await supabase.from('notifications').insert([
      {
        id: notif.id,
        reservation_id: notif.reservationId,
        type: notif.type,
        title: notif.title,
        message: notif.message,
        read: false,
      },
    ]);

    sendBookingEmail(newRes);
    setToast(`Booking request ${newRes.id} sent to ${newRes.restaurantName} owner & super admin.`);
  };

  const handleCancelReservation = async (resId) => {
    setReservations((prev) =>
      prev.map((r) => (r.id === resId ? { ...r, status: 'Cancelled' } : r))
    );
    await supabase.from('reservations').update({ status: 'Cancelled' }).eq('id', resId);
    setToast(`Reservation ${resId} has been cancelled.`);
  };

  const handleUpdateTableSlots = async (restaurantId, nextCount) => {
    const safeCount = Math.max(0, nextCount);
    setTableSlots((prev) => ({ ...prev, [restaurantId]: safeCount }));
    await supabase
      .from('restaurant_slots')
      .upsert({ restaurant_id: restaurantId, free_tables: safeCount });
  };

  const handleApproveReservation = async (resId) => {
    const target = reservations.find((r) => r.id === resId);
    if (!target) return;

    // Default to 5 free tables for newly discovered/live restaurants if not explicitly set to 0
    const currentSlots =
      tableSlots[target.restaurantId] !== undefined ? tableSlots[target.restaurantId] : 5;
    const updatedSlots = Math.max(0, currentSlots - 1);

    setTableSlots((prev) => ({ ...prev, [target.restaurantId]: updatedSlots }));
    await supabase
      .from('restaurant_slots')
      .upsert({ restaurant_id: target.restaurantId, free_tables: updatedSlots });

    const confirmMsg = `Confirmed! ${target.restaurantName} approved your table for ${target.guests} guests on ${target.date} at ${target.time}.`;
    setReservations((prev) =>
      prev.map((r) => (r.id === resId ? { ...r, status: 'Upcoming', ownerMessage: confirmMsg } : r))
    );
    await supabase
      .from('reservations')
      .update({ status: 'Upcoming', owner_message: confirmMsg })
      .eq('id', resId);

    const notif = {
      id: `notif-${Date.now()}`,
      type: 'approved',
      reservationId: resId,
      title: `Table Confirmed · ${target.restaurantName}`,
      message: confirmMsg,
      read: false,
      createdAt: new Date().toISOString(),
    };
    setNotifications((prev) => [notif, ...prev]);
    await supabase.from('notifications').insert([
      {
        id: notif.id,
        reservation_id: resId,
        type: notif.type,
        title: notif.title,
        message: notif.message,
        read: false,
      },
    ]);

    sendBookingEmail({ ...target, status: 'Confirmed (Approved)' });
    setToast(`Approved booking ${resId}. Confirmation email sent to ${target.fullName}.`);
  };

  const handleRejectReservation = async (resId) => {
    const target = reservations.find((r) => r.id === resId);
    if (!target) return;

    const freeCount = RESTAURANTS.filter(
      (r) => r.id !== target.restaurantId && (tableSlots[r.id] ?? 0) > 0
    ).length;

    const rejectMsg = `Sorry, tables are full at ${target.restaurantName} for ${target.time}. ${freeCount} other restaurants currently have free table slots available for you to book.`;
    setReservations((prev) =>
      prev.map((r) => (r.id === resId ? { ...r, status: 'Unavailable', ownerMessage: rejectMsg } : r))
    );
    await supabase
      .from('reservations')
      .update({ status: 'Unavailable', owner_message: rejectMsg })
      .eq('id', resId);

    const notif = {
      id: `notif-${Date.now()}`,
      type: 'unavailable',
      reservationId: resId,
      title: `Tables Full · ${target.restaurantName}`,
      message: rejectMsg,
      read: false,
      createdAt: new Date().toISOString(),
    };
    setNotifications((prev) => [notif, ...prev]);
    await supabase.from('notifications').insert([
      {
        id: notif.id,
        reservation_id: resId,
        type: notif.type,
        title: notif.title,
        message: notif.message,
        read: false,
      },
    ]);

    sendBookingEmail({
      ...target,
      status: 'Unavailable (Tables Full · Check free slots in app)',
    });
    setToast(`Marked ${resId} as unavailable. Update email sent to guest.`);
  };

  const handleRebookAlternative = (originalRes, newRestaurant) => {
    const newRes = {
      id: generateDemoReservationId(),
      restaurantId: newRestaurant.id,
      restaurantName: newRestaurant.name,
      restaurantImage: newRestaurant.image,
      location: newRestaurant.location,
      cuisine: newRestaurant.cuisine,
      budgetTier: newRestaurant.budgetTier,
      distanceKm: newRestaurant.distanceKm,
      travelTime: newRestaurant.travelTime,
      routeOrigin: newRestaurant.routeOrigin,
      routeSteps: newRestaurant.routeSteps,
      date: originalRes.date,
      time: originalRes.time,
      guests: originalRes.guests,
      coverChargePerGuest: getCoverCharge(newRestaurant),
      totalAmount: getCoverCharge(newRestaurant) * Number(originalRes.guests),
      fullName: originalRes.fullName || profile.name,
      email: originalRes.email || profile.email,
      phone: originalRes.phone || profile.phone,
      specialRequest: originalRes.specialRequest || '',
      status: 'Pending',
      ownerMessage: `Rebooked request sent to ${newRestaurant.name} manager for table confirmation.`,
      createdAt: new Date().toISOString(),
    };
    handleAddReservation(newRes);
    navigate('/reservations');
  };

  const upcomingCount = useMemo(
    () => reservations.filter((r) => r.status === 'Upcoming').length,
    [reservations]
  );
  const pendingCount = useMemo(
    () => reservations.filter((r) => r.status === 'Pending').length,
    [reservations]
  );
  const notifAltTarget = useMemo(
    () => reservations.find((r) => r.id === notifAltResId) || null,
    [reservations, notifAltResId]
  );

  if (!profile.signedIn) {
    return (
      <>
        <LoginPage
          onLoginSuccess={(loggedInProfile) => {
            setProfile(loggedInProfile);
            setToast(`Welcome, ${loggedInProfile.name}!`);
            if (loggedInProfile.role === 'owner' || loggedInProfile.role === 'superadmin') {
              navigate('/admin');
            } else {
              navigate('/');
            }
          }}
        />
        {toast && (
          <div className="fixed bottom-5 right-5 z-50 bg-[#1A3C34] text-[#FAF6F0] px-5 py-3 rounded-2xl shadow-xl border border-[#FAF6F0]/15 text-sm font-medium flex items-center gap-2.5">
            <Check className="w-4 h-4 text-[#E8A587]" />
            <span>{toast}</span>
          </div>
        )}
      </>
    );
  }

  const canAccessAdmin = profile.role === 'owner' || profile.role === 'superadmin';

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF6F0] text-[#1E1E1C]">
      <Navbar
        upcomingCount={upcomingCount}
        pendingCount={pendingCount}
        favCount={favourites.length}
        profile={profile}
        onOpenProfile={() => setProfileModalOpen(true)}
        notifications={notifications}
        onMarkNotificationsRead={async () => {
          setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
          await supabase.from('notifications').update({ read: true }).eq('read', false);
        }}
        onOpenAlternativesFromNotif={(resId) => setNotifAltResId(resId)}
      />
      <main className="flex-1">
        <Routes>
          <Route
            path="/"
            element={
              <HomePage
                searchPrefs={searchPrefs}
                setSearchPrefs={setSearchPrefs}
                favourites={favourites}
                onToggleFavourite={toggleFavourite}
              />
            }
          />
          <Route
            path="/discover"
            element={
              <DiscoverPage favourites={favourites} onToggleFavourite={toggleFavourite} />
            }
          />
          <Route
            path="/restaurant/:id"
            element={
              <RestaurantDetailsPage
                favourites={favourites}
                onToggleFavourite={toggleFavourite}
                searchPrefs={searchPrefs}
              />
            }
          />
          <Route
            path="/reserve/:id"
            element={
              <ReservationFormPage profile={profile} onAddReservation={handleAddReservation} />
            }
          />
          <Route
            path="/confirmation/:reservationId"
            element={<ReservationConfirmationPage reservations={reservations} />}
          />
          <Route
            path="/reservations"
            element={
              <MyReservationsPage
                reservations={reservations}
                onCancelReservation={handleCancelReservation}
                tableSlots={tableSlots}
                onRebookAlternative={handleRebookAlternative}
              />
            }
          />
          <Route
            path="/favourites"
            element={
              <FavouritesPage favourites={favourites} onToggleFavourite={toggleFavourite} />
            }
          />
          <Route
            path="/admin"
            element={
              canAccessAdmin ? (
                <AdminDashboard
                  profile={profile}
                  reservations={reservations}
                  tableSlots={tableSlots}
                  onUpdateTableSlots={handleUpdateTableSlots}
                  onApprove={handleApproveReservation}
                  onReject={handleRejectReservation}
                />
              ) : (
                <Navigate to="/" replace />
              )
            }
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer onOpenInfoModal={setInfoModalKey} onNotify={setToast} />

      <SignInModal
        isOpen={profileModalOpen}
        profile={profile}
        setProfile={setProfile}
        onClose={() => setProfileModalOpen(false)}
        onNotify={setToast}
      />

      <AlternativeSlotsModal
        isOpen={Boolean(notifAltTarget)}
        originalReservation={notifAltTarget}
        tableSlots={tableSlots}
        onClose={() => setNotifAltResId(null)}
        onBookAlternative={(newRestaurant) => {
          handleRebookAlternative(notifAltTarget, newRestaurant);
          setNotifAltResId(null);
        }}
      />

      {infoModalKey && INFO_CONTENT[infoModalKey] && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1E1E1C]/60 backdrop-blur-sm">
          <div className="bg-[#FAF6F0] border border-[#E2D6C6] rounded-3xl max-w-md w-full p-6 sm:p-8 shadow-2xl">
            <div className="flex items-start justify-between mb-3">
              <h3 className="font-serif text-2xl text-[#1E1E1C]">
                {INFO_CONTENT[infoModalKey].title}
              </h3>
              <button
                type="button"
                onClick={() => setInfoModalKey(null)}
                aria-label="Close modal"
                className="p-1.5 rounded-full hover:bg-[#EFE7DC]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <p className="text-sm text-[#5A5751] leading-relaxed mb-6">
              {INFO_CONTENT[infoModalKey].body}
            </p>
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setInfoModalKey(null)}
                className="px-5 py-2.5 rounded-full bg-[#1A3C34] text-[#FAF6F0] text-sm font-medium"
              >
                Got It
              </button>
            </div>
          </div>
        </div>
      )}

      {toast && (
        <div className="fixed bottom-5 right-5 z-50 bg-[#1A3C34] text-[#FAF6F0] px-5 py-3 rounded-2xl shadow-xl border border-[#FAF6F0]/15 text-sm font-medium flex items-center gap-2.5">
          <Check className="w-4 h-4 text-[#E8A587]" />
          <span>{toast}</span>
        </div>
      )}
    </div>
  );
}