import { Bloom, Leaf, type Tone } from "@/components/art/bloom";
import type { Track } from "@/config/types";

const LOOKS: { sky: string; ground: string; tone: Tone }[] = [
  { sky: "#FCE7EF", ground: "#EFA7BC", tone: "rose" },
  { sky: "#573B48", ground: "#B76E79", tone: "blush" },
  { sky: "#B76E79", ground: "#573B48", tone: "pink" },
];

/** The song's own picture, or a drawn flower when it has none. */
export function Cover({ track, index }: { track: Track; index: number }) {
  // A plain img keeps adding covers simple: any file in /public works.
  // eslint-disable-next-line @next/next/no-img-element
  if (track.cover) return <img src={track.cover} alt="" className="h-full w-full object-cover" />;
  const look = LOOKS[index % LOOKS.length]!;
  return (
    <svg viewBox="0 0 200 200" className="h-full w-full" aria-hidden="true">
      <rect width="200" height="200" fill={look.sky} />
      <circle cx="100" cy="86" r="66" fill="#FFF9F4" opacity=".9" />
      <path d="M0 150Q60 126 110 146T200 138V200H0z" fill={look.ground} />
      <path d="M100 176V96" stroke="#7F9A80" strokeWidth="5" strokeLinecap="round" />
      <g transform="translate(100 164) rotate(-52) scale(.62)"><Leaf /></g><g transform="translate(100 156) rotate(50) scale(.56)"><Leaf dark /></g>
      <g transform="translate(100 84) scale(.92)"><Bloom tone={look.tone} /></g>
    </svg>
  );
}
