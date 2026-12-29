import type { ReactNode } from "react";
import { Bloom } from "@/components/art/bloom";
import type { FlowerKind } from "@/config/types";

/** Flower heads, about 100 units wide, centred on 0,0. */
const HEADS: Record<FlowerKind, ReactNode> = {
  peony: <Bloom tone="pink" />,
  tulip: <g><path d="M-32-28Q-20-20-14-44Q0-30 14-44Q20-20 32-28Q42 34 0 40Q-42 34-32-28Z" fill="#B76E79" /><path d="M0-50Q26-10 14 38Q0 44-14 38Q-26-10 0-50Z" fill="#D98497" /></g>,
  daisy: <g>{Array.from({ length: 12 }, (_, i) => <ellipse key={i} cy="-28" rx="9" ry="20" fill="#fff" stroke="#F6C3D1" transform={`rotate(${i * 30})`} />)}<circle r="13" fill="#F2C879" /></g>,
  lavender: <g fill="#A58BB8">{[-52, -38, -24, -10, 4, 18].map((y, i) => <g key={y}><ellipse cx={-8 - i} cy={y} rx="9" ry="7" /><ellipse cx={8 + i} cy={y} rx="9" ry="7" fill="#8E73A3" /></g>)}<ellipse cy="-62" rx="7" ry="9" /></g>,
};

export const FlowerHead = ({ kind }: { kind: FlowerKind }) => HEADS[kind];
