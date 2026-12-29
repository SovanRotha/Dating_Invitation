import { invitation } from "@/config/invitation";
import { ui } from "@/config/ui";
import type { Lang, Localized } from "@/config/types";

export type Values = Record<string, string | number>;

const pick = (text: Localized, lang: Lang) => text[lang].trim() || text.en.trim() || text.km.trim();

/** Chooses the language and fills in {her}, {my}, {me}, {you} and any extra values. */
export function translate(text: Localized, lang: Lang, values: Values = {}): string {
  const all: Values = {
    her: pick(invitation.herName, lang) || ui.herFallback[lang],
    my: pick(invitation.myName, lang) || ui.myFallback[lang],
    me: lang === "km" ? invitation.khmerPronouns.me : "me",
    you: lang === "km" ? invitation.khmerPronouns.you : "you",
    ...values,
  };
  return text[lang].replace(/\{(\w+)\}/g, (whole, key: string) => String(all[key] ?? whole));
}

/** Splits text where it is safe to: Khmer letters combine, so they can't be cut one by one. */
export function segments(text: string, lang: Lang, granularity: "grapheme" | "word"): string[] {
  if (typeof Intl.Segmenter !== "function") return granularity === "word" ? text.split(/(?<=\s)/) : [text];
  return Array.from(new Intl.Segmenter(lang, { granularity }).segment(text), (s) => s.segment);
}
