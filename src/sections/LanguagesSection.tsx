"use client";

import { motion } from "framer-motion";

import { Badge } from "@/components/ui/badge";
import { SectionHeading } from "@/components/common/SectionHeading";
import { languages } from "@/data/highlights";

export function LanguagesSection() {
  return (
    <section id="languages" className="scroll-mt-24 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4">
        <SectionHeading
          eyebrow="Languages"
          title="Communication across teams and regions."
          description="Multilingual communication helps in client collaboration, operations coordination, and cross-functional execution."
        />

        <motion.div
          className="mt-8 flex flex-wrap gap-3"
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 0.5 }}
        >
          {languages.map((lang, idx) => (
            <Badge
              key={lang}
              variant={idx === 0 ? "primary" : "outline"}
              className="px-4 py-2 text-sm"
            >
              {lang}
            </Badge>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

