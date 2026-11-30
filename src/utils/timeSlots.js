// Converts 24h minutes (e.g. 540 = 9:00 AM, 1440 = 12:00 AM) to readable 12-hour format
export function formatMinutesTo12Hour(totalMinutes) {
  const normalized = totalMinutes % (24 * 60);
  const hours24 = Math.floor(normalized / 60);
  const mins = normalized % 60;
  const period = hours24 >= 12 ? 'PM' : 'AM';
  const hours12 = hours24 % 12 === 0 ? 12 : hours24 % 12;
  const paddedMins = mins < 10 ? `0${mins}` : `${mins}`;
  return `${hours12}:${paddedMins} ${period}`;
}

// Parses OpenStreetMap / Google-style opening hours (e.g. "09:00-23:00" or "11:00-24:00")
// Defaults to 9:00 AM – 12:00 AM if not provided
export function parseOpeningHours(openingHoursStr) {
  let openMinutes = 9 * 60; // 9:00 AM
  let closeMinutes = 24 * 60; // 12:00 AM (Midnight)

  if (typeof openingHoursStr === 'string' && openingHoursStr.trim()) {
    if (openingHoursStr.includes('24/7')) {
      return {
        openMinutes: 0,
        closeMinutes: 23 * 60 + 30,
        label: 'Open 24 Hours',
      };
    }

    const match = openingHoursStr.match(/(\d{1,2}):(\d{2})\s*-\s*(\d{1,2}):(\d{2})/);
    if (match) {
      const startH = parseInt(match[1], 10);
      const startM = parseInt(match[2], 10);
      const endH = parseInt(match[3], 10);
      const endM = parseInt(match[4], 10);

      openMinutes = startH * 60 + startM;
      closeMinutes = endH === 0 && endM === 0 ? 24 * 60 : endH * 60 + endM;
      if (closeMinutes <= openMinutes) {
        closeMinutes = 24 * 60;
      }
    }
  }

  return {
    openMinutes,
    closeMinutes,
    label: `${formatMinutesTo12Hour(openMinutes)} – ${formatMinutesTo12Hour(closeMinutes)}`,
  };
}

// Generates 30-min interval slots between open and close times
export function generateTimeSlots(openingHoursStr, stepMinutes = 30) {
  const { openMinutes, closeMinutes, label } = parseOpeningHours(openingHoursStr);
  const slots = [];

  for (let m = openMinutes; m <= closeMinutes; m += stepMinutes) {
    slots.push({
      label: formatMinutesTo12Hour(m),
      minutes: m,
    });
  }

  return { slots, hoursLabel: label };
}

// Groups slots into Morning, Afternoon, and Evening/Night for a clean booking UI
export function getGroupedTimeSlots(openingHoursStr) {
  const { slots, hoursLabel } = generateTimeSlots(openingHoursStr, 30);

  const groups = {
    Morning: slots.filter((s) => s.minutes < 12 * 60).map((s) => s.label),
    Afternoon: slots.filter((s) => s.minutes >= 12 * 60 && s.minutes < 17 * 60).map((s) => s.label),
    'Evening & Night': slots.filter((s) => s.minutes >= 17 * 60).map((s) => s.label),
  };

  return { groups, allSlots: slots.map((s) => s.label), hoursLabel };
}