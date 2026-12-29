"use client";

import { motion } from "framer-motion";
import { CalendarHeart, RotateCcw, Sparkles } from "lucide-react";
import { useEffect } from "react";
import { rise, stagger } from "@/animations/variants";
import { Garden } from "@/components/art/garden";
import type { ChapterProps } from "@/components/layout/experience";
import { AnimatedText } from "@/components/ui/animated-text";
import { Button } from "@/components/ui/button";
import { invitation } from "@/config/invitation";
import { ui } from "@/config/ui";
import { celebrate } from "@/lib/confetti";
import { toDate } from "@/lib/date";
import { useInvitation } from "@/providers/invitation-provider";
import { Countdown } from "./countdown";

export function Final({ go }: ChapterProps) {
  const { t, sfx, plan } = useInvitation();
  const { message, signOff } = invitation.final;
  const target = plan ? toDate(plan.day, plan.time) : invitation.countdownDate ? new Date(invitation.countdownDate) : null;

  useEffect(() => {
    const timer = setTimeout(celebrate, 900);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="flex min-h-svh flex-col text-center">
      <motion.div variants={stagger} initial="hidden" animate="show" className="mx-auto flex w-full max-w-2xl flex-1 flex-col items-center justify-center px-5 pb-6 pt-24">
        <h1 tabIndex={-1} className="font-heading text-[clamp(2.3rem,8vw,4rem)] leading-tight"><AnimatedText text={t(ui.finalFor)} /></h1>
        {message.map((line) => <motion.p key={line.en} variants={rise} className="mt-3 max-w-[36ch] text-lg">{t(line)}</motion.p>)}
        <motion.p variants={rise} className="mt-5 font-hand text-3xl leading-normal">{t(signOff)}<br />{t({ en: "{my}", km: "{my}" })}</motion.p>
        <motion.div variants={rise} className="mt-7 w-full max-w-md">
          {target ? <Countdown to={target} /> : (
            <><p className="mb-3">{t(ui.noPlanYet)}</p><Button onClick={() => go("planner")}><CalendarHeart size={18} aria-hidden />{t(ui.planIt)}</Button></>
          )}
        </motion.div>
        <motion.div variants={rise} className="mt-7 flex flex-wrap justify-center gap-3">
          <Button onClick={() => { sfx("yes"); celebrate(); }}><Sparkles size={18} aria-hidden />{t(ui.celebrate)}</Button>
          <Button look="quiet" onClick={() => go("welcome")}><RotateCcw size={18} aria-hidden />{t(ui.revisit)}</Button>
        </motion.div>
      </motion.div>
      <Garden className="h-[26svh] min-h-44 w-full md:h-[max(26svh,24vw)]" />
    </section>
  );
}
