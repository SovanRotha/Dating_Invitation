"use client";

import { motion } from "framer-motion";
import { ui } from "@/config/ui";
import { useInvitation } from "@/providers/invitation-provider";

export function LoadingScreen() {
  const { t } = useInvitation();
  return (
    <motion.div role="status" exit={{ opacity: 0 }} transition={{ duration: 0.5 }} className="fixed inset-0 z-50 grid place-content-center justify-items-center gap-5 bg-blush">
      <svg viewBox="0 0 100 92" className="beat w-24" aria-hidden="true">
        <motion.path
          d="M50 86C18 62 6 46 6 29A22 22 0 0 1 50 21A22 22 0 0 1 94 29C94 46 82 62 50 86Z"
          fill="#EFA7BC" stroke="#B76E79" strokeWidth="4" strokeLinejoin="round"
          initial={{ pathLength: 0, fillOpacity: 0 }} animate={{ pathLength: 1, fillOpacity: 1 }} transition={{ duration: 1.1, ease: "easeInOut" }}
        />
      </svg>
      <p className="font-hand text-2xl">{t(ui.loading)}</p>
    </motion.div>
  );
}
