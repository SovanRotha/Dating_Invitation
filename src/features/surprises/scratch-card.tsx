"use client";

import { useCallback, useEffect, useRef, useState, type PointerEvent } from "react";
import { Button } from "@/components/ui/button";
import { invitation } from "@/config/invitation";
import { ui } from "@/config/ui";
import { heartsFrom } from "@/lib/confetti";
import { useInvitation } from "@/providers/invitation-provider";

const COLS = 16, ROWS = 9;

export function ScratchCard() {
  const { t, sfx } = useInvitation();
  const canvas = useRef<HTMLCanvasElement>(null);
  const last = useRef<{ x: number; y: number } | null>(null);
  const cleared = useRef(new Set<number>());
  const [done, setDone] = useState(false);

  useEffect(() => {
    const el = canvas.current;
    const ctx = el?.getContext("2d");
    if (!el || !ctx) return;
    const { width, height } = el.getBoundingClientRect();
    el.width = el.clientWidth * 2 || width * 2;
    el.height = el.clientHeight * 2 || height * 2;
    ctx.fillStyle = "#EFA7BC";
    ctx.fillRect(0, 0, el.width, el.height);
    ctx.fillStyle = "#F6C3D1";
    for (let y = 0, row = 0; y < el.height + 60; y += 62, row++) {
      for (let x = row % 2 ? 42 : 0; x < el.width + 60; x += 84) {
        ctx.beginPath();
        ctx.moveTo(x, y + 14);
        ctx.bezierCurveTo(x - 26, y - 4, x - 12, y - 20, x, y - 6);
        ctx.bezierCurveTo(x + 12, y - 20, x + 26, y - 4, x, y + 14);
        ctx.fill();
      }
    }
  }, []);

  const reveal = useCallback(() => {
    if (done) return;
    setDone(true);
    sfx("sparkle");
    if (canvas.current) heartsFrom(canvas.current, 24);
  }, [done, sfx]);

  const scratch = (e: PointerEvent<HTMLCanvasElement>) => {
    const el = e.currentTarget;
    const ctx = el.getContext("2d");
    if (!ctx || done || !last.current) return;
    const box = el.getBoundingClientRect();
    const x = ((e.clientX - box.left) / box.width) * el.width;
    const y = ((e.clientY - box.top) / box.height) * el.height;
    ctx.globalCompositeOperation = "destination-out";
    ctx.lineWidth = 84;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(last.current.x, last.current.y);
    ctx.lineTo(x, y);
    ctx.stroke();
    // Follow the stroke on a coarse grid. Much cheaper than reading pixels back.
    const from = last.current;
    for (let i = 0; i <= 6; i++) {
      const c = Math.floor(((from.x + ((x - from.x) * i) / 6) / el.width) * COLS);
      const r = Math.floor(((from.y + ((y - from.y) * i) / 6) / el.height) * ROWS);
      for (const row of [r - 1, r, r + 1]) if (c >= 0 && c < COLS && row >= 0 && row < ROWS) cleared.current.add(row * COLS + c);
    }
    last.current = { x, y };
    if (cleared.current.size > COLS * ROWS * 0.55) reveal();
  };

  return (
    <div className="text-center">
      <div className="card relative mx-auto aspect-[16/10] w-full max-w-lg overflow-hidden bg-cream">
        <p aria-hidden={!done} className="absolute inset-0 grid place-items-center text-balance p-8 font-hand text-[clamp(1.5rem,6vw,2.2rem)] leading-normal">{t(invitation.secrets.scratch)}</p>
        <canvas
          ref={canvas} aria-hidden="true"
          onPointerDown={(e) => { const b = e.currentTarget.getBoundingClientRect(); e.currentTarget.setPointerCapture(e.pointerId); last.current = { x: ((e.clientX - b.left) / b.width) * e.currentTarget.width, y: ((e.clientY - b.top) / b.height) * e.currentTarget.height }; scratch(e); }}
          onPointerMove={scratch} onPointerUp={() => { last.current = null; }} onPointerCancel={() => { last.current = null; }}
          className={`absolute inset-0 h-full w-full touch-none transition-opacity duration-700 ${done ? "pointer-events-none opacity-0" : ""}`}
        />
      </div>
      <div className="mt-5 min-h-12">{!done && <Button look="quiet" onClick={reveal}>{t(ui.scratchReveal)}</Button>}</div>
    </div>
  );
}
