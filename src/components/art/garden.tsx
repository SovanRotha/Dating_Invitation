import { memo } from "react";
import { Bloom, Leaf, type Tone } from "./bloom";

/** x, y, size, tone. Back row first, so the front flowers overlap it. */
const FLOWERS: [number, number, number, Tone][] = [
  [70, 190, 1.2, "blush"], [215, 205, 1.05, "pink"], [350, 235, 1, "blush"], [480, 255, 0.95, "rose"], [610, 262, 1, "blush"], [735, 250, 0.95, "pink"], [860, 230, 1.05, "blush"], [990, 205, 1.05, "rose"], [1130, 180, 1.25, "blush"],
  [10, 290, 1.7, "rose"], [150, 315, 1.6, "pink"], [295, 335, 1.35, "rose"], [420, 350, 1.3, "pink"], [545, 358, 1.35, "blush"], [670, 356, 1.3, "rose"], [800, 340, 1.4, "pink"], [925, 325, 1.45, "blush"], [1060, 305, 1.65, "pink"], [1195, 280, 1.7, "rose"],
];
const LEAVES: [number, number, number, number][] = [
  [30, 150, -18, 1.3], [140, 165, 14, 1.2], [285, 200, -12, 1.1], [420, 225, 16, 1], [545, 235, -14, 1], [675, 232, 12, 1], [800, 215, -16, 1.1], [925, 190, 14, 1.1], [1060, 160, -12, 1.2], [1180, 140, 18, 1.3],
];

/** A bank of peonies along the bottom of the screen. Decoration only. */
export const Garden = memo(function Garden({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 1200 380" preserveAspectRatio="xMidYMax slice" aria-hidden="true" className={className}>
      {LEAVES.map(([x, y, turn, size], i) => (
        <g key={x} transform={`translate(${x} ${y + 60}) rotate(${turn}) scale(${size})`}><Leaf dark={i % 2 === 0} /></g>
      ))}
      <path d="M0 270Q300 330 600 335T1200 260V380H0z" fill="#93AB90" />
      {FLOWERS.map(([x, y, size, tone], i) => (
        <g key={`${x}-${y}`} className="sway" style={{ animationDelay: `${-(i % 7) * 0.9}s` }}>
          <g transform={`translate(${x} ${y}) rotate(${i * 37}) scale(${size})`}><Bloom tone={tone} /></g>
        </g>
      ))}
    </svg>
  );
});
