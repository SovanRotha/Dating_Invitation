import type { Lang } from "@/config/types";
import { readStored, writeStored } from "./storage";

export type Response = "accepted" | "declined";

export interface DatePlan {
  day: string; // YYYY-MM-DD
  time: string; // HH:MM
  activity: string; // an activity id, or "other"
  customActivity: string;
  location: string; // a location id, or "other"
  customLocation: string;
  request: string;
}

export interface Answers {
  response: Response | null;
  plan: DatePlan | null;
  /** True once the alert about this plan has reached you. */
  delivered: boolean;
}

/**
 * The only door between the interface and wherever answers are kept.
 * To use a Laravel API later, write a class with these three methods that calls
 * fetch(), then change the last line of this file. No component needs to change.
 */
export interface InvitationService {
  load(): Promise<Answers>;
  saveResponse(response: Response): Promise<void>;
  /** Saves the plan and tells you about it. Resolves to whether the alert arrived. */
  savePlan(plan: DatePlan, lang: Lang): Promise<boolean>;
}

const KEY = "date-invitation:answers:v1";
const EMPTY: Answers = { response: null, plan: null, delivered: false };

class LocalInvitationService implements InvitationService {
  async load() {
    return readStored(KEY, EMPTY);
  }
  async saveResponse(response: Response) {
    writeStored(KEY, { ...readStored(KEY, EMPTY), response });
  }
  async savePlan(plan: DatePlan, lang: Lang) {
    // Saved first: if the alert fails she keeps her plan and can still send it herself.
    writeStored(KEY, { ...readStored(KEY, EMPTY), plan, delivered: false });
    const delivered = await fetch("/api/rsvp", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ plan, lang }),
      signal: AbortSignal.timeout(10_000),
    }).then((r) => r.ok, () => false);
    writeStored(KEY, { ...readStored(KEY, EMPTY), delivered });
    return delivered;
  }
}

export const invitationService: InvitationService = new LocalInvitationService();
