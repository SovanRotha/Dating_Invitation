"use client";

import { AnimatePresence, motion, MotionConfig } from "framer-motion";
import { useCallback, useEffect, useRef, useState, type ComponentType } from "react";
import { chapterTransition } from "@/animations/variants";
import { Ambient } from "@/components/art/ambient";
import { AFTER_YES, CHAPTERS, chapterTones, type ChapterId } from "@/config/chapters";
import { ui } from "@/config/ui";
import { useInvitation } from "@/providers/invitation-provider";
import { Final } from "@/features/final/final";
import { Letter } from "@/features/letter/letter";
import { Planner } from "@/features/planner/planner";
import { Playlist } from "@/features/playlist/playlist";
import { BigQuestion } from "@/features/question/big-question";
import { Quiz } from "@/features/quiz/quiz";
import { Reasons } from "@/features/reasons/reasons";
import { Surprises } from "@/features/surprises/surprises";
import { Welcome } from "@/features/welcome/welcome";
import { LoadingScreen } from "./loading-screen";
import { TopBar } from "./top-bar";

export interface ChapterProps { go: (to: ChapterId) => void }

const VIEWS: Record<ChapterId, ComponentType<ChapterProps>> = {
  welcome: Welcome, letter: Letter, quiz: Quiz, reasons: Reasons, playlist: Playlist,
  question: BigQuestion, planner: Planner, surprises: Surprises, final: Final,
};
const LIVELY: readonly ChapterId[] = ["welcome", "question", "final"];

/** Shows one chapter at a time, so only one set of animations ever runs. */
export function Experience() {
  const { ready, loadFailed, response, t } = useInvitation();
  const [{ chapter, direction }, setPlace] = useState<{ chapter: ChapterId; direction: number }>({ chapter: "welcome", direction: 1 });
  const [waited, setWaited] = useState(false);
  const stage = useRef<HTMLElement>(null);

  useEffect(() => {
    // Long enough for the heart to draw itself, and for the fonts unless they are very slow.
    let current = true;
    const wait = (ms: number) => new Promise((done) => setTimeout(done, ms));
    void Promise.all([wait(1300), Promise.race([document.fonts.ready, wait(3000)])]).then(() => { if (current) setWaited(true); });
    return () => { current = false; };
  }, []);

  const go = useCallback((to: ChapterId) => setPlace((now) => ({ chapter: to, direction: CHAPTERS.indexOf(to) >= CHAPTERS.indexOf(now.chapter) ? 1 : -1 })), []);

  // The planner and the ending belong to a yes. If she changes her answer, they close again.
  const shown = AFTER_YES.includes(chapter) && response !== "accepted" ? "question" : chapter;
  const View = VIEWS[shown];
  const loaded = ready && waited;

  return (
    <MotionConfig reducedMotion="user">
      <motion.div initial={false} animate={{ backgroundColor: chapterTones[shown] }} transition={{ duration: 0.8 }} className="relative min-h-svh overflow-x-clip">
        <Ambient lively={LIVELY.includes(shown)} />
        {loaded && (
          <>
            <TopBar chapter={shown} go={go} />
            {loadFailed && <p role="alert" className="relative z-10 px-5 pt-20 text-center">{t(ui.loadError)}</p>}
            <main ref={stage} className="relative">
              <AnimatePresence
                mode="wait" custom={direction}
                onExitComplete={() => {
                  window.scrollTo({ top: 0, behavior: "instant" });
                  requestAnimationFrame(() => stage.current?.querySelector<HTMLElement>("h1")?.focus({ preventScroll: true }));
                }}
              >
                <motion.div key={shown} custom={direction} variants={chapterTransition} initial="enter" animate="center" exit="exit">
                  <View go={go} />
                </motion.div>
              </AnimatePresence>
            </main>
          </>
        )}
        <AnimatePresence>{!loaded && <LoadingScreen key="loading" />}</AnimatePresence>
      </motion.div>
    </MotionConfig>
  );
}
