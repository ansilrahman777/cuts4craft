import type { InvEvent } from "./templates";

const stamp = (date: string, time: string) => `${date.replaceAll("-", "")}T${time.replace(":", "")}00`;

const endTime = (e: InvEvent) => {
  if (e.end) return e.end;
  const [h, m] = e.start.split(":").map(Number);
  return `${String(Math.min(h + 2, 23)).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
};

export function googleCalendarUrl(e: InvEvent, title: string) {
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: `${e.title} — ${title}`,
    dates: `${stamp(e.date, e.start)}/${stamp(e.date, endTime(e))}`,
    details: e.note ?? `${e.title} — ${title}`,
    location: `${e.venue}, ${e.address}`,
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

export function downloadIcs(e: InvEvent, title: string) {
  const esc = (s: string) => s.replace(/[,;\\]/g, (c) => `\\${c}`).replace(/\n/g, "\\n");
  const ics = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Cuts 4 Craft//Invitation//EN",
    "BEGIN:VEVENT",
    `UID:${stamp(e.date, e.start)}-${Math.random().toString(36).slice(2)}@cuts4craft`,
    `DTSTAMP:${new Date().toISOString().replace(/[-:]/g, "").split(".")[0]}Z`,
    `DTSTART:${stamp(e.date, e.start)}`,
    `DTEND:${stamp(e.date, endTime(e))}`,
    `SUMMARY:${esc(`${e.title} — ${title}`)}`,
    `LOCATION:${esc(`${e.venue}, ${e.address}`)}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");
  const url = URL.createObjectURL(new Blob([ics], { type: "text/calendar;charset=utf-8" }));
  const a = document.createElement("a");
  a.href = url;
  a.download = `${e.title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}.ics`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export const mapsUrl = (e: InvEvent) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${e.venue}, ${e.address}`)}`;
