"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Eye, Download } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { SectionHeading } from "@/components/common/SectionHeading";
import { certificates } from "@/data/certificates";

export function CertificatesSection() {
  return (
    <section id="certificates" className="scroll-mt-24 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4">
        <SectionHeading
          eyebrow="Certificates"
          title="Certifications (placeholder for updates)."
          description="A premium section ready for your verified certificates and downloadable credentials."
        />

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {certificates.map((c, idx) => (
            <motion.div
              key={c.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 0.5, delay: idx * 0.04 }}
              className="h-full"
            >
              <Card className="h-full overflow-hidden p-0">
                <div className="relative h-44 w-full bg-white/5">
                  <Image
                    src={c.imageSrc}
                    alt={c.title}
                    fill
                    sizes="(max-width: 768px) 50vw, 25vw"
                    className="object-contain p-5"
                    unoptimized
                    priority={idx < 2}
                  />
                </div>
                <CardContent className="p-6">
                  <Badge variant="primary" className="mb-3">
                    {c.date}
                  </Badge>
                  <div className="text-base font-semibold tracking-tight">{c.title}</div>
                  <div className="mt-1 text-sm text-muted-foreground">{c.issuer}</div>

                  <div className="mt-5 flex gap-2">
                    <Button
                      variant="outline"
                      className="flex-1 rounded-full"
                      onClick={() => {
                        if (c.credentialUrl) window.open(c.credentialUrl, "_blank", "noopener,noreferrer");
                      }}
                      disabled={!c.credentialUrl}
                    >
                      <Eye className="mr-2 h-4 w-4" />
                      View
                    </Button>
                    <Button
                      variant="secondary"
                      className="rounded-full"
                      onClick={() => {
                        // Placeholder download action.
                        // In a real app, link this to a PDF in `/public`.
                        if (c.credentialUrl) window.open(c.credentialUrl, "_blank", "noopener,noreferrer");
                      }}
                      disabled={!c.credentialUrl}
                      aria-label="Download certificate"
                    >
                      <Download className="h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

