"use client";

import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";
import { Button } from "./button";

interface Props {
  title: string;
  lead?: string;
  children: ReactNode;
  /** The way on to the next chapter. */
  next?: { label: string; go: () => void };
  wide?: boolean;
}

/** The frame most chapters share: a title, the content, and one way forward. */
export function Chapter({ title, lead, children, next, wide }: Props) {
  return (
    <section className={`mx-auto flex min-h-svh w-full flex-col items-center justify-center px-5 pb-12 pt-24 ${wide ? "max-w-5xl" : "max-w-2xl"}`}>
      <h1 tabIndex={-1} className="text-balance text-center font-heading text-[clamp(2rem,6vw,3.25rem)] leading-tight">{title}</h1>
      {lead && <p className="mt-3 max-w-[48ch] text-center">{lead}</p>}
      <div className="mt-8 w-full">{children}</div>
      {next && (
        <div className="mt-10">
          <Button look="dark" onClick={next.go}>{next.label}<ArrowRight size={18} aria-hidden /></Button>
        </div>
      )}
    </section>
  );
}
