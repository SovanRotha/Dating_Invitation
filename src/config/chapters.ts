import type { Localized } from "./types";

export const CHAPTERS = ["welcome", "letter", "quiz", "reasons", "playlist", "question", "planner", "surprises", "final"] as const;
export type ChapterId = (typeof CHAPTERS)[number];

/** These open once she has said yes. */
export const AFTER_YES: readonly ChapterId[] = ["planner", "final"];

export const chapterNames: Record<ChapterId, Localized> = {
  welcome: { en: "Welcome", km: "ស្វាគមន៍" },
  letter: { en: "Love letter", km: "សំបុត្រស្នេហ៍" },
  quiz: { en: "Love quiz", km: "សំណួរស្នេហ៍" },
  reasons: { en: "100 reasons", km: "ហេតុផល ១០០" },
  playlist: { en: "Our playlist", km: "បទចម្រៀងរបស់យើង" },
  question: { en: "The big question", km: "សំណួរសំខាន់" },
  planner: { en: "Plan our date", km: "រៀបចំការណាត់ជួប" },
  surprises: { en: "Little surprises", km: "ការភ្ញាក់ផ្អើលតូចៗ" },
  final: { en: "One last thing", km: "រឿងចុងក្រោយ" },
};

/** Page colour behind each chapter. */
export const chapterTones: Record<ChapterId, string> = {
  welcome: "#FCE7EF", letter: "#FFF9F4", quiz: "#FCE7EF", reasons: "#FFF9F4", playlist: "#F9D5E0",
  question: "#FCE7EF", planner: "#FFF9F4", surprises: "#FCE7EF", final: "#F9D5E0",
};
