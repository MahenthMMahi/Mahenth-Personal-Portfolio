"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

import { ParticleBackground } from "@/components/background/ParticleBackground";
import { RoleTypewriter } from "@/components/typography/RoleTypewriter";
import { Button } from "@/components/ui/button";
import { SocialIconLinks } from "@/components/social/SocialLinks";
import { profile } from "@/data/profile";

function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  el.scrollIntoView({ behavior: "smooth", block: "start" });
}

export function HeroSection() {
  const roles = [
    "Java Backend Developer",
    "Spring Boot Engineer",
    "Workflow Systems Builder",
    "Problem Solver",
  ];

  return (
    <section id="home" className="relative flex min-h-[100svh] items-center overflow-hidden">
      <ParticleBackground />

      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.08),transparent_55%)] dark:bg-[linear-gradient(180deg,rgba(0,0,0,0.2),transparent_55%)]" />

      {/* Floating blobs */}
      <motion.div
        aria-hidden="true"
        className="absolute -left-24 top-20 h-72 w-72 rounded-full bg-[radial-gradient(circle_at_center,rgba(109,40,217,0.35),transparent_60%)] blur-2xl"
        animate={{ y: [0, 18, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        aria-hidden="true"
        className="absolute -right-28 bottom-10 h-80 w-80 rounded-full bg-[radial-gradient(circle_at_center,rgba(34,211,238,0.25),transparent_60%)] blur-2xl"
        animate={{ y: [0, -16, 0] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="relative mx-auto w-full max-w-6xl px-4 pb-16 pt-28 sm:pt-32">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-3 rounded-full border border-[var(--border)] bg-white/5 px-4 py-2 text-xs text-muted-foreground backdrop-blur">
              <span className="inline-flex h-2 w-2 rounded-full bg-[var(--accent-to)] shadow-[0_0_30px_rgba(34,211,238,0.55)]" />
              Open to Java Backend opportunities
            </div>

            <h1 className="text-balance text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
              <span className="bg-[linear-gradient(90deg,var(--accent-from),var(--accent-mid),var(--accent-to))] bg-clip-text text-transparent">
                {profile.fullName}
              </span>
            </h1>

            <div className="text-lg text-muted-foreground sm:text-xl">
              <span className="inline-flex items-center gap-2">
                <span className="text-foreground"> {profile.roleTitleTagline}</span>
              </span>
              <div className="mt-2">
                Role:{" "}
                <RoleTypewriter roles={roles} />
              </div>
            </div>

            <p className="max-w-xl text-pretty text-sm leading-7 text-muted-foreground sm:text-base">
              Building scalable backend systems and solving real business problems through technology.
            </p>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <Button
                onClick={() => scrollToId("projects")}
                className="group"
              >
                View Projects <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
              </Button>

              <Button variant="secondary" asChild>
                <a href={profile.resumeHref} download className="inline-flex">
                  Download Resume
                </a>
              </Button>

              <Button variant="outline" onClick={() => scrollToId("contact")}>
                Contact Me
              </Button>
            </div>

            <SocialIconLinks className="mt-2" size="md" />
          </div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="relative"
          >
            <div className="relative mx-auto h-[320px] w-[320px] sm:h-[360px] sm:w-[360px]">
              {/* Glow ring */}
              <motion.div
                aria-hidden="true"
                className="absolute inset-0 rounded-full bg-[conic-gradient(from_180deg,rgba(109,40,217,0.9),rgba(37,99,235,0.8),rgba(34,211,238,0.75),rgba(109,40,217,0.9))] opacity-40 blur-xl"
                animate={{ rotate: [0, 360] }}
                transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
              />
              <div className="absolute inset-0 rounded-full border border-[var(--border)] bg-[rgba(255,255,255,0.03)] backdrop-blur" />

              <div className="absolute -inset-2 rounded-full border border-[var(--ring)] opacity-70 blur-sm" />

              <div className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-full">
                <Image
                  src="/images/profile-mahenth.svg"
                  alt="Mahenth M profile"
                  width={280}
                  height={280}
                  priority
                  className="h-[92%] w-[92%] object-contain drop-shadow-[0_25px_70px_rgba(109,40,217,0.35)]"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

