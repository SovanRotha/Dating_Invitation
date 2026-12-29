import type { Lang } from "@/config/types";

const pad = (n: number) => String(n).padStart(2, "0");

// Several browsers, Chrome included, have no Khmer calendar names, so they are written out here.
const KM_DAYS = ["អាទិត្យ", "ចន្ទ", "អង្គារ", "ពុធ", "ព្រហស្បតិ៍", "សុក្រ", "សៅរ៍"];
const KM_MONTHS = ["មករា", "កុម្ភៈ", "មីនា", "មេសា", "ឧសភា", "មិថុនា", "កក្កដា", "សីហា", "កញ្ញា", "តុលា", "វិច្ឆិកា", "ធ្នូ"];
const kmPartOfDay = (hour: number) => (hour < 12 ? "ព្រឹក" : hour < 17 ? "រសៀល" : hour < 19 ? "ល្ងាច" : "យប់");

/** Local calendar day as YYYY-MM-DD. */
export const toDay = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;

/** Reads a day and time as local time. */
export function toDate(day: string, time = "00:00"): Date {
  const [y = 0, m = 1, d = 1] = day.split("-").map(Number);
  const [h = 0, min = 0] = time.split(":").map(Number);
  return new Date(y, m - 1, d, h, min);
}

/** The next given weekday, never today. */
export function nextWeekday(weekday: number, from = new Date()): Date {
  const d = new Date(from.getFullYear(), from.getMonth(), from.getDate());
  d.setDate(d.getDate() + ((weekday - d.getDay() + 7) % 7 || 7));
  return d;
}

export function formatDay(d: Date, lang: Lang): string {
  if (lang === "km") return `ថ្ងៃ${KM_DAYS[d.getDay()]} ទី${d.getDate()} ខែ${KM_MONTHS[d.getMonth()]}`;
  return d.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" });
}

export function formatTime(d: Date, lang: Lang): string {
  if (lang === "km") return `${d.getHours() % 12 || 12}:${pad(d.getMinutes())} ${kmPartOfDay(d.getHours())}`;
  return d.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" });
}
