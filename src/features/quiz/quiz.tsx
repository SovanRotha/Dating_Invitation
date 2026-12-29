"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Check, Heart } from "lucide-react";
import { useState } from "react";
import { rise, stagger, swap } from "@/animations/variants";
import type { ChapterProps } from "@/components/layout/experience";
import { Button } from "@/components/ui/button";
import { Chapter } from "@/components/ui/chapter";
import { invitation } from "@/config/invitation";
import { ui } from "@/config/ui";
import { celebrate, heartsFrom } from "@/lib/confetti";
import { useInvitation } from "@/providers/invitation-provider";

const questions = invitation.quiz;

export function Quiz({ go }: ChapterProps) {
  const { t, sfx } = useInvitation();
  const [at, setAt] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const question = questions[at];
  const next = { label: t(ui.quizNext), go: () => go("reasons") };

  if (!question) {
    return (
      <Chapter title={t(ui.quizDone)} next={next}>
        <motion.div variants={swap} initial="hidden" animate="show" className="card mx-auto max-w-md p-8 text-center">
          <div className="flex justify-center gap-2" aria-hidden="true">
            {questions.map((q, i) => (
              <motion.span key={q.id} initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.3 + i * 0.12, type: "spring" }}>
                <Heart size={38} className="text-rose" fill={i < score ? "#EFA7BC" : "none"} />
              </motion.span>
            ))}
          </div>
          <p className="mt-5 font-heading text-3xl">{t(ui.quizScore, { n: score, total: questions.length })}</p>
          <p className="mx-auto mt-2 max-w-[34ch]">{t(score / questions.length >= 0.6 ? ui.quizHigh : ui.quizLow)}</p>
          <Button look="quiet" className="mt-6" onClick={() => { setAt(0); setScore(0); setPicked(null); }}>{t(ui.quizAgain)}</Button>
        </motion.div>
      </Chapter>
    );
  }

  const choose = (i: number, target: Element) => {
    if (picked !== null) return;
    setPicked(i);
    const right = i === question.answer;
    if (right) { setScore((s) => s + 1); heartsFrom(target); }
    sfx(right ? "chime" : "soft");
  };
  const forward = () => {
    const last = at + 1 === questions.length;
    if (last) { celebrate(); sfx("sparkle"); }
    setPicked(null);
    setAt(at + 1);
  };

  return (
    <Chapter title={t(ui.quizTitle)}>
      <div className="mx-auto mb-6 max-w-lg">
        <p className="mb-2 text-center text-sm">{t(ui.quizStep, { n: at + 1, total: questions.length })}</p>
        <div className="flex gap-1.5" aria-hidden="true">
          {questions.map((q, i) => <span key={q.id} className={`h-2 flex-1 rounded-full transition-colors duration-500 ${i < at || (i === at && picked !== null) ? "bg-rose" : "bg-white"}`} />)}
        </div>
      </div>
      <AnimatePresence mode="wait">
        <motion.div key={question.id} variants={swap} initial="hidden" animate="show" exit="exit" className="card p-[clamp(1.25rem,5vw,2.5rem)]">
          <h2 className="text-balance text-center font-heading text-2xl leading-snug sm:text-3xl">{t(question.question)}</h2>
          <motion.div variants={stagger} initial="hidden" animate="show" className="mt-6 grid gap-3 sm:grid-cols-2">
            {question.options.map((option, i) => {
              const isAnswer = picked !== null && i === question.answer;
              const isMiss = picked === i && !isAnswer;
              return (
                <motion.button
                  key={option.en} type="button" variants={rise} whileTap={{ scale: 0.97 }} aria-disabled={picked !== null}
                  onClick={(e) => choose(i, e.currentTarget)}
                  className={`flex min-h-14 items-center justify-between gap-2 rounded-2xl border px-5 py-3 text-left transition-colors ${
                    isAnswer ? "border-rose bg-primary" : isMiss ? "border-rose bg-blush" : `border-primary bg-white ${picked === null ? "hover:bg-blush" : ""}`}`}
                >
                  {t(option)}{isAnswer && <Check size={18} aria-hidden className="shrink-0" />}
                </motion.button>
              );
            })}
          </motion.div>
          <div aria-live="polite" className="mt-6 min-h-32 text-center">
            {picked !== null && (
              <motion.div variants={swap} initial="hidden" animate="show">
                <p className="font-hand text-2xl leading-snug">{t(picked === question.answer ? question.right : question.wrong)}</p>
                <Button className="mt-4" onClick={forward}>{t(at + 1 === questions.length ? ui.quizResult : ui.next)}</Button>
              </motion.div>
            )}
          </div>
        </motion.div>
      </AnimatePresence>
    </Chapter>
  );
}
