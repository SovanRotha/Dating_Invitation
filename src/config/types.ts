export type Lang = "en" | "km";

/** Text in both languages. */
export type Localized = Record<Lang, string>;

export interface QuizQuestion {
  id: string;
  question: Localized;
  options: Localized[];
  /** Position of the right option, counted from 0. */
  answer: number;
  right: Localized;
  wrong: Localized;
}

export interface Track {
  id: string;
  title: string;
  artist: string;
  /** A file in /public, such as "/music/our-song.mp3". */
  src: string;
  /** Optional square picture in /public. Without one, artwork is drawn. */
  cover?: string;
}

export type ActivityIcon = "coffee" | "dinner" | "movie" | "picnic" | "walk";

export interface ItineraryStep {
  /** Minutes after the meeting time. */
  after: number;
  label: Localized;
}

export interface Activity {
  id: string;
  icon: ActivityIcon;
  label: Localized;
  dressCode: Localized;
  itinerary: ItineraryStep[];
}

export interface DateSuggestion {
  id: string;
  label: Localized;
  /** 0 is Sunday, 6 is Saturday. The next such day is offered. */
  weekday: number;
  /** 24-hour "HH:MM". */
  time: string;
}

export interface Place {
  id: string;
  label: Localized;
}

export interface Coupon {
  id: string;
  title: Localized;
  detail: Localized;
}

export type FlowerKind = "peony" | "tulip" | "daisy" | "lavender";

export interface BouquetFlower {
  kind: FlowerKind;
  name: Localized;
  meaning: Localized;
}

export interface InvitationConfig {
  herName: Localized;
  myName: Localized;
  khmerPronouns: { me: string; you: string };
  defaultLanguage: Lang;
  welcome: { greeting: Localized; lines: Localized[]; button: Localized };
  letter: { greeting: Localized; paragraphs: Localized[]; closing: Localized };
  quiz: QuizQuestion[];
  reasons: Localized[];
  playlist: Track[];
  voiceMessage: { src: string; title: Localized } | null;
  question: { text: Localized; yes: [Localized, Localized]; no: Localized; noDisappears: boolean; success: Localized; declined: Localized };
  dateSuggestions: DateSuggestion[];
  activities: Activity[];
  customActivity: Pick<Activity, "dressCode" | "itinerary">;
  locations: Place[];
  secrets: { gift: Localized; scratch: Localized; bouquet: Localized; fortunes: Localized[]; hiddenHearts: Localized[] };
  bouquetFlowers: BouquetFlower[];
  coupons: Coupon[];
  final: { message: Localized[]; signOff: Localized };
  /** Counted down to until she confirms a date, "YYYY-MM-DDTHH:MM", or null. */
  countdownDate: string | null;
}
