import type { ReactNode } from "react";
import { Bloom, Leaf } from "@/components/art/bloom";
import { CookieHalf } from "./fortune-cookie";
import { GiftBox } from "./mystery-gift";

export type SurpriseId = "gift" | "scratch" | "bouquet" | "coupons" | "fortune" | "hearts";

export const HEART = "M0 18C-17 5-22-3-22-10A11 11 0 0 1 0-14A11 11 0 0 1 22-10C22-3 17 5 0 18Z";

const ART: Record<SurpriseId, { ground: string; art: ReactNode }> = {
  gift: { ground: "#F9D5E0", art: <g transform="translate(48 26) scale(.52)"><GiftBox /></g> },
  scratch: {
    ground: "#573B48",
    art: <g transform="rotate(-8 100 75)"><rect x="42" y="37" width="116" height="76" rx="10" fill="#FFF9F4" /><rect x="52" y="47" width="96" height="56" rx="6" fill="#EFA7BC" /><path d="M66 92L92 58L98 90L122 56L128 84" fill="none" stroke="#FFF9F4" strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" /></g>,
  },
  bouquet: {
    ground: "#FCE7EF",
    art: <><g transform="translate(78 96) rotate(-34)"><Leaf dark /></g><g transform="translate(122 96) rotate(34)"><Leaf /></g><path d="M66 74L100 146L134 74Z" fill="#B76E79" /><g transform="translate(74 66) scale(.6)"><Bloom tone="rose" /></g><g transform="translate(126 66) scale(.6)"><Bloom tone="pink" /></g><g transform="translate(100 50) scale(.66)"><Bloom tone="blush" /></g></>,
  },
  coupons: {
    ground: "#EFA7BC",
    art: <>{[-12, 7].map((turn, i) => <g key={turn} transform={`rotate(${turn} 100 75)`}><path d="M36 46H164V64A11 11 0 0 0 164 86V104H36V86A11 11 0 0 0 36 64Z" fill={i ? "#FFF9F4" : "#B76E79"} />{i === 1 && <><path d="M128 52V98" stroke="#EFA7BC" strokeWidth="2.5" strokeDasharray="5 5" /><path d={HEART} transform="translate(82 75)" fill="#B76E79" /></>}</g>)}</>,
  },
  fortune: { ground: "#FBE3CC", art: <g transform="translate(100 82) scale(.7)"><g transform="translate(3 0)"><CookieHalf side="left" /></g><g transform="translate(-3 0)"><CookieHalf side="right" /></g></g> },
  hearts: {
    ground: "#C6D3BF",
    art: <><g transform="translate(42 118) scale(1.05)"><Bloom tone="pink" /></g><path d={HEART} transform="translate(100 70) rotate(-10) scale(1.2)" fill="#B76E79" /><g transform="translate(160 122) scale(1.1)"><Bloom tone="blush" /></g><g transform="translate(103 140) scale(.95)"><Bloom tone="rose" /></g></>,
  },
};

export function TileArt({ id }: { id: SurpriseId }) {
  const { ground, art } = ART[id];
  return <svg viewBox="0 0 200 150" className="block w-full" aria-hidden="true"><rect width="200" height="150" fill={ground} />{art}</svg>;
}
