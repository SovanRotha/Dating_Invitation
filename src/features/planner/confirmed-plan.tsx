"use client";

import { Copy, Pencil, Send } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ui } from "@/config/ui";
import type { DatePlan } from "@/lib/invitation-service";
import { useInvitation } from "@/providers/invitation-provider";
import { describePlan, replyFor } from "./plan-details";

export function ConfirmedPlan({ plan, onEdit }: { plan: DatePlan; onEdit: () => void }) {
  const { t, lang, delivered } = useInvitation();
  const [note, setNote] = useState("");
  const { activity, day, time, place } = describePlan(plan, lang);
  const reply = replyFor(plan, lang);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(reply);
      setNote(t(ui.copied));
    } catch {
      setNote(t(ui.copyFailed));
    }
  };
  const share = async () => {
    try {
      await navigator.share({ text: reply });
    } catch (error) {
      if (!(error instanceof DOMException && error.name === "AbortError")) await copy();
    }
  };

  return (
    <div className="card mx-auto max-w-lg overflow-hidden text-center">
      <div className="bg-primary px-6 py-8">
        <p className="font-heading text-3xl leading-snug">{activity}</p>
        <p className="mt-2 text-lg">{day}, {time}</p>
        <p>{place}</p>
      </div>
      <div className="p-6">
        <h2 className="font-hand text-2xl leading-normal">{t(delivered ? ui.delivered : ui.sendIt)}</h2>
        <p className="mt-3 select-text whitespace-pre-line rounded-2xl bg-blush p-4 text-left [overflow-wrap:anywhere]">{reply}</p>
        <div className="mt-4 flex flex-wrap justify-center gap-3">
          {typeof navigator.share === "function" && <Button onClick={share}><Send size={18} aria-hidden />{t(ui.share)}</Button>}
          <Button look="quiet" onClick={copy}><Copy size={18} aria-hidden />{t(ui.copy)}</Button>
          <Button look="quiet" onClick={onEdit}><Pencil size={18} aria-hidden />{t(ui.editPlan)}</Button>
        </div>
        <p role="status" className="mt-3 min-h-6">{note}</p>
      </div>
    </div>
  );
}
