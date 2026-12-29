"use client";

import { Heart } from "lucide-react";
import { invitation } from "@/config/invitation";
import { ui } from "@/config/ui";
import { heartsFrom } from "@/lib/confetti";
import { useInvitation } from "@/providers/invitation-provider";

export function Coupons() {
  const { t, sfx, keepsakes, remember } = useInvitation();
  return (
    <ul className="grid gap-4">
      {invitation.coupons.map(({ id, title, detail }) => {
        const used = keepsakes.coupons.includes(id);
        return (
          <li key={id} className="flex overflow-hidden rounded-3xl bg-white shadow-soft">
            <div className={`grid w-20 shrink-0 place-items-center transition-colors sm:w-28 ${used ? "bg-blush" : "bg-primary"}`}><Heart aria-hidden className="size-9 text-ink" fill={used ? "none" : "#FFF9F4"} /></div>
            <div className="flex flex-1 flex-wrap items-center justify-between gap-3 border-l-2 border-dashed border-rose p-4 sm:p-5">
              <div className={`min-w-0 flex-1 basis-44 transition-opacity ${used ? "opacity-70" : ""}`}><h2 className="font-heading text-xl leading-snug">{t(title)}</h2><p>{t(detail)}</p></div>
              <button
                type="button" aria-pressed={used} className={`min-h-11 rounded-full px-5 transition ${used ? "border border-rose bg-white" : "bg-primary hover:bg-[#f3b6c8]"}`}
                onClick={(e) => {
                  if (!used) { heartsFrom(e.currentTarget); sfx("chime"); }
                  remember((k) => ({ coupons: used ? k.coupons.filter((c) => c !== id) : [...k.coupons, id] }));
                }}
              >{t(used ? ui.redeemed : ui.redeem)}</button>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
