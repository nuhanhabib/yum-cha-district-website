import site from "./site";

// Current day + hour in Dhaka, regardless of the visitor's timezone
function dhakaNow(date = new Date()) {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: site.timezone,
    weekday: "short",
    hour: "numeric",
    minute: "numeric",
    hourCycle: "h23",
  }).formatToParts(date);
  const get = (t) => parts.find((p) => p.type === t)?.value;
  const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  return { day: days.indexOf(get("weekday")), hour: Number(get("hour")) + Number(get("minute")) / 60 };
}

const fmt = (h) => {
  const hr = Math.floor(h) % 12 || 12;
  return `${hr} ${h >= 12 && h < 24 ? "PM" : "AM"}`;
};

export function openStatus(date = new Date()) {
  const { day, hour } = dhakaNow(date);
  const today = site.schedule[day] || site.schedule.default;

  if (hour >= today.open && hour < today.close) {
    const closingSoon = today.close - hour <= 1;
    return { open: true, label: closingSoon ? `Closing soon · ${fmt(today.close)}` : `Open now · until ${fmt(today.close)}` };
  }
  if (hour < today.open) return { open: false, label: `Opens today at ${fmt(today.open)}` };

  const tomorrow = site.schedule[(day + 1) % 7] || site.schedule.default;
  return { open: false, label: `Closed · opens ${fmt(tomorrow.open)} tomorrow` };
}
