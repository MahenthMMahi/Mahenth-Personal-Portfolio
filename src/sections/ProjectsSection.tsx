"use client";

import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { FolderGit2, ExternalLink } from "lucide-react";
import { useMemo, useState } from "react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { SectionHeading } from "@/components/common/SectionHeading";
import { projectCategories, projects } from "@/data/projects";
import type { ProjectCategoryId } from "@/types/portfolio";

type Filter = "All" | ProjectCategoryId;

export function ProjectsSection() {
  const [filter, setFilter] = useState<Filter>("All");

  const filtered = useMemo(() => {
    if (filter === "All") return projects;
    return projects.filter((p) => p.category === filter);
  }, [filter]);

  return (
    <section id="projects" className="scroll-mt-24 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4">
        <SectionHeading
          eyebrow="Projects"
          title="Backend projects with operational impact."
          description="Workflow systems, healthcare operations, and backend platform modules designed to solve practical business problems."
        />

        <div className="mt-8 flex flex-wrap items-center gap-2">
          <Button
            variant={filter === "All" ? "default" : "secondary"}
            className="rounded-full"
            onClick={() => setFilter("All")}
          >
            All
          </Button>
          {projectCategories.map((cat) => (
            <Button
              key={cat}
              variant={filter === cat ? "default" : "secondary"}
              className="rounded-full"
              onClick={() => setFilter(cat)}
            >
              {cat}
            </Button>
          ))}
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {filtered.map((p, idx) => (
              <motion.div
                key={p.id}
                layout
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                transition={{ duration: 0.35, delay: idx * 0.03 }}
                whileHover={{ y: -4 }}
              >
                <Card className="group overflow-hidden p-0">
                  <div className="relative h-44 w-full bg-white/5">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(109,40,217,0.25),transparent_55%),radial-gradient(circle_at_80%_10%,rgba(34,211,238,0.18),transparent_50%)] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                    <div className="relative h-full">
                      <Image
                        src={p.imageSrc}
                        alt={p.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className="object-contain p-6 transition-transform duration-500 group-hover:scale-[1.04] dark:invert"
                        priority={idx < 2}
                      />
                    </div>
                    <div className="absolute left-4 top-4">
                      <Badge variant="primary">{p.category}</Badge>
                    </div>
                  </div>

                  <div className="p-6">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h3 className="text-lg font-semibold tracking-tight">{p.title}</h3>
                        <p className="mt-2 text-sm leading-7 text-muted-foreground">
                          {p.description}
                        </p>
                      </div>
                    </div>

                    <div className="mt-4 flex flex-wrap gap-2">
                      {p.tech.slice(0, 6).map((t) => (
                        <Badge key={t} variant="outline">
                          {t}
                        </Badge>
                      ))}
                    </div>

                    <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                      <div className="flex flex-wrap gap-2">
                        {p.links.live ? (
                          <Button
                            variant="secondary"
                            onClick={() => window.open(p.links.live!.href, "_blank", "noopener,noreferrer")}
                            className="rounded-full"
                          >
                            <ExternalLink className="h-4 w-4" />
                            {p.links.live.label}
                          </Button>
                        ) : null}
                        {p.links.github ? (
                          <Button
                            variant="outline"
                            onClick={() =>
                              window.open(p.links.github!.href, "_blank", "noopener,noreferrer")
                            }
                            className="rounded-full"
                          >
                            <FolderGit2 className="h-4 w-4" />
                            {p.links.github.label}
                          </Button>
                        ) : null}
                      </div>
                      <div className="text-xs text-muted-foreground">
                        Premium architecture • Smooth UX
                      </div>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

