"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Heart, Shuffle } from "lucide-react";
import { useRef, useState } from "react";
import type { ChapterProps } from "@/components/layout/experience";
import { Button, IconButton } from "@/components/ui/button";
import { Chapter } from "@/components/ui/chapter";
import { invitation } from "@/config/invitation";
import { ui } from "@/config/ui";
import { heartsFrom } from "@/lib/confetti";
import { useInvitation } from "@/providers/invitation-provider";

const reasons = invitation.reasons;
const total = reasons.length;

export function Reasons({ go }: ChapterProps) {
  const { t, sfx, keepsakes, remember } = useInvitation();
  const [at, setAt] = useState<number | null>(null);
  const card = useRef<HTMLButtonElement>(null);
  const read = keepsakes.reasons.filter((i) => i < total);

  const show = (i: number) => {
    const wanted = (i + total) % total;
    setAt(wanted);
    remember((k) => (k.reasons.includes(wanted) ? {} : { reasons: [...k.reasons, wanted] }));
    if (card.current) heartsFrom(card.current, 10);
    sfx("pop");
  };
  const random = () => {
    // Unread ones first, so she keeps finding something new.
    const fresh = reasons.map((_, i) => i).filter((i) => i !== at && !read.includes(i));
    const pool = fresh.length > 0 ? fresh : reasons.map((_, i) => i).filter((i) => i !== at);
    show(pool[Math.floor(Math.random() * pool.length)] ?? 0);
  };
  const reason = at === null ? undefined : reasons[at];

  return (
    <Chapter wide title={t(ui.reasonsTitle, { total })} lead={t(ui.reasonsLead)} next={{ label: t(ui.reasonsNext), go: () => go("playlist") }}>
      <div className="grid items-center gap-8 md:grid-cols-[1.15fr_1fr]">
        <div>
          <button
            ref={card} type="button" onClick={() => show(at === null ? 0 : at + 1)}
            className="card relative grid min-h-72 w-full place-items-center overflow-hidden p-8 text-center transition active:scale-[.98] sm:min-h-80"
          >
            <Heart aria-hidden className="absolute -bottom-10 -right-8 size-48 rotate-12 text-blush" fill="currentColor" strokeWidth={0} />
            <span aria-live="polite" className="relative block">
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={at ?? "cover"} className="block"
                  initial={{ opacity: 0, rotateY: 70 }} animate={{ opacity: 1, rotateY: 0 }} exit={{ opacity: 0, rotateY: -70 }} transition={{ duration: 0.22 }}
                >
                  {reason && at !== null ? (
                    <>
                      <span className="block font-heading text-lg text-[#8f4c57]">{t(ui.reason, { n: at + 1 })}</span>
                      <span className="mt-3 block text-balance font-heading text-[clamp(1.6rem,5vw,2.2rem)] leading-snug">{t(reason)}</span>
                    </>
                  ) : (
                    <>
                      <Heart aria-hidden className="beat mx-auto size-20 text-rose" fill="#EFA7BC" strokeWidth={1} />
                      <span className="mt-4 block font-hand text-3xl">{t(ui.reasonHidden)}</span>
                    </>
                  )}
                </motion.span>
              </AnimatePresence>
            </span>
          </button>
          <div className="mt-4 flex items-center justify-center gap-3">
            <IconButton label={t(ui.previous)} onClick={() => show((at ?? 0) - 1)}><ChevronLeft size={20} aria-hidden /></IconButton>
            <Button onClick={random}><Shuffle size={18} aria-hidden />{t(ui.random)}</Button>
            <IconButton label={t(ui.next)} onClick={() => show(at === null ? 0 : at + 1)}><ChevronRight size={20} aria-hidden /></IconButton>
          </div>
        </div>
        <div>
          <p className="mb-3 text-center">{t(ui.reasonsRead, { n: read.length, total })}</p>
          <div className="mx-auto grid max-w-sm grid-cols-10">
            {reasons.map((r, i) => (
              <button
                key={r.en} type="button" aria-label={t(ui.reason, { n: i + 1 })} aria-pressed={i === at} onClick={() => show(i)}
                className="grid aspect-square place-items-center rounded-full transition hover:scale-125"
              >
                <Heart aria-hidden className={`size-[72%] text-rose transition ${i === at ? "scale-125" : ""}`} fill={i === at ? "#B76E79" : read.includes(i) ? "#EFA7BC" : "#FFFFFF"} strokeWidth={1.5} />
              </button>
            ))}
          </div>
        </div>
      </div>
    </Chapter>
  );
}
