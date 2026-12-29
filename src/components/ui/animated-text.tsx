"use client";

import { motion } from "framer-motion";
import { rise, stagger } from "@/animations/variants";
import { segments } from "@/lib/text";
import { useInvitation } from "@/providers/invitation-provider";

/** Brings a line in word by word. Screen readers get the whole sentence. */
export function AnimatedText({ text }: { text: string }) {
  const { lang } = useInvitation();
  return (
    <>
      <span className="sr-only">{text}</span>
      <motion.span key={text} aria-hidden variants={stagger} initial="hidden" animate="show">
        {segments(text, lang, "word").map((word, i) => (
          <motion.span key={i} variants={rise} className="inline-block whitespace-pre">{word}</motion.span>
        ))}
      </motion.span>
    </>
  );
}
