"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { invitation } from "@/config/invitation";
import type { Lang, Localized } from "@/config/types";
import { invitationService, type Answers, type DatePlan, type Response } from "@/lib/invitation-service";
import { playSound, type SoundName } from "@/lib/sounds";
import { readStored, writeStored } from "@/lib/storage";
import { translate, type Values } from "@/lib/text";

/** What this browser remembers for comfort. Her answers go through invitationService. */
interface Keepsakes {
  lang: Lang;
  sfx: boolean;
  reasons: number[];
  coupons: string[];
  surprises: string[];
}

const KEY = "date-invitation:keepsakes:v1";
const DEFAULTS: Keepsakes = { lang: invitation.defaultLanguage, sfx: true, reasons: [], coupons: [], surprises: [] };

interface InvitationContext extends Answers {
  ready: boolean;
  loadFailed: boolean;
  keepsakes: Keepsakes;
  lang: Lang;
  t: (text: Localized, values?: Values) => string;
  sfx: (name: SoundName) => void;
  remember: (change: (now: Keepsakes) => Partial<Keepsakes>) => void;
  respond: (response: Response) => Promise<void>;
  confirmPlan: (plan: DatePlan) => Promise<void>;
}

const Context = createContext<InvitationContext | null>(null);

export function InvitationProvider({ children }: { children: ReactNode }) {
  const [keepsakes, setKeepsakes] = useState<Keepsakes>(DEFAULTS);
  const [answers, setAnswers] = useState<Answers>({ response: null, plan: null, delivered: false });
  const [status, setStatus] = useState<"loading" | "ready" | "failed">("loading");

  useEffect(() => {
    let current = true;
    invitationService.load().then(
      (loaded) => {
        if (!current) return;
        setKeepsakes(readStored(KEY, DEFAULTS));
        setAnswers(loaded);
        setStatus("ready");
      },
      () => {
        if (!current) return;
        setKeepsakes(readStored(KEY, DEFAULTS));
        setStatus("failed");
      },
    );
    return () => { current = false; };
  }, []);

  useEffect(() => {
    if (status !== "loading") writeStored(KEY, keepsakes);
    document.documentElement.lang = keepsakes.lang;
  }, [keepsakes, status]);

  const remember = useCallback((change: (now: Keepsakes) => Partial<Keepsakes>) => setKeepsakes((now) => ({ ...now, ...change(now) })), []);
  const respond = useCallback(async (response: Response) => {
    await invitationService.saveResponse(response);
    setAnswers((a) => ({ ...a, response }));
  }, []);
  const confirmPlan = useCallback(async (plan: DatePlan) => {
    const delivered = await invitationService.savePlan(plan, keepsakes.lang);
    setAnswers((a) => ({ ...a, plan, delivered }));
  }, [keepsakes.lang]);

  const { lang, sfx: sfxOn } = keepsakes;
  const value = useMemo<InvitationContext>(() => ({
    ...answers,
    ready: status !== "loading",
    loadFailed: status === "failed",
    keepsakes,
    lang,
    t: (text, values) => translate(text, lang, values),
    sfx: (name) => { if (sfxOn) playSound(name); },
    remember, respond, confirmPlan,
  }), [answers, status, keepsakes, lang, sfxOn, remember, respond, confirmPlan]);

  return <Context value={value}>{children}</Context>;
}

export function useInvitation(): InvitationContext {
  const value = useContext(Context);
  if (!value) throw new Error("useInvitation must be used inside InvitationProvider");
  return value;
}
