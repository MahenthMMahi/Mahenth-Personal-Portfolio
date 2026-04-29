"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, Send } from "lucide-react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { SectionHeading } from "@/components/common/SectionHeading";
import { SocialIconLinks } from "@/components/social/SocialLinks";
import { profile } from "@/data/profile";

const contactSchema = z.object({
  name: z.string().min(2, "Please enter your name."),
  email: z.string().email("Please enter a valid email."),
  message: z.string().min(10, "Message should be at least 10 characters."),
});

type ContactFormValues = z.infer<typeof contactSchema>;

export function ContactSection() {
  const [success, setSuccess] = useState(false);

  const form = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: "", email: "", message: "" },
    mode: "onChange",
  });

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = form;

  async function onSubmit() {
    // Placeholder submit. In production, connect to an API route / email service.
    await new Promise((r) => setTimeout(r, 900));
    setSuccess(true);
    reset();
    window.setTimeout(() => setSuccess(false), 3000);
  }

  return (
    <section id="contact" className="scroll-mt-24 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4">
        <SectionHeading
          eyebrow="Contact"
          title="Let’s build something premium."
          description="Send a message with clear validation and a smooth success experience."
        />

        <div className="mt-10 grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Card>
              <CardContent className="p-6 sm:p-7">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <div className="text-sm font-semibold text-muted-foreground">Quick links</div>
                    <div className="mt-1 text-lg font-semibold tracking-tight">Reach me fast</div>
                  </div>
                  <div className="rounded-2xl border border-[var(--border)] bg-white/5 px-3 py-2 text-xs text-muted-foreground">
                    {profile.location}
                  </div>
                </div>

                <div className="mt-5">
                  <SocialIconLinks size="md" />
                </div>

                <div className="mt-6 space-y-3 text-sm text-muted-foreground">
                  <div className="flex items-center justify-between gap-3">
                    <span>Email</span>
                    <a
                      href={`mailto:${profile.email}`}
                      className="text-foreground hover:underline"
                    >
                      {profile.email}
                    </a>
                  </div>
                  <div className="flex items-center justify-between gap-3">
                    <span>Phone</span>
                    <a
                      href={`tel:${profile.phone}`}
                      className="text-foreground hover:underline"
                    >
                      {profile.phone}
                    </a>
                  </div>
                  <div className="flex items-center justify-between gap-3">
                    <span>GitHub</span>
                    <a
                      href="https://github.com/MahenthMMahi"
                      target="_blank"
                      rel="noreferrer"
                      className="text-foreground hover:underline"
                    >
                      MahenthMMahi
                    </a>
                  </div>
                  <div className="flex items-center justify-between gap-3">
                    <span>Location</span>
                    <span className="text-foreground">{profile.location}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="lg:col-span-7">
            <Card className="relative overflow-hidden">
              <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[radial-gradient(circle_at_center,rgba(109,40,217,0.35),transparent_60%)] blur-3xl" />
              <CardContent className="p-6 sm:p-7">
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                  <div>
                    <label className="text-sm font-medium">Name</label>
                    <Input
                      className="mt-2"
                      placeholder="Your name"
                      {...register("name")}
                    />
                    {errors.name ? (
                      <div className="mt-2 text-xs text-red-400">
                        {errors.name.message}
                      </div>
                    ) : null}
                  </div>

                  <div>
                    <label className="text-sm font-medium">Email</label>
                    <Input
                      className="mt-2"
                      placeholder="you@example.com"
                      type="email"
                      {...register("email")}
                    />
                    {errors.email ? (
                      <div className="mt-2 text-xs text-red-400">
                        {errors.email.message}
                      </div>
                    ) : null}
                  </div>

                  <div>
                    <label className="text-sm font-medium">Message</label>
                    <Textarea
                      className="mt-2"
                      placeholder="Tell me what you want to build..."
                      {...register("message")}
                    />
                    {errors.message ? (
                      <div className="mt-2 text-xs text-red-400">
                        {errors.message.message}
                      </div>
                    ) : null}
                  </div>

                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <Button
                      type="submit"
                      disabled={isSubmitting}
                      className="rounded-full"
                    >
                      <Send className="h-4 w-4" />
                      {isSubmitting ? "Sending..." : "Send Message"}
                    </Button>
                    <div className="text-xs text-muted-foreground">
                      This demo validates input and shows a success animation.
                    </div>
                  </div>
                </form>

                <AnimatePresence>
                  {success ? (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      transition={{ duration: 0.35 }}
                      className="mt-6 rounded-[var(--radius)] border border-[var(--border)] bg-white/5 p-4"
                    >
                      <div className="flex items-center gap-3">
                        <CheckCircle2 className="h-5 w-5 text-[var(--accent-to)]" />
                        <div className="text-sm font-semibold">Message sent successfully</div>
                      </div>
                      <div className="mt-1 text-xs text-muted-foreground">
                        I’ll get back to you soon.
                      </div>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}

