"use client";

import { motion } from "framer-motion";
import { BriefcaseBusiness, ShieldCheck, Workflow } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { SectionHeading } from "@/components/common/SectionHeading";
import { AnimatedCounter } from "@/components/feedback/AnimatedCounter";

const strengths = [
  {
    icon: ShieldCheck,
    title: "Backend Reliability",
    description:
      "Scalable backend systems, secure APIs, and practical optimization for real operations.",
  },
  {
    icon: BriefcaseBusiness,
    title: "Cross-domain Execution",
    description:
      "Software, engineering, startup, and business operations exposure that sharpens product decisions.",
  },
  {
    icon: Workflow,
    title: "Workflow Thinking",
    description:
      "Strong understanding of processes and workflow automation for healthcare and business domains.",
  },
];

export function AboutSection() {
  return (
    <section id="about" className="scroll-mt-24 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="About Me"
              title="Backend-focused engineer with cross-domain depth."
              description="Java backend developer with practical experience across software, engineering, operations, and business execution."
            />

            <div className="mt-8 space-y-5">
              <p className="text-sm leading-7 text-muted-foreground sm:text-base">
                I started in engineering, moved into software development, and gained business experience internationally.
                This gives me a unique ability to understand systems, operations, and user needs while building practical
                technology solutions.
              </p>
              <div className="flex flex-wrap gap-2">
                <Badge variant="primary">Java</Badge>
                <Badge variant="outline">Spring Boot</Badge>
                <Badge variant="outline">Workflow Systems</Badge>
                <Badge variant="outline">Operations Understanding</Badge>
              </div>

              <div className="rounded-[var(--radius)] border border-[var(--border)] bg-white/5 p-5 backdrop-blur">
                <div className="text-sm font-semibold tracking-tight">Career goal</div>
                <p className="mt-1 text-sm leading-6 text-muted-foreground">
                  Build high-impact backend products that solve real operational problems and scale across domains.
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 0.6 }}
              className="grid gap-4 sm:grid-cols-2"
            >
              {strengths.map((s) => (
                <Card key={s.title} className="p-0">
                  <CardContent className="p-6">
                    <div className="flex items-center gap-3">
                      <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-[var(--border)] bg-white/5 shadow-[0_0_60px_rgba(109,40,217,0.12)]">
                        <s.icon className="h-5 w-5 text-[var(--accent-mid)]" />
                      </div>
                      <div>
                        <div className="text-sm font-semibold tracking-tight">{s.title}</div>
                        <div className="mt-1 text-xs text-muted-foreground">Strength</div>
                      </div>
                    </div>
                    <p className="mt-4 text-sm leading-7 text-muted-foreground">
                      {s.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </motion.div>

            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              <Card>
                <CardContent className="p-6">
                  <div className="text-xs font-semibold text-muted-foreground">Experience</div>
                  <div className="mt-2 text-3xl font-semibold tracking-tight">
                    <AnimatedCounter value={4} suffix="+" durationMs={900} />
                  </div>
                  <div className="mt-1 text-sm text-muted-foreground">Years in backend/software</div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <div className="text-xs font-semibold text-muted-foreground">Focus</div>
                  <div className="mt-2 text-3xl font-semibold tracking-tight">
                    <AnimatedCounter value={4} suffix="+" durationMs={900} />
                  </div>
                  <div className="mt-1 text-sm text-muted-foreground">Domains covered</div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <div className="text-xs font-semibold text-muted-foreground">Quality</div>
                  <div className="mt-2 text-3xl font-semibold tracking-tight">
                    <AnimatedCounter value={3} suffix="+" durationMs={900} />
                  </div>
                  <div className="mt-1 text-sm text-muted-foreground">Years Java backend</div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

