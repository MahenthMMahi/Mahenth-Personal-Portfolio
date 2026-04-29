"use client";

import { useEffect, useMemo, useState } from "react";
import { Menu, Sparkles } from "lucide-react";
import { motion } from "framer-motion";

import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/theme/ThemeToggle";
import { useActiveSection } from "@/hooks/useActiveSection";
import type { SectionId } from "@/types/portfolio";
import { cn } from "@/lib/utils";

const navItems: { id: SectionId; label: string }[] = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "difference", label: "Why Me" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "certificates", label: "Certificates" },
  { id: "languages", label: "Languages" },
  { id: "contact", label: "Contact" },
];

export function Navbar() {
  const sectionIds = useMemo(() => navItems.map((i) => i.id), []);
  const { active, setManualActive } = useActiveSection(sectionIds);

  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  function scrollToSection(id: SectionId) {
    const el = document.getElementById(id);
    if (!el) return;
    setMobileOpen(false);
    setManualActive(id);
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full border-b transition-all",
        scrolled
          ? "border-[var(--border)] bg-black/40 backdrop-blur supports-[backdrop-filter]:bg-black/30"
          : "border-transparent bg-transparent"
      )}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
        <button
          className="group flex items-center gap-2 rounded-full px-2 py-1 text-left transition hover:bg-white/5"
          onClick={() => scrollToSection("home")}
          aria-label="Go to top"
        >
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border)] bg-[rgba(109,40,217,0.08)] shadow-[0_0_40px_rgba(109,40,217,0.2)] transition group-hover:shadow-[0_0_60px_rgba(109,40,217,0.35)]">
            <Sparkles className="h-4 w-4 text-[var(--accent-from)]" />
          </span>
          <div className="hidden sm:block">
            <div className="text-sm font-semibold tracking-tight text-foreground">Mahenth M</div>
            <div className="text-xs text-muted-foreground">Java Backend • Spring Boot • Workflow Systems</div>
          </div>
        </button>

        <nav className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => {
            const isActive = active === item.id;
            return (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={cn(
                  "relative rounded-full px-3 py-2 text-sm transition",
                  isActive ? "text-foreground" : "text-muted-foreground hover:text-foreground"
                )}
              >
                {item.label}
                {isActive ? (
                  <motion.span
                    layoutId="navbar-active"
                    className="absolute inset-x-4 -bottom-1 h-[2px] rounded-full bg-[linear-gradient(90deg,var(--accent-from),var(--accent-mid),var(--accent-to))]"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                ) : null}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <div className="md:hidden">
            <Button
              variant="ghost"
              size="icon"
              aria-label="Open navigation menu"
              onClick={() => setMobileOpen((s) => !s)}
            >
              <Menu className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>

      {mobileOpen ? (
        <div className="border-t border-[var(--border)] bg-black/35 backdrop-blur md:hidden">
          <div className="mx-auto grid max-w-6xl grid-cols-2 gap-1 p-3">
            {navItems.map((item) => {
              const isActive = active === item.id;
              return (
                <button
                  key={item.id}
                  className={cn(
                    "rounded-xl px-3 py-3 text-left text-sm transition",
                    isActive
                      ? "bg-white/5 text-foreground"
                      : "text-muted-foreground hover:bg-white/5 hover:text-foreground"
                  )}
                  onClick={() => scrollToSection(item.id)}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>
      ) : null}
    </header>
  );
}

