"use client";

import { motion } from "framer-motion";
import { ArrowUp } from "lucide-react";
import { useEffect, useState } from "react";

export function BackToTop() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 700);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.button
      initial={false}
      animate={show ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
      transition={{ duration: 0.25 }}
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className="fixed bottom-5 right-5 z-50 rounded-full border border-[var(--border)] bg-white/5 p-3 text-foreground backdrop-blur shadow-[0_0_60px_rgba(109,40,217,0.12)] hover:bg-white/10"
      aria-label="Back to top"
      style={{ pointerEvents: show ? "auto" : "none" }}
    >
      <ArrowUp className="h-4 w-4" />
    </motion.button>
  );
}

