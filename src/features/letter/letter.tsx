"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { openEnvelope } from "@/animations/timelines";
import { swap } from "@/animations/variants";
import type { ChapterProps } from "@/components/layout/experience";
import { Button } from "@/components/ui/button";
import { Chapter } from "@/components/ui/chapter";
import { invitation } from "@/config/invitation";
import { ui } from "@/config/ui";
import { useInvitation } from "@/providers/invitation-provider";
import { useTyping } from "./use-typing";

export function Letter({ go }: ChapterProps) {
  const { t } = useInvitation();
  const [open, setOpen] = useState(false);
  return (
    <Chapter title={t(ui.letterTitle)} lead={open ? undefined : t(ui.letterLead)} next={open ? { label: t(ui.letterNext), go: () => go("quiz") } : undefined}>
      <AnimatePresence mode="wait">
        {open
          ? <motion.div key="paper" variants={swap} initial="hidden" animate="show"><Paper /></motion.div>
          : <Envelope key="envelope" onOpen={() => setOpen(true)} />}
      </AnimatePresence>
    </Chapter>
  );
}

function Envelope({ onOpen }: { onOpen: () => void }) {
  const { t, sfx } = useInvitation();
  const root = useRef<HTMLButtonElement>(null);
  const timeline = useRef<ReturnType<typeof openEnvelope> | null>(null);
  useEffect(() => () => { timeline.current?.kill(); }, []);

  const open = () => {
    if (timeline.current || !root.current) return;
    sfx("paper");
    timeline.current = openEnvelope(root.current, onOpen);
  };

  return (
    <button
      ref={root} type="button" onClick={open} aria-label={t(ui.openEnvelope)}
      className="relative mx-auto mb-6 mt-24 block aspect-[3/2] w-full max-w-md rounded-2xl [perspective:1200px]"
    >
      <span className="absolute inset-0 rounded-2xl bg-rose shadow-soft" />
      <span data-paper className="absolute inset-x-[6%] bottom-[5%] top-[7%] z-10 flex flex-col items-center rounded-xl bg-cream pt-6 shadow-sm">
        <span className="font-hand text-2xl">{t(invitation.letter.greeting)}</span>
        {[70, 62, 74, 48].map((w) => <span key={w} className="mt-4 h-0.5 bg-primary" style={{ width: `${w}%` }} />)}
      </span>
      <svg viewBox="0 0 300 200" className="absolute inset-0 z-20 h-full w-full" aria-hidden="true">
        <path d="M0 4L134 102L0 194Z" fill="#F3B6C8" /><path d="M300 4L166 102L300 194Z" fill="#F3B6C8" />
        <path d="M6 199Q0 199 2 190L138 88Q150 80 162 88L298 190Q300 199 294 199Z" fill="#EFA7BC" stroke="#F8CDD9" strokeWidth="1.5" />
      </svg>
      <span data-flap className="absolute inset-x-0 top-0 z-30 h-[62%] origin-top">
        <svg viewBox="0 0 300 124" preserveAspectRatio="none" className="h-full w-full" aria-hidden="true">
          <path d="M10 0H290Q302 2 294 12L162 117Q150 126 138 117L6 12Q-2 2 10 0Z" fill="#E594AC" stroke="#F8CDD9" strokeWidth="1.5" />
        </svg>
      </span>
      <span className="absolute left-1/2 top-[56%] z-40 -translate-x-1/2 -translate-y-1/2">
        <svg data-seal viewBox="0 0 80 80" className="block w-[clamp(64px,18vw,84px)]" aria-hidden="true">
          <path d="M40 3C50 1 55 8 63 11S78 26 76 36 79 52 71 60 56 75 45 76 25 78 16 69 3 53 4 42 5 22 14 14 30 5 40 3Z" fill="#9C5560" />
          <circle cx="40" cy="40" r="27" fill="#B76E79" stroke="#8A4752" strokeWidth="1.5" />
          <path d="M40 55C29 46 25 41 25 35a7.6 7.6 0 0 1 15-2.5 7.6 7.6 0 0 1 15 2.5C55 41 51 46 40 55z" fill="#FCE7EF" />
        </svg>
      </span>
    </button>
  );
}

function Paper() {
  const { t, lang } = useInvitation();
  const { greeting, paragraphs, closing } = invitation.letter;
  const lines = [t(greeting), ...paragraphs.map((p) => t(p)), t(closing)];
  const { parts, done, finish } = useTyping(lines, lang);

  return (
    <div className="card relative bg-cream p-[clamp(1.5rem,6vw,3rem)]">
      <div className="sr-only">{lines.map((line) => <p key={line}>{line}</p>)}</div>
      {/* The untyped rest is already laid out, so the page never jumps. */}
      <div aria-hidden="true" className="space-y-5 font-hand text-[clamp(1.35rem,4vw,1.7rem)] leading-[1.55]">
        {parts.map(([typed, rest], i) => (
          <p key={i} className={i === parts.length - 1 ? "text-right" : ""}>{typed}<span className="opacity-0">{rest}</span></p>
        ))}
      </div>
      {!done && <div className="mt-6 text-center"><Button look="quiet" onClick={finish}>{t(ui.showAll)}</Button></div>}
    </div>
  );
}
