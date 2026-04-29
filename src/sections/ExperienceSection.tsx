"use client";

import { motion } from "framer-motion";
import { MapPin } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";
import { SectionHeading } from "@/components/common/SectionHeading";
import { experiences } from "@/data/experience";

export function ExperienceSection() {
  return (
    <section id="experience" className="scroll-mt-24 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4">
        <SectionHeading
          eyebrow="Experience"
          title="A cross-domain timeline of execution."
          description="From mechanical engineering and technical operations to Java backend development, startup building, and international business exposure."
        />

        <div className="relative mt-12 pl-6 sm:pl-12">
          <div className="absolute left-2 top-0 bottom-0 w-px bg-[var(--border)] sm:left-6" />

          <div className="space-y-6">
            {experiences.map((exp, idx) => (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-10%" }}
                transition={{ duration: 0.5, delay: idx * 0.04 }}
                className="relative"
              >
                <div className="absolute left-[-0.35rem] top-6 h-3 w-3 rounded-full bg-[linear-gradient(90deg,var(--accent-from),var(--accent-mid),var(--accent-to))] shadow-[0_0_50px_rgba(109,40,217,0.45)] sm:left-[-0.25rem]" />

                <Card className="overflow-hidden">
                  <CardContent className="p-6">
                    <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                      <div>
                        <div className="text-sm font-semibold text-muted-foreground">
                          {exp.company}
                        </div>
                        <h3 className="mt-1 text-lg font-semibold tracking-tight">
                          {exp.role}
                        </h3>
                        <div className="mt-2 flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
                          <span className="rounded-full border border-[var(--border)] bg-white/5 px-3 py-1">
                            {exp.start} — {exp.end}
                          </span>
                          {exp.location ? (
                            <span className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-white/5 px-3 py-1">
                              <MapPin className="h-4 w-4" />
                              {exp.location}
                            </span>
                          ) : null}
                        </div>
                      </div>
                    </div>

                    <ul className="mt-5 space-y-2 text-sm text-muted-foreground">
                      {exp.achievements.map((a, i) => (
                        <li key={i} className="flex gap-2">
                          <span className="mt-2 inline-flex h-1.5 w-1.5 rounded-full bg-[var(--accent-to)]" />
                          <span className="leading-6">{a}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

