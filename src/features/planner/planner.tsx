"use client";

import { motion } from "framer-motion";
import { Coffee, Film, Footprints, Lightbulb, LoaderCircle, Shirt, ShoppingBasket, Utensils, type LucideIcon } from "lucide-react";
import { useState, type FormEvent, type MouseEvent, type ReactNode } from "react";
import type { ChapterProps } from "@/components/layout/experience";
import { Button } from "@/components/ui/button";
import { Chapter } from "@/components/ui/chapter";
import { invitation } from "@/config/invitation";
import type { ActivityIcon } from "@/config/types";
import { ui } from "@/config/ui";
import { celebrate } from "@/lib/confetti";
import { nextWeekday, toDay } from "@/lib/date";
import type { DatePlan } from "@/lib/invitation-service";
import { useInvitation } from "@/providers/invitation-provider";
import { ConfirmedPlan } from "./confirmed-plan";
import { checkPlan, describePlan, OTHER, type PlanError } from "./plan-details";

const ICONS: Record<ActivityIcon, LucideIcon> = { coffee: Coffee, dinner: Utensils, movie: Film, picnic: ShoppingBasket, walk: Footprints };

function firstPlan(): DatePlan {
  const suggestion = invitation.dateSuggestions[0];
  return {
    day: suggestion ? toDay(nextWeekday(suggestion.weekday)) : "", time: suggestion?.time ?? "18:00",
    activity: invitation.activities[0]?.id ?? OTHER, customActivity: "",
    location: invitation.locations[0]?.id ?? OTHER, customLocation: "", request: "",
  };
}

export function Planner({ go }: ChapterProps) {
  const { t, lang, plan: saved, confirmPlan, sfx } = useInvitation();
  const [plan, setPlan] = useState<DatePlan>(() => saved ?? firstPlan());
  const [editing, setEditing] = useState(!saved);
  const [status, setStatus] = useState<"idle" | "saving" | "failed">("idle");
  const [error, setError] = useState<PlanError | null>(null);

  if (!editing && saved) {
    return (
      <Chapter title={t(ui.confirmedTitle)} next={{ label: t(ui.seeSurprises), go: () => go("surprises") }}>
        <ConfirmedPlan plan={saved} onEdit={() => setEditing(true)} />
      </Chapter>
    );
  }

  const change = (part: Partial<DatePlan>) => { setPlan((p) => ({ ...p, ...part })); setError(null); };
  const details = describePlan(plan, lang);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    const problem = checkPlan(plan);
    setError(problem);
    if (problem) return;
    setStatus("saving");
    try {
      await confirmPlan(plan);
      setStatus("idle");
      setEditing(false);
      window.scrollTo({ top: 0 });
      sfx("yes");
      celebrate();
    } catch {
      setStatus("failed");
    }
  };

  return (
    <Chapter wide title={t(ui.plannerTitle)} lead={t(ui.plannerLead)}>
      <form onSubmit={submit} noValidate className="grid items-start gap-6 md:grid-cols-[1.4fr_1fr]">
        <div className="card grid gap-8 p-[clamp(1.25rem,4vw,2.25rem)]">
          <Group title={t(ui.when)}>
            <div className="flex flex-wrap gap-2">
              {invitation.dateSuggestions.map((s) => {
                const day = toDay(nextWeekday(s.weekday));
                const on = plan.day === day && plan.time === s.time;
                return (
                  <button key={s.id} type="button" aria-pressed={on} onClick={() => change({ day, time: s.time })} className={`min-h-11 rounded-full border px-4 ${on ? "border-rose bg-primary" : "border-primary bg-white hover:bg-blush"}`}>
                    {t(s.label)}
                  </button>
                );
              })}
            </div>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <label>{t(ui.day)}<input id="day" type="date" min={toDay(new Date())} value={plan.day} onChange={(e) => change({ day: e.target.value })} className="field mt-1" /></label>
              <label>{t(ui.time)}<input id="time" type="time" value={plan.time} onChange={(e) => change({ time: e.target.value })} className="field mt-1" /></label>
            </div>
          </Group>

          <Group title={t(ui.what)}>
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
              {invitation.activities.map((a) => (
                <Tile key={a.id} name="activity" icon={ICONS[a.icon]} label={t(a.label)} checked={plan.activity === a.id} onSelect={() => change({ activity: a.id, customActivity: "" })} />
              ))}
              <Tile name="activity" icon={Lightbulb} label={t(ui.other)} checked={plan.activity === OTHER} onSelect={() => change({ activity: OTHER })} opens="custom-activity" />
            </div>
            <OwnIdea id="custom-activity" label={t(ui.otherActivity)} hint={t(ui.otherActivityHint)} value={plan.customActivity} onType={(customActivity) => change({ customActivity, activity: OTHER })} />
          </Group>

          <Group title={t(ui.where)}>
            <div className="flex flex-wrap gap-2">
              {[...invitation.locations, { id: OTHER, label: ui.other }].map((l) => (
                <label key={l.id} className={`relative flex min-h-11 items-center rounded-full border px-4 has-focus-visible:outline-3 has-focus-visible:outline-rose ${plan.location === l.id ? "border-rose bg-primary" : "border-primary bg-white hover:bg-blush"}`}>
                  <input type="radio" name="location" checked={plan.location === l.id} onChange={() => change(l.id === OTHER ? { location: OTHER } : { location: l.id, customLocation: "" })} onClick={l.id === OTHER ? focusOnTap("custom-location") : undefined} className="absolute inset-0 opacity-0" />{t(l.label)}
                </label>
              ))}
            </div>
            <OwnIdea id="custom-location" label={t(ui.otherPlace)} hint={t(ui.otherPlaceHint)} value={plan.customLocation} onType={(customLocation) => change({ customLocation, location: OTHER })} />
          </Group>

          <div>
            <label htmlFor="request" className="font-heading text-2xl">{t(ui.requests)}</label>
            <p id="request-hint" className="mb-2">{t(ui.requestsHint)}</p>
            <textarea id="request" aria-describedby="request-hint" rows={3} maxLength={400} value={plan.request} onChange={(e) => change({ request: e.target.value })} className="field" />
          </div>
        </div>

        <aside className="card overflow-hidden md:sticky md:top-20">
          <div className="bg-primary p-6 text-center">
            <p className="font-heading text-2xl leading-snug">{details.activity || t(ui.other)}</p>
            <p className="mt-1">{details.day}</p>
            <p>{details.place}</p>
          </div>
          <div className="p-6">
            <h2 className="font-heading text-xl">{t(ui.itinerary)}</h2>
            <ol className="mt-3">
              {details.steps.map((step, i) => (
                <motion.li key={`${plan.activity}-${i}`} initial={{ opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.06 }} className="relative border-l-2 border-primary pb-4 pl-5 last:border-transparent last:pb-0">
                  <span aria-hidden className="absolute -left-[7px] top-1.5 size-3 rounded-full bg-rose" />
                  <span className="block text-sm font-medium tabular-nums">{step.time}</span>{step.label}
                </motion.li>
              ))}
            </ol>
            <h2 className="mt-5 flex items-center gap-2 font-heading text-xl"><Shirt size={18} aria-hidden />{t(ui.dressCode)}</h2>
            <p className="mt-1">{details.dressCode}</p>
            <p role="alert" className="mt-4 font-medium text-[#8f3546]">{error ? t(ui[error]) : status === "failed" ? t(ui.saveError) : ""}</p>
            <Button type="submit" look="dark" disabled={status === "saving"} className="mt-2 w-full">
              {status === "saving" && <LoaderCircle size={18} className="animate-spin" aria-hidden />}{t(status === "saving" ? ui.saving : ui.confirm)}
            </Button>
          </div>
        </aside>
      </form>
    </Chapter>
  );
}

function Group({ title, children }: { title: string; children: ReactNode }) {
  return <fieldset className="min-w-0"><legend className="mb-3 font-heading text-2xl">{title}</legend>{children}</fieldset>;
}

/** Moves to the text box after a tap. Arrow keys also "click" radios, with detail 0, and must not jump. */
const focusOnTap = (id: string) => (e: MouseEvent) => { if (e.detail > 0) document.getElementById(id)?.focus(); };

/** Always visible. Typing in it chooses "My own idea" by itself. */
function OwnIdea({ id, label, hint, value, onType }: { id: string; label: string; hint: string; value: string; onType: (text: string) => void }) {
  return <label className="mt-4 block">{label}<input id={id} maxLength={100} placeholder={hint} value={value} onChange={(e) => onType(e.target.value)} className="field mt-1" /></label>;
}

function Tile({ name, icon: Icon, label, checked, onSelect, opens }: { opens?: string; name: string; icon: LucideIcon; label: string; checked: boolean; onSelect: () => void }) {
  return (
    <label className={`relative flex min-h-24 flex-col items-center justify-center gap-1.5 rounded-2xl border p-3 text-center leading-snug transition-colors has-focus-visible:outline-3 has-focus-visible:outline-rose ${checked ? "border-rose bg-primary" : "border-primary bg-white hover:bg-blush"}`}>
      <input type="radio" name={name} checked={checked} onChange={onSelect} onClick={opens ? focusOnTap(opens) : undefined} className="absolute inset-0 opacity-0" />
      <Icon size={24} aria-hidden />{label}
    </label>
  );
}
