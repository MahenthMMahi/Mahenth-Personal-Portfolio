"use client";

import { motion } from "framer-motion";

import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { SectionHeading } from "@/components/common/SectionHeading";
import { skillCategories } from "@/data/skills";

export function SkillsSection() {
  return (
    <section id="skills" className="scroll-mt-24 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4">
        <SectionHeading
          eyebrow="Skills"
          title="Backend-first capabilities with practical depth."
          description="Realistic, production-oriented skills across backend development, data, tooling, engineering, and business operations."
        />

        <div className="mt-10 grid gap-5 lg:grid-cols-2">
          {skillCategories.map((cat) => (
            <motion.div
              key={cat.id}
              whileInView={{ opacity: 1, y: 0 }}
              initial={{ opacity: 0, y: 14 }}
              transition={{ duration: 0.55, ease: "easeOut" }}
              viewport={{ once: true, margin: "-10%" }}
            >
              <Card className="p-6">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="text-sm font-semibold text-muted-foreground">
                      {cat.title}
                    </div>
                    <div className="mt-1 text-base font-semibold tracking-tight">
                      {cat.description}
                    </div>
                  </div>
                  <Badge variant="primary">{cat.title}</Badge>
                </div>

                <div className="mt-6 space-y-5">
                  {cat.items.map((item) => (
                    <div key={item.name} className="space-y-2">
                      <div className="flex items-center justify-between gap-3">
                        <div className="text-sm font-medium">{item.name}</div>
                        <div className="text-xs text-muted-foreground">{item.level}%</div>
                      </div>

                      <div className="h-2 rounded-full bg-white/5 ring-1 ring-[var(--border)] overflow-hidden">
                        <motion.div
                          className="h-full rounded-full bg-[linear-gradient(90deg,var(--accent-from),var(--accent-mid),var(--accent-to))]"
                          initial={{ width: 0 }}
                          whileInView={{ width: `${item.level}%` }}
                          viewport={{ once: true, margin: "-10%" }}
                          transition={{ duration: 0.9, ease: "easeOut" }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

