"use client";

import { motion, useSpring } from "framer-motion";
import { useScrollProgress } from "@/hooks/useScrollProgress";

export function ScrollProgressBar() {
  const progress = useScrollProgress();
  const spring = useSpring(progress, { stiffness: 120, damping: 18 });

  return (
    <div className="pointer-events-none fixed left-0 top-0 z-50 h-1 w-full">
      <motion.div
        className="h-full bg-[linear-gradient(90deg,var(--accent-from),var(--accent-mid),var(--accent-to))] shadow-[0_0_40px_rgba(109,40,217,0.35)]"
        style={{ scaleX: spring, transformOrigin: "0% 50%" }}
      />
    </div>
  );
}

