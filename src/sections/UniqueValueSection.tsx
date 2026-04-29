"use client";

import { motion } from "framer-motion";
import { BrainCog, Globe2, Gauge, Factory, Lightbulb } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";
import { SectionHeading } from "@/components/common/SectionHeading";
import { uniqueValuePoints } from "@/data/highlights";

const icons = [BrainCog, Factory, Lightbulb, Gauge, Globe2];

export function UniqueValueSection() {
  return (
    <section id="difference" className="scroll-mt-24 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4">
        <SectionHeading
          eyebrow="Why I'm Different"
          title="A backend engineer with real-world breadth."
          description="Technical depth plus business and operations context for building practical systems that actually work in production environments."
        />

        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {uniqueValuePoints.map((point, idx) => {
            const Icon = icons[idx % icons.length];
            return (
              <motion.div
                key={point.title}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-10%" }}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
              >
                <Card className="h-full">
                  <CardContent className="p-6">
                    <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-[var(--border)] bg-white/5">
                      <Icon className="h-5 w-5 text-[var(--accent-mid)]" />
                    </div>
                    <h3 className="mt-4 text-base font-semibold tracking-tight">{point.title}</h3>
                    <p className="mt-2 text-sm leading-7 text-muted-foreground">{point.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

