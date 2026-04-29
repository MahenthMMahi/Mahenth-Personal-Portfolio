"use client";

import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { useReducedMotion } from "framer-motion";
import type React from "react";

export function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const reduced = useReducedMotion();
  const hiddenState = { opacity: 0, y: reduced ? 0 : 8 };
  const exitState = { opacity: 0, y: reduced ? 0 : -8 };

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={pathname}
        initial={hiddenState}
        animate={{ opacity: 1, y: 0 }}
        exit={exitState}
        transition={{ duration: 0.35 }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}

