"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Check, ChevronDown, Lock, Music, Pause, Volume2, VolumeX } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { IconButton } from "@/components/ui/button";
import { AFTER_YES, CHAPTERS, chapterNames, type ChapterId } from "@/config/chapters";
import { ui } from "@/config/ui";
import { useAudio } from "@/providers/audio-provider";
import { useInvitation } from "@/providers/invitation-provider";

export function TopBar({ chapter, go }: { chapter: ChapterId; go: (to: ChapterId) => void }) {
  const { t, lang, keepsakes, remember, response } = useInvitation();
  const { playing, toggle, track } = useAudio();
  const [open, setOpen] = useState(false);
  const menu = useRef<HTMLDivElement>(null);
  const opener = useRef<HTMLButtonElement>(null);
  const at = CHAPTERS.indexOf(chapter);

  useEffect(() => {
    if (!open) return;
    const away = (e: PointerEvent) => { if (!menu.current?.contains(e.target as Node)) setOpen(false); };
    const escape = (e: KeyboardEvent) => { if (e.key === "Escape") { setOpen(false); opener.current?.focus(); } };
    document.addEventListener("pointerdown", away);
    document.addEventListener("keydown", escape);
    return () => { document.removeEventListener("pointerdown", away); document.removeEventListener("keydown", escape); };
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-40">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-2 px-3 pt-3">
        <nav ref={menu} aria-label={t(ui.chapters)} className="relative min-w-0">
          <button
            ref={opener} type="button" aria-expanded={open} aria-controls="chapter-list" onClick={() => setOpen(!open)}
            className="flex min-h-11 max-w-full items-center gap-2 rounded-full bg-white/85 px-4 text-sm font-medium hover:bg-white"
          >
            <span className="truncate">{t(chapterNames[chapter])}</span>
            <span className="shrink-0 opacity-80 max-[400px]:hidden">{t(ui.chapterOf, { n: at + 1, total: CHAPTERS.length })}</span>
            <ChevronDown size={16} aria-hidden className={`shrink-0 transition ${open ? "rotate-180" : ""}`} />
          </button>
          <AnimatePresence>
            {open && (
              <motion.ol
                id="chapter-list" initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.18 }}
                className="absolute left-0 top-13 max-h-[calc(100svh-5rem)] w-72 max-w-[calc(100vw-1.5rem)] overflow-y-auto rounded-3xl bg-white p-2 shadow-soft"
              >
                {CHAPTERS.map((id, i) => {
                  const locked = AFTER_YES.includes(id) && response !== "accepted";
                  return (
                    <li key={id}>
                      <button
                        type="button" disabled={locked} aria-current={id === chapter ? "step" : undefined}
                        onClick={() => { setOpen(false); go(id); }}
                        className={`flex min-h-11 w-full items-center justify-between gap-3 rounded-2xl px-4 py-1.5 text-left hover:bg-blush disabled:hover:bg-transparent ${id === chapter ? "bg-blush font-medium" : ""}`}
                      >
                        <span>
                          {t(chapterNames[id])}
                          {locked && <span className="block text-[13px] leading-snug">{t(ui.opensAfterYes)}</span>}
                        </span>
                        {locked ? <Lock size={16} aria-hidden /> : i < at && <Check size={16} aria-hidden className="text-rose" />}
                      </button>
                    </li>
                  );
                })}
              </motion.ol>
            )}
          </AnimatePresence>
        </nav>
        <div className="flex shrink-0 gap-1.5">
          <IconButton label={t(ui.switchLang)} onClick={() => remember(() => ({ lang: lang === "en" ? "km" : "en" }))} className="text-sm font-medium">
            <span lang={lang === "en" ? "km" : "en"}>{lang === "en" ? "ខ្មែរ" : "EN"}</span>
          </IconButton>
          <IconButton label={t(keepsakes.sfx ? ui.sfxOff : ui.sfxOn)} onClick={() => remember((k) => ({ sfx: !k.sfx }))}>
            {keepsakes.sfx ? <Volume2 size={19} aria-hidden /> : <VolumeX size={19} aria-hidden />}
          </IconButton>
          {track && (
            <IconButton label={t(playing ? ui.musicOff : ui.musicOn)} onClick={toggle} className={playing ? "bg-primary! " : ""}>
              {playing ? <Pause size={19} aria-hidden /> : <Music size={19} aria-hidden />}
            </IconButton>
          )}
        </div>
      </div>
      <div className="absolute inset-x-0 top-0 h-1 bg-white/60" role="progressbar" aria-label={t(ui.chapters)} aria-valuemin={1} aria-valuemax={CHAPTERS.length} aria-valuenow={at + 1}>
        <motion.div className="h-full origin-left bg-rose" initial={false} animate={{ scaleX: (at + 1) / CHAPTERS.length }} transition={{ duration: 0.6 }} />
      </div>
    </header>
  );
}
