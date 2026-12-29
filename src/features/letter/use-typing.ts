import { useEffect, useMemo, useState } from "react";
import type { Lang } from "@/config/types";
import { segments } from "@/lib/text";

/** Types several lines one after another. Each part is [already typed, still to come]. */
export function useTyping(lines: string[], lang: Lang, perSecond = 32) {
  const text = lines.join("\n");
  const letters = useMemo(() => text.split("\n").map((line) => segments(line, lang, "grapheme")), [text, lang]);
  const total = letters.reduce((sum, line) => sum + line.length, 0);
  const [count, setCount] = useState(() => (window.matchMedia("(prefers-reduced-motion: reduce)").matches ? Infinity : 0));
  const done = count >= total;

  useEffect(() => {
    if (done) return;
    const timer = setInterval(() => setCount((n) => n + 1), 1000 / perSecond);
    return () => clearInterval(timer);
  }, [done, perSecond]);

  const parts = letters.map((line, i): [string, string] => {
    const before = letters.slice(0, i).reduce((sum, l) => sum + l.length, 0);
    const cut = Math.max(0, Math.min(line.length, count - before));
    return [line.slice(0, cut).join(""), line.slice(cut).join("")];
  });
  return { parts, done, finish: () => setCount(Infinity) };
}
