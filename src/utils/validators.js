export function getTodayISO() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function getOffsetDateISO(daysOffset) {
  const d = new Date();
  d.setDate(d.getDate() + daysOffset);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function formatDisplayDate(iso) {
  if (!iso) return 'Select date';
  const parts = iso.split('-');
  if (parts.length !== 3) return iso;
  const d = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
  if (isNaN(d.getTime())) return iso;
  return d.toLocaleDateString('en-IN', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export function formatINR(amount) {
  return `₹${Number(amount || 0).toLocaleString('en-IN')}`;
}

export function getCoverCharge(restaurant) {
  if (restaurant && typeof restaurant.coverChargePerGuest === 'number') {
    return restaurant.coverChargePerGuest;
  }
  if (restaurant?.budgetTier === 'Luxury') return 750;
  if (restaurant?.budgetTier === 'Pocket-Friendly') return 150;
  return 300;
}

export function generateDemoReservationId() {
  return `TR-${Math.floor(10000 + Math.random() * 89999)}`;
}

export function validateBookingFields(form) {
  const errors = {};
  if (!form.fullName || form.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name (at least 2 characters).';
  }
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (!form.email || !emailRegex.test(form.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }
  const digits = (form.phone || '').replace(/\D/g, '');
  if (digits.length < 10 || digits.length > 15) {
    errors.phone = 'Please enter a valid phone number (10–15 digits).';
  }
  if (!form.date || form.date < getTodayISO()) {
    errors.date = 'Please choose today or an upcoming date.';
  }
  if (!form.time) {
    errors.time = 'Please select an available demo time slot.';
  }
  const g = Number(form.guests);
  if (!g || g < 1 || g > 12) {
    errors.guests = 'Guest count must be between 1 and 12.';
  }
  return errors;
}
