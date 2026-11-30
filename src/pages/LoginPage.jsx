import React, { useState } from 'react';
import {
  Utensils,
  ArrowRight,
  ShieldCheck,
  Sparkles,
  CheckCircle2,
  Mail,
  Lock,
  User,
  Phone,
  QrCode,
  MapPin,
  BellRing,
  Clock,
  KeyRound,
  UserPlus,
  Building2,
  Zap,
  Globe,
  Store,
  Crown,
} from 'lucide-react';
import { supabase } from '../utils/supabaseClient';

export default function LoginPage({ onLoginSuccess }) {
  const [portal, setPortal] = useState('guest'); // 'guest' | 'owner' | 'superadmin'
  const [subMode, setSubMode] = useState('register'); // 'register' | 'login'

  // Common fields
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');

  // Restaurant Owner specific fields
  const [restaurantName, setRestaurantName] = useState('');
  const [restaurantLocation, setRestaurantLocation] = useState('');

  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [loading, setLoading] = useState(false);

  // Interactive 3D Tilt state for Right Auth Card
  const [cardTilt, setCardTilt] = useState({
    rotateX: 0,
    rotateY: 0,
    glareX: 50,
    glareY: 50,
    active: false,
  });

  // Interactive 3D Tilt + Glare state for Left Showcase Card
  const [qrTilt, setQrTilt] = useState({
    rotateX: 0,
    rotateY: 0,
    glareX: 50,
    glareY: 50,
    active: false,
  });

  const handleCardMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((y - centerY) / centerY) * -8;
    const rotateY = ((x - centerX) / centerX) * 8;
    const glareX = (x / rect.width) * 100;
    const glareY = (y / rect.height) * 100;

    setCardTilt({ rotateX, rotateY, glareX, glareY, active: true });
  };

  const handleCardMouseLeave = () => {
    setCardTilt({ rotateX: 0, rotateY: 0, glareX: 50, glareY: 50, active: false });
  };

  const handleQrMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const rotateX = ((y - rect.height / 2) / (rect.height / 2)) * -10;
    const rotateY = ((x - rect.width / 2) / (rect.width / 2)) * 10;
    const glareX = (x / rect.width) * 100;
    const glareY = (y / rect.height) * 100;
    setQrTilt({ rotateX, rotateY, glareX, glareY, active: true });
  };

  const handleQrMouseLeave = () => {
    setQrTilt({ rotateX: 0, rotateY: 0, glareX: 50, glareY: 50, active: false });
  };

  const resetMessages = () => {
    setError('');
    setSuccessMsg('');
  };

  // 1. GUEST REGISTER
  const handleGuestRegister = async (e) => {
    e.preventDefault();
    resetMessages();
    if (!name.trim() || !email.trim() || !phone.trim() || !password.trim()) {
      setError('Please fill in all fields.');
      return;
    }
    setLoading(true);
    try {
      const { error: dbErr } = await supabase.from('users').insert([
        {
          name: name.trim(),
          email: email.trim().toLowerCase(),
          phone: phone.trim(),
          password: password.trim(),
        },
      ]);
      if (dbErr) throw dbErr;
      setSuccessMsg('Guest account created! Please sign in now.');
      setSubMode('login');
      setPassword('');
    } catch (err) {
      setError(err.message || 'Registration failed. Email might already exist.');
    } finally {
      setLoading(false);
    }
  };

  // 2. GUEST LOGIN
  const handleGuestLogin = async (e) => {
    e.preventDefault();
    resetMessages();
    if (!email.trim() || !password.trim()) {
      setError('Enter your email and password.');
      return;
    }
    setLoading(true);
    try {
      const { data, error: dbErr } = await supabase
        .from('users')
        .select('*')
        .eq('email', email.trim().toLowerCase())
        .eq('password', password.trim())
        .maybeSingle();

      if (dbErr) throw dbErr;
      if (!data) {
        setError('Invalid email or password. Please register first if you are new.');
        setLoading(false);
        return;
      }

      onLoginSuccess({
        signedIn: true,
        role: 'guest',
        restaurantId: 'all',
        name: data.name,
        email: data.email,
        phone: data.phone || '+91 98765 43210',
      });
    } catch (err) {
      setError('Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // 3. RESTAURANT OWNER REGISTER
  const handleOwnerRegister = async (e) => {
    e.preventDefault();
    resetMessages();
    if (
      !name.trim() ||
      !restaurantName.trim() ||
      !restaurantLocation.trim() ||
      !phone.trim() ||
      !email.trim() ||
      !password.trim()
    ) {
      setError('Please fill in Owner Name, Restaurant Name, Location, Phone, Email & Password.');
      return;
    }
    setLoading(true);
    try {
      const { error: dbErr } = await supabase.from('restaurant_owners').insert([
        {
          owner_name: name.trim(),
          restaurant_name: restaurantName.trim(),
          location: restaurantLocation.trim(),
          phone: phone.trim(),
          email: email.trim().toLowerCase(),
          password: password.trim(),
        },
      ]);
      if (dbErr) throw dbErr;
      setSuccessMsg(
        `Restaurant "${restaurantName.trim()}" registered! Sign in to view your orders.`
      );
      setSubMode('login');
      setPassword('');
    } catch (err) {
      setError(err.message || 'Owner registration failed. Email might already exist.');
    } finally {
      setLoading(false);
    }
  };

  // 4. RESTAURANT OWNER LOGIN
  const handleOwnerLogin = async (e) => {
    e.preventDefault();
    resetMessages();
    if (!email.trim() || !password.trim()) {
      setError('Enter your registered owner email and password.');
      return;
    }
    setLoading(true);
    try {
      const { data, error: dbErr } = await supabase
        .from('restaurant_owners')
        .select('*')
        .eq('email', email.trim().toLowerCase())
        .eq('password', password.trim())
        .maybeSingle();

      if (dbErr) throw dbErr;
      if (!data) {
        setError('Invalid owner credentials. Please register your restaurant first.');
        setLoading(false);
        return;
      }

      onLoginSuccess({
        signedIn: true,
        role: 'owner',
        restaurantId: data.id,
        restaurantName: data.restaurant_name,
        location: data.location,
        name: data.owner_name,
        email: data.email,
        phone: data.phone,
      });
    } catch (err) {
      setError('Owner login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // 5. SUPER ADMIN LOGIN
  const handleSuperAdminLogin = (e) => {
    e.preventDefault();
    resetMessages();
    if (
      email.trim().toLowerCase() === 'superadmin@tablereservation.com' &&
      password === 'super123'
    ) {
      onLoginSuccess({
        signedIn: true,
        role: 'superadmin',
        restaurantId: 'all',
        restaurantName: 'All Restaurants (Super Admin)',
        name: 'Super Admin',
        email: 'superadmin@tablereservation.com',
        phone: '+91 98765 43210',
      });
    } else {
      setError('Use superadmin@tablereservation.com / super123 or click Quick Access below.');
    }
  };

  const handleFormSubmit = (e) => {
    if (portal === 'guest') {
      return subMode === 'register' ? handleGuestRegister(e) : handleGuestLogin(e);
    }
    if (portal === 'owner') {
      return subMode === 'register' ? handleOwnerRegister(e) : handleOwnerLogin(e);
    }
    return handleSuperAdminLogin(e);
  };

  const ModeIcon =
    portal === 'superadmin'
      ? Crown
      : portal === 'owner'
      ? Building2
      : subMode === 'register'
      ? UserPlus
      : KeyRound;

  const isOwnerRegister = portal === 'owner' && subMode === 'register';

  return (
    <div className="min-h-screen lg:h-screen lg:overflow-hidden flex bg-[#F4EEE4] selection:bg-[#1A3C34] selection:text-[#FAF6F0]">
      {/* Left Side: Interactive 3D Depth Hospitality Showcase (Struck / Locked Viewport) */}
      <div className="hidden lg:flex lg:w-[52%] lg:h-screen relative overflow-hidden bg-[#0B1E19] text-[#FAF6F0] flex-col justify-between p-9 xl:p-11 shrink-0">
        <img
          src="https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=1400&q=80"
          alt="Luxury restaurant interior"
          className="absolute inset-0 w-full h-full object-cover opacity-20 scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[#0B1E19]/95 via-[#133129]/88 to-[#081612]/95" />

        <div
          className="absolute inset-0 opacity-[0.14] pointer-events-none"
          style={{
            backgroundImage: 'radial-gradient(#E8A587 0.75px, transparent 0.75px)',
            backgroundSize: '28px 28px',
          }}
        />

        <div className="absolute -top-28 -left-24 w-[420px] h-[420px] rounded-full bg-[#E8A587]/18 blur-3xl pointer-events-none" />
        <div className="absolute top-1/2 -right-28 w-96 h-96 rounded-full bg-emerald-400/12 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-28 left-1/4 w-80 h-80 rounded-full bg-[#C45C3E]/15 blur-3xl pointer-events-none" />

        {/* Brand Header */}
        <div className="relative z-10 flex items-center justify-between">
          <div className="flex items-center gap-3.5 group cursor-pointer">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-[#F2B99E] via-[#D97959] to-[#B54B2D] group-hover:from-emerald-400 group-hover:via-emerald-500 group-hover:to-emerald-700 text-[#0B1E19] group-hover:text-white flex items-center justify-center shadow-[0_12px_28px_rgba(196,92,62,0.45),inset_0_1px_1px_rgba(255,255,255,0.5)] group-hover:shadow-[0_12px_32px_rgba(16,185,129,0.55),inset_0_1px_1px_rgba(255,255,255,0.6)] border border-white/25 transition-all duration-300 group-hover:scale-110 group-hover:rotate-6">
              <Utensils className="w-5 h-5 transition-transform duration-300 group-hover:scale-110" />
            </div>
            <div>
              <span className="font-serif text-2xl tracking-tight block leading-none text-white group-hover:text-emerald-300 transition-colors duration-300">
                Table Reservation
              </span>
              <span className="text-[10px] uppercase tracking-[0.22em] text-[#E8A587] group-hover:text-emerald-400 font-bold transition-colors duration-300">
                Live Dining Platform
              </span>
            </div>
          </div>

          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/[0.06] backdrop-blur-md border border-white/10 text-[11px] font-medium text-[#E8A587]">
            <QrCode className="w-3.5 h-3.5" />
            <span>QR E-Tickets</span>
          </div>
        </div>

        {/* Center Hero + Interactive 3D Multi-Layer Card */}
        <div className="relative z-10 my-auto py-4 space-y-5">
          <div className="max-w-lg space-y-2.5">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-gradient-to-r from-white/10 to-white/5 backdrop-blur-md border border-white/15 text-xs font-semibold text-[#E8A587] shadow-[inset_0_1px_0_rgba(255,255,255,0.15)]">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Real-Time Table Discovery &amp; QR Passes</span>
            </div>
            <h1 className="font-serif text-4xl xl:text-[50px] leading-[1.06] tracking-tight text-white">
              Dine without waiting.{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#F2B99E] to-[#E8A587] italic">
                Manage with ease.
              </span>
            </h1>
            <p className="text-xs xl:text-sm text-[#FAF6F0]/75 leading-relaxed max-w-md">
              Discover real restaurants across any Indian city, reserve your table in seconds, and receive instant QR e-tickets straight to your inbox.
            </p>
          </div>

          {/* Interactive 3D Tilting Platform Card */}
          <div
            className="relative max-w-[460px]"
            style={{ perspective: '1100px' }}
            onMouseMove={handleQrMouseMove}
            onMouseLeave={handleQrMouseLeave}
          >
            <div
              className="absolute inset-0 translate-x-3 translate-y-3 rounded-[1.75rem] bg-gradient-to-br from-[#E8A587]/25 via-[#1A3C34]/30 to-transparent border border-white/10 pointer-events-none transition-transform duration-300"
              style={{
                transform: qrTilt.active
                  ? `translate(14px, 14px) rotateX(${qrTilt.rotateX * 0.5}deg) rotateY(${qrTilt.rotateY * 0.5}deg)`
                  : 'translate(10px, 10px)',
              }}
            />

            <div
              className="relative rounded-[1.75rem] bg-gradient-to-br from-white/[0.14] via-white/[0.08] to-white/[0.04] backdrop-blur-2xl border border-white/20 overflow-hidden"
              style={{
                transform: `rotateX(${qrTilt.rotateX}deg) rotateY(${qrTilt.rotateY}deg) scale(${
                  qrTilt.active ? 1.02 : 1
                })`,
                transformStyle: 'preserve-3d',
                transition: qrTilt.active
                  ? 'transform 0.08s ease-out'
                  : 'transform 0.55s cubic-bezier(0.23, 1, 0.32, 1)',
                boxShadow: qrTilt.active
                  ? `${-qrTilt.rotateY * 2}px ${qrTilt.rotateX * 2 + 28}px 60px -12px rgba(0,0,0,0.75), inset 0 1px 1px rgba(255,255,255,0.25)`
                  : '0 25px 55px -12px rgba(0,0,0,0.65), inset 0 1px 1px rgba(255,255,255,0.2)',
              }}
            >
              <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-[#E8A587]/80 to-transparent" />
              <div
                className="pointer-events-none absolute inset-0 transition-opacity duration-300"
                style={{
                  opacity: qrTilt.active ? 1 : 0,
                  background: `radial-gradient(circle 260px at ${qrTilt.glareX}% ${qrTilt.glareY}%, rgba(232, 165, 135, 0.24), transparent 70%)`,
                }}
              />

              <div className="relative p-5" style={{ transformStyle: 'preserve-3d' }}>
                <div
                  className="flex items-center justify-between border-b border-white/15 pb-3"
                  style={{ transform: 'translateZ(24px)' }}
                >
                  <div>
                    <span className="text-[10px] uppercase tracking-[0.2em] text-[#E8A587] font-bold">
                      Smart Dining Ecosystem
                    </span>
                    <h3 className="font-serif text-lg text-white mt-0.5">
                      Guest · Owner · Super Admin
                    </h3>
                  </div>
                  <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#E8A587]/15 border border-[#E8A587]/30 text-[#E8A587] text-[11px] font-semibold">
                    Instant Pass
                  </span>
                </div>

                <div className="flex items-center justify-between pt-3.5 gap-4">
                  <div
                    className="space-y-2 text-xs text-[#FAF6F0]/90"
                    style={{ transform: 'translateZ(18px)' }}
                  >
                    <div className="flex items-center gap-2.5">
                      <div className="w-6 h-6 rounded-lg bg-[#E8A587]/15 border border-[#E8A587]/30 flex items-center justify-center shrink-0">
                        <MapPin className="w-3.5 h-3.5 text-[#E8A587]" />
                      </div>
                      <span>Real City-Wide Restaurant Discovery</span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <div className="w-6 h-6 rounded-lg bg-[#E8A587]/15 border border-[#E8A587]/30 flex items-center justify-center shrink-0">
                        <BellRing className="w-3.5 h-3.5 text-[#E8A587]" />
                      </div>
                      <span>Live Owner &amp; Super Admin Approval Sync</span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <div className="w-6 h-6 rounded-lg bg-[#E8A587]/15 border border-[#E8A587]/30 flex items-center justify-center shrink-0">
                        <Clock className="w-3.5 h-3.5 text-[#E8A587]" />
                      </div>
                      <span>Instant Email &amp; Entry QR E-Ticket</span>
                    </div>
                  </div>

                  <div
                    className="w-[70px] h-[70px] rounded-2xl bg-gradient-to-b from-[#FFFFFF] to-[#F2E9DC] text-[#0E231E] flex flex-col items-center justify-center shadow-[0_14px_28px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,1)] border border-white shrink-0"
                    style={{ transform: 'translateZ(44px)' }}
                  >
                    <QrCode className="w-8 h-8" />
                    <span className="text-[8px] font-extrabold tracking-widest uppercase mt-0.5 text-[#1A3C34]">
                      QR Pass
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-2xl bg-white/[0.06] backdrop-blur-md border border-white/10 text-xs text-[#FAF6F0]/85 shadow-lg">
              <Globe className="w-3.5 h-3.5 text-[#E8A587]" />
              <span>All Indian Cities</span>
            </div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-2xl bg-white/[0.06] backdrop-blur-md border border-white/10 text-xs text-[#FAF6F0]/85 shadow-lg">
              <Zap className="w-3.5 h-3.5 text-[#E8A587]" />
              <span>Zero-Refresh Sync</span>
            </div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-2xl bg-white/[0.06] backdrop-blur-md border border-white/10 text-xs text-[#FAF6F0]/85 shadow-lg">
              <ShieldCheck className="w-3.5 h-3.5 text-[#E8A587]" />
              <span>Owner &amp; Super Admin</span>
            </div>
          </div>
        </div>

        <div className="relative z-10 flex items-center justify-between text-xs text-[#FAF6F0]/55 border-t border-white/10 pt-4">
          <span>© {new Date().getFullYear()} Table Reservation</span>
          <span>Live City-Wide Dining Network</span>
        </div>
      </div>

      {/* Right Side: Struck Viewport 3D Auth Panel (No Scrolling) */}
      <div className="w-full lg:w-[48%] lg:h-screen lg:overflow-hidden relative flex items-center justify-center p-4 sm:p-6 overflow-hidden bg-gradient-to-br from-[#FAF6F0] via-[#F4ECE1] to-[#EDE2D3]">
        <div
          className="absolute inset-0 opacity-[0.35] pointer-events-none"
          style={{
            backgroundImage: 'radial-gradient(#C45C3E 0.6px, transparent 0.6px)',
            backgroundSize: '24px 24px',
          }}
        />
        <div className="absolute -top-20 -right-20 w-80 h-80 rounded-full bg-[#E8A587]/35 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -left-16 w-80 h-80 rounded-full bg-[#1A3C34]/15 blur-3xl pointer-events-none" />

        {/* 3D Perspective Stage */}
        <div
          className="relative w-full max-w-[455px]"
          style={{ perspective: '1200px' }}
          onMouseMove={handleCardMouseMove}
          onMouseLeave={handleCardMouseLeave}
        >
          <div
            className="relative bg-white/95 backdrop-blur-xl rounded-[2.2rem] border border-white ring-1 ring-[#E2D6C6]/90"
            style={{
              transform: `rotateX(${cardTilt.rotateX}deg) rotateY(${cardTilt.rotateY}deg) scale(${
                cardTilt.active ? 1.015 : 1
              })`,
              transformStyle: 'preserve-3d',
              transition: cardTilt.active
                ? 'transform 0.08s ease-out'
                : 'transform 0.55s cubic-bezier(0.23, 1, 0.32, 1)',
              boxShadow: cardTilt.active
                ? `${-cardTilt.rotateY * 2.5}px ${cardTilt.rotateX * 2.5 + 32}px 70px -15px rgba(14,35,30,0.28), 0 10px 25px -5px rgba(196,92,62,0.12)`
                : '0 30px 70px -15px rgba(14,35,30,0.22), 0 8px 24px -6px rgba(14,35,30,0.08)',
            }}
          >
            <div
              className="pointer-events-none absolute inset-0 rounded-[2.2rem] transition-opacity duration-300"
              style={{
                opacity: cardTilt.active ? 1 : 0,
                background: `radial-gradient(circle 320px at ${cardTilt.glareX}% ${cardTilt.glareY}%, rgba(232, 165, 135, 0.22), transparent 70%)`,
              }}
            />

            <div className="h-2 w-full rounded-t-[2.2rem] bg-gradient-to-r from-[#122B25] via-[#C45C3E] to-[#E8A587]" />

            <div
              className={isOwnerRegister ? 'relative p-5 sm:p-6' : 'relative p-6 sm:p-7'}
              style={{ transformStyle: 'preserve-3d' }}
            >
              {/* Mobile Brand */}
              <div className="flex items-center gap-3 mb-4 lg:hidden">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#1A3C34] to-[#0E231E] text-[#FAF6F0] flex items-center justify-center shadow-md">
                  <Utensils className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="font-serif text-2xl text-[#1E1E1C] leading-none">
                    Table Reservation
                  </h2>
                  <p className="text-[11px] uppercase tracking-wider text-[#5A5751]">
                    Live Dining Platform
                  </p>
                </div>
              </div>

              {/* Header */}
              <div className={`flex items-start justify-between gap-4 ${isOwnerRegister ? 'mb-3' : 'mb-4'}`}>
                <div style={{ transform: 'translateZ(24px)' }}>
                  <span className="inline-block text-[10px] font-bold uppercase tracking-[0.18em] text-[#C45C3E] mb-0.5">
                    {portal === 'guest'
                      ? 'Guest Dining Portal'
                      : portal === 'owner'
                      ? 'Restaurant Partner'
                      : 'Master Control'}
                  </span>
                  <h2 className={`font-serif ${isOwnerRegister ? 'text-2xl sm:text-3xl' : 'text-3xl'} text-[#122B25] tracking-tight leading-tight`}>
                    {portal === 'superadmin'
                      ? 'Super Admin'
                      : portal === 'owner'
                      ? subMode === 'register'
                        ? 'Register Restaurant'
                        : 'Owner Login'
                      : subMode === 'register'
                      ? 'Create account'
                      : 'Welcome back'}
                  </h2>
                  <p className="text-xs text-[#5A5751] mt-0.5">
                    {portal === 'superadmin'
                      ? 'Monitor & approve bookings across all restaurants.'
                      : portal === 'owner'
                      ? subMode === 'register'
                        ? 'Add your restaurant details to receive live orders.'
                        : 'Sign in to check your restaurant orders & approvals.'
                      : subMode === 'register'
                      ? 'Book real tables & get instant QR passes.'
                      : 'Sign in with your registered email.'}
                  </p>
                </div>

                <div
                  className="w-11 h-11 rounded-2xl bg-gradient-to-br from-[#1F493F] to-[#0E231E] text-[#E8A587] flex items-center justify-center shadow-[0_14px_26px_-4px_rgba(18,43,37,0.5)] border border-white/25 shrink-0"
                  style={{ transform: 'translateZ(42px)' }}
                >
                  <ModeIcon className="w-5 h-5" />
                </div>
              </div>

              {/* 3D Inset Portal Switcher: Guest | Restaurant Owner | Super Admin */}
              <div
                className={`grid grid-cols-3 bg-[#EFE7DC]/90 p-1 rounded-2xl ${isOwnerRegister ? 'mb-2.5' : 'mb-3.5'} shadow-[inset_0_2px_6px_rgba(0,0,0,0.08)] border border-[#E2D6C6]/60`}
                style={{ transform: 'translateZ(16px)' }}
              >
                {[
                  { id: 'guest', label: 'Guest' },
                  { id: 'owner', label: 'Owner' },
                  { id: 'superadmin', label: 'Super Admin' },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => {
                      setPortal(tab.id);
                      if (tab.id === 'superadmin') setSubMode('login');
                      resetMessages();
                    }}
                    className={`py-2 rounded-xl text-xs font-semibold transition-all duration-200 cursor-pointer ${
                      portal === tab.id
                        ? 'bg-gradient-to-b from-[#1F493F] to-[#122B25] text-[#FAF6F0] shadow-[0_6px_14px_-2px_rgba(18,43,37,0.4),inset_0_1px_0_rgba(255,255,255,0.2)]'
                        : 'text-[#5A5751] hover:text-[#122B25]'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {/* Sub-mode Toggle (Register vs Sign In) for Guest & Owner */}
              {portal !== 'superadmin' && (
                <div className={`flex items-center justify-center gap-2 ${isOwnerRegister ? 'mb-3' : 'mb-4'} text-xs`}>
                  <button
                    type="button"
                    onClick={() => {
                      setSubMode('register');
                      resetMessages();
                    }}
                    className={`px-3.5 py-1 rounded-full font-semibold transition cursor-pointer ${
                      subMode === 'register'
                        ? 'bg-[#C45C3E]/15 text-[#C45C3E] border border-[#C45C3E]/30'
                        : 'text-[#7A756E] hover:text-[#122B25]'
                    }`}
                  >
                    {portal === 'owner' ? 'New Restaurant' : 'New Guest'}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setSubMode('login');
                      resetMessages();
                    }}
                    className={`px-3.5 py-1 rounded-full font-semibold transition cursor-pointer ${
                      subMode === 'login'
                        ? 'bg-[#C45C3E]/15 text-[#C45C3E] border border-[#C45C3E]/30'
                        : 'text-[#7A756E] hover:text-[#122B25]'
                    }`}
                  >
                    Sign In
                  </button>
                </div>
              )}

              {error && (
                <div className="mb-3 p-2.5 rounded-2xl bg-red-50 border border-red-200 text-red-700 text-xs font-medium">
                  {error}
                </div>
              )}
              {successMsg && (
                <div className="mb-3 p-2.5 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-medium flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>{successMsg}</span>
                </div>
              )}

              {/* Forms */}
              <form
                onSubmit={handleFormSubmit}
                className={isOwnerRegister ? 'space-y-2.5' : 'space-y-3.5'}
                style={{ transform: 'translateZ(18px)' }}
              >
                {/* Name field (Guest Register or Owner Register) */}
                {portal !== 'superadmin' && subMode === 'register' && (
                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-[0.14em] text-[#5A5751] mb-1">
                      {portal === 'owner' ? 'Owner Name' : 'Full Name'}
                    </label>
                    <div className="relative group">
                      <User className="w-4 h-4 text-[#8A837A] group-focus-within:text-[#C45C3E] transition absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder={portal === 'owner' ? 'e.g. Ramesh Reddy' : 'e.g. Karthik Kumar'}
                        className={`w-full pl-10 pr-4 ${
                          isOwnerRegister ? 'py-2' : 'py-2.5'
                        } rounded-2xl bg-[#FAF6F0] border border-[#E2D6C6] text-sm text-[#1E1E1C] shadow-[inset_0_2px_4px_rgba(0,0,0,0.04)] focus:outline-none focus:bg-white focus:border-[#1A3C34] focus:ring-4 focus:ring-[#1A3C34]/10 transition`}
                      />
                    </div>
                  </div>
                )}

                {/* Restaurant Name & Location (Owner Register only) */}
                {portal === 'owner' && subMode === 'register' && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[10px] font-bold uppercase tracking-[0.14em] text-[#5A5751] mb-1">
                        Restaurant Name
                      </label>
                      <div className="relative group">
                        <Store className="w-4 h-4 text-[#8A837A] group-focus-within:text-[#C45C3E] transition absolute left-3.5 top-1/2 -translate-y-1/2" />
                        <input
                          type="text"
                          value={restaurantName}
                          onChange={(e) => setRestaurantName(e.target.value)}
                          placeholder="e.g. Shanbhag"
                          className="w-full pl-10 pr-3 py-2 rounded-2xl bg-[#FAF6F0] border border-[#E2D6C6] text-sm text-[#1E1E1C] shadow-[inset_0_2px_4px_rgba(0,0,0,0.04)] focus:outline-none focus:bg-white focus:border-[#1A3C34] focus:ring-4 focus:ring-[#1A3C34]/10 transition"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold uppercase tracking-[0.14em] text-[#5A5751] mb-1">
                        Location / City
                      </label>
                      <div className="relative group">
                        <MapPin className="w-4 h-4 text-[#8A837A] group-focus-within:text-[#C45C3E] transition absolute left-3.5 top-1/2 -translate-y-1/2" />
                        <input
                          type="text"
                          value={restaurantLocation}
                          onChange={(e) => setRestaurantLocation(e.target.value)}
                          placeholder="e.g. Hyderabad"
                          className="w-full pl-10 pr-3 py-2 rounded-2xl bg-[#FAF6F0] border border-[#E2D6C6] text-sm text-[#1E1E1C] shadow-[inset_0_2px_4px_rgba(0,0,0,0.04)] focus:outline-none focus:bg-white focus:border-[#1A3C34] focus:ring-4 focus:ring-[#1A3C34]/10 transition"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {/* Phone Number (Guest Register or Owner Register) */}
                {portal !== 'superadmin' && subMode === 'register' && (
                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-[0.14em] text-[#5A5751] mb-1">
                      Phone Number
                    </label>
                    <div className="relative group">
                      <Phone className="w-4 h-4 text-[#8A837A] group-focus-within:text-[#C45C3E] transition absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 98765 43210"
                        className={`w-full pl-10 pr-4 ${
                          isOwnerRegister ? 'py-2' : 'py-2.5'
                        } rounded-2xl bg-[#FAF6F0] border border-[#E2D6C6] text-sm text-[#1E1E1C] shadow-[inset_0_2px_4px_rgba(0,0,0,0.04)] focus:outline-none focus:bg-white focus:border-[#1A3C34] focus:ring-4 focus:ring-[#1A3C34]/10 transition`}
                      />
                    </div>
                  </div>
                )}

                {/* Email */}
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-[0.14em] text-[#5A5751] mb-1">
                    Email Address
                  </label>
                  <div className="relative group">
                    <Mail className="w-4 h-4 text-[#8A837A] group-focus-within:text-[#C45C3E] transition absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder={
                        portal === 'superadmin'
                          ? 'superadmin@tablereservation.com'
                          : portal === 'owner'
                          ? 'owner@restaurant.com'
                          : 'you@gmail.com'
                      }
                      className={`w-full pl-10 pr-4 ${
                        isOwnerRegister ? 'py-2' : 'py-2.5'
                      } rounded-2xl bg-[#FAF6F0] border border-[#E2D6C6] text-sm text-[#1E1E1C] shadow-[inset_0_2px_4px_rgba(0,0,0,0.04)] focus:outline-none focus:bg-white focus:border-[#1A3C34] focus:ring-4 focus:ring-[#1A3C34]/10 transition`}
                    />
                  </div>
                </div>

                {/* Password */}
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-[0.14em] text-[#5A5751] mb-1">
                    Password
                  </label>
                  <div className="relative group">
                    <Lock className="w-4 h-4 text-[#8A837A] group-focus-within:text-[#C45C3E] transition absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••"
                      className={`w-full pl-10 pr-4 ${
                        isOwnerRegister ? 'py-2' : 'py-2.5'
                      } rounded-2xl bg-[#FAF6F0] border border-[#E2D6C6] text-sm text-[#1E1E1C] shadow-[inset_0_2px_4px_rgba(0,0,0,0.04)] focus:outline-none focus:bg-white focus:border-[#1A3C34] focus:ring-4 focus:ring-[#1A3C34]/10 transition`}
                    />
                  </div>
                </div>

                {/* 3D Tactile Primary Button */}
                <button
                  type="submit"
                  disabled={loading}
                  style={{ transform: 'translateZ(30px)' }}
                  className={`w-full ${
                    isOwnerRegister ? 'mt-1.5 py-3' : 'mt-2 py-3.5'
                  } rounded-2xl bg-gradient-to-b from-[#235247] via-[#1A3C34] to-[#112822] hover:from-[#295E52] hover:to-[#15312A] text-[#FAF6F0] text-sm font-semibold shadow-[0_14px_26px_-6px_rgba(18,43,37,0.6),inset_0_1px_0_rgba(255,255,255,0.25)] active:translate-y-0.5 transition-all duration-150 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60`}
                >
                  <span>
                    {loading
                      ? 'Please wait...'
                      : portal === 'superadmin'
                      ? 'Open Super Admin Panel'
                      : portal === 'owner'
                      ? subMode === 'register'
                        ? 'Register Restaurant'
                        : 'Open Owner Dashboard'
                      : subMode === 'register'
                      ? 'Create Account & Continue'
                      : 'Sign In as Guest'}
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>

              {/* Quick Super Admin Access */}
              {portal === 'superadmin' && (
                <button
                  type="button"
                  onClick={() =>
                    onLoginSuccess({
                      signedIn: true,
                      role: 'superadmin',
                      restaurantId: 'all',
                      restaurantName: 'All Restaurants (Super Admin)',
                      name: 'Super Admin',
                      email: 'superadmin@tablereservation.com',
                      phone: '+91 98765 43210',
                    })
                  }
                  className="w-full mt-3 py-2.5 rounded-2xl bg-[#FAF6F0] hover:bg-[#EFE7DC] border border-[#E2D6C6] text-[#1A3C34] text-xs font-semibold shadow-sm flex items-center justify-center gap-1.5 transition cursor-pointer"
                >
                  <Crown className="w-4 h-4 text-[#C45C3E]" />
                  <span>Quick Super Admin Access</span>
                </button>
              )}

              {/* Bottom Trust Strip */}
              <div
                className={`${
                  isOwnerRegister ? 'mt-3.5 pt-3' : 'mt-5 pt-4'
                } border-t border-[#EFE7DC] flex items-center justify-between text-[11px] text-[#7A756E]`}
              >
                <span className="flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#1A3C34]" />
                  Role-Based Access
                </span>
                <span className="flex items-center gap-1.5">
                  <QrCode className="w-3.5 h-3.5 text-[#C45C3E]" />
                  Instant QR Passes
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}