import { invitation } from "@/config/invitation";
import { ui } from "@/config/ui";
import type { Lang, Localized } from "@/config/types";
import { formatDay, formatTime, toDate } from "@/lib/date";
import type { DatePlan } from "@/lib/invitation-service";
import { translate, type Values } from "@/lib/text";

export const OTHER = "other";
export type PlanError = "needDate" | "needTime" | "pastDate" | "needActivity" | "needPlace";

export function describePlan(plan: DatePlan, lang: Lang) {
  const t = (text: Localized, values?: Values) => translate(text, lang, values);
  const activity = invitation.activities.find((a) => a.id === plan.activity);
  const place = invitation.locations.find((l) => l.id === plan.location);
  const source = activity ?? invitation.customActivity;
  const start = plan.day && plan.time ? toDate(plan.day, plan.time) : null;
  return {
    start,
    activity: activity ? t(activity.label) : plan.customActivity.trim(),
    place: place ? t(place.label) : plan.customLocation.trim(),
    dressCode: t(source.dressCode),
    steps: source.itinerary.map((step) => ({
      label: t(step.label),
      time: start ? formatTime(new Date(start.getTime() + step.after * 60_000), lang) : "",
    })),
    day: start ? formatDay(start, lang) : "",
    time: start ? formatTime(start, lang) : "",
  };
}

export function checkPlan(plan: DatePlan): PlanError | null {
  if (!plan.day) return "needDate";
  if (!plan.time) return "needTime";
  if (toDate(plan.day, plan.time).getTime() < Date.now()) return "pastDate";
  if (plan.activity === OTHER && !plan.customActivity.trim()) return "needActivity";
  if (plan.location === OTHER && !plan.customLocation.trim()) return "needPlace";
  return null;
}

/** The message she sends back. */
export function replyFor(plan: DatePlan, lang: Lang): string {
  const { activity, day, time, place } = describePlan(plan, lang);
  const reply = translate(ui.replyText, lang, { activity, date: day, time, place });
  const request = plan.request.trim();
  return request ? `${reply}\n${translate(ui.replyRequest, lang, { request })}` : reply;
}
