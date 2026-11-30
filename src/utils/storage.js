export const STORAGE_KEYS = {
  FAVOURITES: 'tr_demo_favourites_v1',
  RESERVATIONS: 'tr_demo_reservations_v1',
  PREFS: 'tr_demo_search_prefs_v1',
  PROFILE: 'tr_demo_profile_v1',
  USERS: 'tr_demo_users_v1',
  TABLE_SLOTS: 'tr_demo_table_slots_v1',
  NOTIFICATIONS: 'tr_demo_notifications_v1',
};

export function safeReadStorage(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return parsed !== null && parsed !== undefined ? parsed : fallback;
  } catch {
    return fallback;
  }
}

export function safeWriteStorage(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage write errors in private/restricted browsers
  }
}