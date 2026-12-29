"use client";

import { motion } from "framer-motion";
import { Gift } from "lucide-react";
import { rise, stagger } from "@/animations/variants";
import { Garden } from "@/components/art/garden";
import type { ChapterProps } from "@/components/layout/experience";
import { AnimatedText } from "@/components/ui/animated-text";
import { Button } from "@/components/ui/button";
import { invitation } from "@/config/invitation";
import { ui } from "@/config/ui";
import { useAudio } from "@/providers/audio-provider";
import { useInvitation } from "@/providers/invitation-provider";

export function Welcome({ go }: ChapterProps) {
  const { t, sfx } = useInvitation();
  const { playing, play, track } = useAudio();
  const { greeting, lines, button } = invitation.welcome;

  const open = () => {
    sfx("sparkle");
    if (track && !playing) play();
    go("letter");
  };

  return (
    <section className="flex min-h-svh flex-col text-center">
      <div className="flex flex-1 flex-col items-center justify-center px-5 pb-6 pt-24">
        <h1 tabIndex={-1} className="text-balance font-heading text-[clamp(2.75rem,10vw,5rem)] leading-[1.1]"><AnimatedText text={t(greeting)} /></h1>
        <motion.div variants={stagger} initial="hidden" animate="show" className="mt-5 flex flex-col items-center">
          {lines.map((line) => (
            <motion.p key={line.en} variants={rise} className="font-hand text-[clamp(1.5rem,5vw,2rem)] leading-normal">{t(line)}</motion.p>
          ))}
          <motion.div variants={rise} className="mt-8"><Button onClick={open} className="min-h-14 px-8 text-lg"><Gift size={20} aria-hidden />{t(button)}</Button></motion.div>
          {track && <motion.p variants={rise} className="mt-3 text-sm">{t(ui.musicHint)}</motion.p>}
        </motion.div>
      </div>
      <Garden className="h-[38svh] min-h-56 w-full md:h-[max(38svh,24vw)]" />
    </section>
  );
}
