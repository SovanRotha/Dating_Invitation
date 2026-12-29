"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Heart } from "lucide-react";
import { useState } from "react";
import { Cats } from "@/components/art/cats";
import type { ChapterProps } from "@/components/layout/experience";
import { AnimatedText } from "@/components/ui/animated-text";
import { Button } from "@/components/ui/button";
import { invitation } from "@/config/invitation";
import { ui } from "@/config/ui";
import { celebrate } from "@/lib/confetti";
import type { Response } from "@/lib/invitation-service";
import { useInvitation } from "@/providers/invitation-provider";

const { text, yes, no, noDisappears, success, declined } = invitation.question;

export function BigQuestion({ go }: ChapterProps) {
  const { t, sfx, response, respond } = useInvitation();
  const [asking, setAsking] = useState(response === null);
  const [noGone, setNoGone] = useState(false);
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);

  const answer = async (choice: Response) => {
    setBusy(true);
    setFailed(false);
    try {
      await respond(choice);
      setAsking(false);
      if (choice === "accepted") { sfx("yes"); celebrate(); }
    } catch {
      setFailed(true);
    } finally {
      setBusy(false);
    }
  };

  const accepted = !asking && response === "accepted";
  const title = asking ? text : accepted ? ui.accepted : ui.declinedTitle;

  return (
    <section className="mx-auto flex min-h-svh max-w-3xl flex-col items-center justify-center px-5 pb-12 pt-20 text-center">
      <Cats together={accepted} className="w-full max-w-xl drop-shadow-[0_16px_28px_rgb(183_110_121/.3)]" />
      <h1 tabIndex={-1} className="mt-7 text-balance font-heading text-[clamp(2.3rem,8vw,4rem)] leading-[1.12]"><AnimatedText text={t(title)} /></h1>
      <div aria-live="polite" className="w-full">
        {asking ? (
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            {yes.map((label, i) => (
              <motion.div key={label.en} whileHover={{ scale: 1.06, rotate: i ? 2 : -2 }}>
                <Button disabled={busy} onClick={() => answer("accepted")} className="min-h-14 px-7 text-lg"><Heart size={18} aria-hidden fill="currentColor" />{t(label)}</Button>
              </motion.div>
            ))}
            <AnimatePresence>
              {!noGone && (
                <motion.div key="no" exit={{ opacity: 0, scale: 0, rotate: 25, y: 30 }} transition={{ duration: 0.45, ease: "backIn" }}>
                  <Button
                    look="quiet" disabled={busy} className="min-h-14 px-7 text-lg"
                    onClick={() => { if (noDisappears) { sfx("pop"); setNoGone(true); } else void answer("declined"); }}
                  >{t(no)}</Button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ) : (
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
            <p className="mx-auto mt-4 max-w-[34ch] font-hand text-2xl leading-normal">{t(accepted ? success : declined)}</p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Button look="dark" onClick={() => go(accepted ? "planner" : "surprises")}>{t(accepted ? ui.planIt : ui.seeSurprises)}<ArrowRight size={18} aria-hidden /></Button>
              <Button look="quiet" onClick={() => setAsking(true)}>{t(ui.changeAnswer)}</Button>
            </div>
          </motion.div>
        )}
        {failed && <p role="alert" className="mt-4">{t(ui.saveError)}</p>}
      </div>
    </section>
  );
}
