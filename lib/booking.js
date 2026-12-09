// Booking rules shared by the form (browser) and the server action.
import site from "./site";

export const MAX_GUESTS = 20; // bigger groups are asked to call
export const DAYS_AHEAD = 30;
const SLOT_MINUTES = 30;
const LAST_SEATING = 22; // kitchen closes 10:30 PM, last table at 10 PM
const LEAD_MINUTES = 30; // can't book a slot starting in less than 30 min

// "YYYY-MM-DD" and minutes-since-midnight for right now in Dhaka
export function dhakaToday(now = new Date()) {
  const date = new Intl.DateTimeFormat("en-CA", { timeZone: site.timezone }).format(now);
  const [h, m] = new Intl.DateTimeFormat("en-GB", { timeZone: site.timezone, hour: "2-digit", minute: "2-digit", hourCycle: "h23" })
    .format(now)
    .split(":")
    .map(Number);
  return { date, minutes: h * 60 + m };
}

function addDays(iso, n) {
  const d = new Date(`${iso}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
}

const weekday = (iso) => new Date(`${iso}T00:00:00Z`).getUTCDay();

/** The next DAYS_AHEAD days, as { iso, label, sub } for the date picker. */
export function bookableDates(now = new Date()) {
  const { date: today } = dhakaToday(now);
  return Array.from({ length: DAYS_AHEAD }, (_, i) => {
    const iso = addDays(today, i);
    const d = new Date(`${iso}T00:00:00Z`);
    return {
      iso,
      label: i === 0 ? "Today" : i === 1 ? "Tomorrow" : d.toLocaleDateString("en-GB", { weekday: "short", timeZone: "UTC" }),
      sub: d.toLocaleDateString("en-GB", { day: "numeric", month: "short", timeZone: "UTC" }),
    };
  }).filter((d) => slotsFor(d.iso, now).length > 0);
}

/** Free time slots ("HH:MM") for a date, respecting opening hours and lead time. */
export function slotsFor(iso, now = new Date()) {
  const hours = site.schedule[weekday(iso)] || site.schedule.default;
  const { date: today, minutes: nowMin } = dhakaToday(now);
  const out = [];
  for (let m = hours.open * 60; m <= LAST_SEATING * 60; m += SLOT_MINUTES) {
    if (iso === today && m < nowMin + LEAD_MINUTES) continue;
    out.push(`${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`);
  }
  return out;
}

export function formatTime(hhmm) {
  const [h, m] = hhmm.split(":").map(Number);
  return `${h % 12 || 12}:${String(m).padStart(2, "0")} ${h >= 12 ? "PM" : "AM"}`;
}

export function formatDate(iso) {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", timeZone: "UTC" });
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_RE = /^\+?[0-9][0-9\s-]{6,18}$/;

/** Returns { data, errors }. Used on the server; the form shows the same messages. */
export function validateBooking(input, now = new Date()) {
  const data = {
    name: String(input.name || "").trim().slice(0, 80),
    phone: String(input.phone || "").trim(),
    email: String(input.email || "").trim().toLowerCase(),
    guests: parseInt(input.guests, 10),
    branch: String(input.branch || ""),
    date: String(input.date || ""),
    time: String(input.time || ""),
  };
  const errors = {};

  if (data.name.length < 2) errors.name = "Please tell us your name.";
  if (!data.phone && !data.email) errors.contact = "Add a phone number or an email so we can confirm.";
  if (data.phone && !PHONE_RE.test(data.phone)) errors.phone = "That phone number doesn't look right.";
  if (data.email && !EMAIL_RE.test(data.email)) errors.email = "That email doesn't look right.";
  if (!Number.isInteger(data.guests) || data.guests < 1) errors.guests = "How many people?";
  else if (data.guests > MAX_GUESTS) errors.guests = `For more than ${MAX_GUESTS} guests, please call us.`;
  if (!site.branches.some((b) => b.id === data.branch)) errors.branch = "Pick a branch.";
  if (!bookableDates(now).some((d) => d.iso === data.date)) errors.date = "Pick a date.";
  else if (!slotsFor(data.date, now).includes(data.time)) errors.time = "Pick an available time.";

  return { data, errors };
}
