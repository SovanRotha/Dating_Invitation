import type { Lang } from "@/config/types";
import { ui } from "@/config/ui";
import { replyFor } from "@/features/planner/plan-details";
import type { DatePlan } from "@/lib/invitation-service";
import { translate } from "@/lib/text";

const LIMITS: Record<keyof DatePlan, number> = { day: 10, time: 5, activity: 40, customActivity: 100, location: 40, customLocation: 100, request: 400 };

function readPlan(value: unknown): DatePlan | null {
  if (!value || typeof value !== "object") return null;
  const raw = value as Record<string, unknown>;
  const plan = {} as DatePlan;
  for (const key of Object.keys(LIMITS) as (keyof DatePlan)[]) {
    const text = raw[key];
    if (typeof text !== "string" || text.length > LIMITS[key]) return null;
    plan[key] = text;
  }
  return /^\d{4}-\d{2}-\d{2}$/.test(plan.day) && /^\d{2}:\d{2}$/.test(plan.time) ? plan : null;
}

/** Sends the confirmed plan to your Telegram. The bot token never leaves the server. */
export async function POST(request: Request) {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chat = process.env.TELEGRAM_CHAT_ID;
  if (!token || !chat) return Response.json({ error: "Telegram is not set up" }, { status: 503 });

  const body = (await request.json().catch(() => null)) as { plan?: unknown; lang?: unknown } | null;
  const plan = readPlan(body?.plan);
  if (!plan) return Response.json({ error: "Invalid plan" }, { status: 400 });
  const lang: Lang = body?.lang === "km" ? "km" : "en";

  try {
    const sent = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ chat_id: chat, text: `💌 ${translate(ui.alertTitle, lang)}\n\n${replyFor(plan, lang)}` }),
      signal: AbortSignal.timeout(8000),
    });
    if (!sent.ok) throw new Error(`Telegram answered ${sent.status}`);
    return Response.json({ sent: true });
  } catch (error) {
    // Only the kind of failure is logged: the request address holds the token.
    console.error("RSVP alert failed:", error instanceof Error ? error.name + " " + error.message.replaceAll(token, "***") : "unknown");
    return Response.json({ error: "Not delivered" }, { status: 502 });
  }
}
