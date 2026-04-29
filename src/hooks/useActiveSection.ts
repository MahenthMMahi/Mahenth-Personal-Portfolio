"use client";

import { useEffect, useState, useRef } from "react";
import type { SectionId } from "@/types/portfolio";

export function useActiveSection(sectionIds: SectionId[]) {
  const [active, setActive] = useState<SectionId>("home");
  const isClickingRef = useRef(false);

  useEffect(() => {
    const handleScroll = () => {
      if (isClickingRef.current) return;

      let newActiveId = sectionIds[0];
      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const id = sectionIds[i];
        const element = document.getElementById(id);
        if (element) {
          const rect = element.getBoundingClientRect();
          // If the top of the section is above the middle of the viewport
          if (rect.top <= window.innerHeight / 2) {
            newActiveId = id;
            break;
          }
        }
      }

      // If at the very bottom of the page, activate the last section
      if (window.innerHeight + Math.round(window.scrollY) >= document.documentElement.scrollHeight - 50) {
        newActiveId = sectionIds[sectionIds.length - 1];
      }

      setActive(newActiveId);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [sectionIds]);

  const setManualActive = (id: SectionId) => {
    setActive(id);
    isClickingRef.current = true;
    setTimeout(() => {
      isClickingRef.current = false;
    }, 800); // Wait for smooth scroll to finish
  };

  return { active, setManualActive };
}
