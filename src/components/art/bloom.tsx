import { memo } from "react";

export type Tone = "pink" | "blush" | "rose";

const TONES: Record<Tone, [string, string, string, string]> = {
  pink: ["#F6C3D1", "#EFA7BC", "#DD8BA2", "#F8DDA8"],
  blush: ["#FFFFFF", "#FCE7EF", "#F4C6D4", "#F2C879"],
  rose: ["#D08C98", "#B76E79", "#9C5560", "#F6C3D1"],
};

const petal = (r: number) => `M0 0C${-0.62 * r} ${-0.2 * r} ${-0.6 * r} ${-0.98 * r} 0 ${-r}C${0.6 * r} ${-0.98 * r} ${0.62 * r} ${-0.2 * r} 0 0Z`;
const RINGS = [{ n: 8, r: 50, turn: 0 }, { n: 7, r: 37, turn: 22 }, { n: 5, r: 24, turn: 8 }];

/** A layered peony, 100 units wide, centred on 0,0. */
export const Bloom = memo(function Bloom({ tone = "pink" }: { tone?: Tone }) {
  const colors = TONES[tone];
  return (
    <g>
      {RINGS.map(({ n, r, turn }, ring) => (
        <g key={r} fill={colors[ring]} stroke={colors[Math.min(ring + 1, 2)]} strokeWidth="1">
          {Array.from({ length: n }, (_, i) => <path key={i} d={petal(r)} transform={`rotate(${turn + (i * 360) / n})`} />)}
        </g>
      ))}
      <circle r="7" fill={colors[3]} />
    </g>
  );
});

export function Leaf({ dark = false }: { dark?: boolean }) {
  return (
    <g>
      <path d="M0 0C-22 -22 -20 -58 0 -84C20 -58 22 -22 0 0Z" fill={dark ? "#7F9A80" : "#A5BB9F"} />
      <path d="M0 0V-72" stroke="#fff" strokeOpacity=".45" strokeWidth="1.5" />
    </g>
  );
}
