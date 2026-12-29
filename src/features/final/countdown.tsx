"use client";

import { useEffect, useState } from "react";
import { ui } from "@/config/ui";
import { toDay } from "@/lib/date";
import { useInvitation } from "@/providers/invitation-provider";

/** Counts down to the date. Shows nothing once that day is over. */
export function Countdown({ to }: { to: Date }) {
  const { t } = useInvitation();
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  }, []);

  const left = Math.floor((to.getTime() - now) / 1000);
  if (left <= 0) return toDay(to) === toDay(new Date(now)) ? <p className="font-hand text-3xl">{t(ui.countdownNow)}</p> : null;
  const parts = [
    { label: ui.days, value: Math.floor(left / 86400) }, { label: ui.hours, value: Math.floor(left / 3600) % 24 },
    { label: ui.minutes, value: Math.floor(left / 60) % 60 }, { label: ui.seconds, value: left % 60 },
  ];
  return (
    <div role="timer" aria-label={t(ui.countdown)}>
      <p className="font-hand text-2xl">{t(ui.countdown)}</p>
      <dl className="mt-2 grid grid-cols-4 gap-2 sm:gap-3">
        {parts.map(({ label, value }) => (
          <div key={label.en} className="flex flex-col-reverse rounded-2xl bg-white/85 px-2 py-3 shadow-soft">
            <dt className="text-sm">{t(label)}</dt><dd className="font-heading text-[clamp(1.7rem,7vw,2.6rem)] leading-tight tabular-nums">{value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
