"use client";

import { useEffect, useRef } from "react";

interface Piece { x: number; y: number; size: number; speed: number; drift: number; phase: number; turn: number; heart: boolean; color: string }

const COLORS = ["#EFA7BC", "#F6C3D1", "#FFFFFF", "#D98497"];
const random = (min: number, max: number) => min + Math.random() * (max - min);

const create = (w: number, h: number): Piece => {
  const heart = Math.random() < 0.35;
  return {
    x: random(0, w), y: random(0, h), size: random(7, 14), speed: random(14, 34) * (heart ? -1 : 1), drift: random(8, 26),
    phase: random(0, 6.28), turn: random(-0.6, 0.6), heart, color: COLORS[Math.floor(random(0, COLORS.length))] ?? "#EFA7BC",
  };
};

/**
 * Petals fall and hearts float up behind everything. One canvas, few pieces,
 * and it stops when the tab is hidden or the visitor prefers less motion.
 */
export function Ambient({ lively }: { lively: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let w = 0, h = 0, frame = 0, last = 0;
    let pieces: Piece[] = [];
    const resize = () => {
      const scale = Math.min(devicePixelRatio, 1.5);
      w = innerWidth; h = innerHeight;
      canvas.width = w * scale; canvas.height = h * scale;
      ctx.setTransform(scale, 0, 0, scale, 0, 0);
      const count = Math.round((w < 640 ? 16 : 30) * (lively ? 1 : 0.45));
      if (pieces.length !== count) pieces = Array.from({ length: count }, () => create(w, h));
    };
    const draw = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      ctx.clearRect(0, 0, w, h);
      for (const p of pieces) {
        p.y += p.speed * dt;
        p.phase += dt;
        if (p.y > h + 20) { p.y = -20; p.x = random(0, w); }
        if (p.y < -20) { p.y = h + 20; p.x = random(0, w); }
        ctx.save();
        ctx.translate(p.x + Math.sin(p.phase) * p.drift, p.y);
        ctx.rotate(p.heart ? Math.sin(p.phase) * 0.2 : p.phase * p.turn);
        ctx.globalAlpha = 0.75;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        const s = p.size;
        if (p.heart) {
          ctx.moveTo(0, s * 0.8);
          ctx.bezierCurveTo(-s * 1.5, -s * 0.2, -s * 0.7, -s * 1.1, 0, -s * 0.35);
          ctx.bezierCurveTo(s * 0.7, -s * 1.1, s * 1.5, -s * 0.2, 0, s * 0.8);
        } else {
          ctx.scale(1, 0.55 + 0.35 * Math.sin(p.phase * 1.3));
          ctx.moveTo(-s, 0);
          ctx.bezierCurveTo(-s * 0.4, -s, s * 0.8, -s * 0.8, s, 0);
          ctx.bezierCurveTo(s * 0.7, s * 0.6, -s * 0.4, s * 0.7, -s, 0);
        }
        ctx.fill();
        ctx.restore();
      }
      frame = requestAnimationFrame(draw);
    };
    const start = () => { cancelAnimationFrame(frame); if (!document.hidden) { last = performance.now(); frame = requestAnimationFrame(draw); } };
    resize();
    start();
    addEventListener("resize", resize);
    document.addEventListener("visibilitychange", start);
    return () => { cancelAnimationFrame(frame); removeEventListener("resize", resize); document.removeEventListener("visibilitychange", start); };
  }, [lively]);

  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none fixed inset-0 h-full w-full" />;
}
