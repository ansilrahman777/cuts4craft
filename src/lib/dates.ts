import type { InvEvent } from "./templates";

/** Parses "YYYY-MM-DD" + "HH:MM" as a floating local time stored in a UTC Date (stable on server & client). */
export function toUTCDate(date: string, time = "00:00") {
  const [y, m, d] = date.split("-").map(Number);
  const [hh, mm] = time.split(":").map(Number);
  return new Date(Date.UTC(y, m - 1, d, hh, mm));
}

const fmt = (opts: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat("en-GB", { timeZone: "UTC", ...opts });

export const formatLongDate = (date: string) =>
  fmt({ weekday: "long", day: "numeric", month: "long", year: "numeric" }).format(toUTCDate(date));

export const formatDateParts = (date: string) => {
  const d = toUTCDate(date);
  return {
    weekday: fmt({ weekday: "long" }).format(d),
    weekdayShort: fmt({ weekday: "short" }).format(d),
    day: fmt({ day: "2-digit" }).format(d),
    month: fmt({ month: "long" }).format(d),
    monthShort: fmt({ month: "short" }).format(d),
    monthNum: fmt({ month: "2-digit" }).format(d),
    year: fmt({ year: "numeric" }).format(d),
  };
};

export const formatTime = (time: string) => {
  const [h, m] = time.split(":").map(Number);
  const suffix = h >= 12 ? "PM" : "AM";
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return `${h12}:${String(m).padStart(2, "0")} ${suffix}`;
};

/**
 * Demo invitations should never look expired: if an event's date is in the
 * past (compared with the viewer's clock), move it forward by whole years.
 */
export function rollForward(events: InvEvent[], now = new Date()): InvEvent[] {
  if (!events.length) return events;
  const nowFloating = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate(), now.getHours(), now.getMinutes());
  const last = events[events.length - 1];
  let shift = 0;
  while (toUTCDate(shiftYear(last.date, shift), last.end ?? last.start).getTime() < nowFloating) shift++;
  if (!shift) return events;
  return events.map((e) => ({ ...e, date: shiftYear(e.date, shift) }));
}

function shiftYear(date: string, years: number) {
  if (!years) return date;
  const [y, m, d] = date.split("-");
  return `${Number(y) + years}-${m}-${d}`;
}

/** Milliseconds from the viewer's "now" to a floating local event time. */
export function msUntil(date: string, time: string, now = new Date()) {
  const nowFloating = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate(), now.getHours(), now.getMinutes(), now.getSeconds());
  return toUTCDate(date, time).getTime() - nowFloating;
}
