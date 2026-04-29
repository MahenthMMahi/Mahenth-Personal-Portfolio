"use client";

import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";

import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

export function RoleTypewriter({ roles }: { roles: string[] }) {
  const reducedMotion = usePrefersReducedMotion();
  const normalizedRoles = useMemo(() => roles.filter(Boolean), [roles]);

  const [roleIndex, setRoleIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (reducedMotion) return;
    if (!normalizedRoles.length) return;

    const current = normalizedRoles[roleIndex] ?? "";

    const speed = deleting ? 25 : 55;
    const pause = deleting ? 350 : 900;

    const timer = window.setTimeout(() => {
      if (!deleting) {
        const nextChar = charIndex + 1;
        if (nextChar >= current.length) {
          setCharIndex(current.length);
          setDeleting(true);
        } else {
          setCharIndex(nextChar);
        }
      } else {
        const nextChar = charIndex - 1;
        if (nextChar <= 0) {
          setCharIndex(0);
          setDeleting(false);
          setRoleIndex((i) => (i + 1) % normalizedRoles.length);
        } else {
          setCharIndex(nextChar);
        }
      }
    }, deleting ? pause : speed);

    return () => window.clearTimeout(timer);
  }, [charIndex, deleting, roleIndex, normalizedRoles, reducedMotion]);

  const currentRole = normalizedRoles[roleIndex] ?? "";
  const visible = reducedMotion ? currentRole : currentRole.slice(0, charIndex);

  return (
    <span className="inline-flex items-center gap-2">
      <motion.span
        key={`${roleIndex}-${deleting}-${charIndex}`}
        className="inline-block bg-[linear-gradient(90deg,var(--accent-from),var(--accent-mid),var(--accent-to))] bg-clip-text text-transparent"
      >
        {visible}
      </motion.span>
      <motion.span
        className="inline-block h-4 w-[2px] rounded-full bg-[var(--accent-to)]"
        animate={{ opacity: [0, 1] }}
        transition={{ duration: 0.9, repeat: Infinity, ease: "easeInOut" }}
      />
    </span>
  );
}

