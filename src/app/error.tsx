"use client";

import { Button } from "@/components/ui/button";
import { ui } from "@/config/ui";
import { useInvitation } from "@/providers/invitation-provider";

export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  const { t } = useInvitation();
  return (
    <main className="grid min-h-svh place-content-center gap-4 p-6 text-center">
      <h1 className="font-heading text-4xl">{t(ui.errorTitle)}</h1>
      <p>{t(ui.errorBody)}</p>
      <div><Button onClick={reset}>{t(ui.retry)}</Button></div>
    </main>
  );
}
