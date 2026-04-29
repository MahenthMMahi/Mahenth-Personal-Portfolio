import {
  FolderGit2,
  BriefcaseBusiness,
  Mail,
  Code2,
  X as XIcon,
} from "lucide-react";
import Link from "next/link";
import type React from "react";

import type { SocialKey } from "@/types/portfolio";
import { socialLinks } from "@/data/profile";
import { cn } from "@/lib/utils";

const iconByKey: Record<SocialKey, React.ComponentType<{ className?: string }>> = {
  github: FolderGit2,
  linkedin: BriefcaseBusiness,
  leetcode: Code2,
  x: XIcon,
};

export function SocialIconLinks({ className, size = "sm" }: { className?: string; size?: "sm" | "md" }) {
  const px = size === "md" ? "h-10 w-10" : "h-9 w-9";
  const iconSize = size === "md" ? "h-4 w-4" : "h-4 w-4";

  return (
    <div className={cn("flex items-center gap-3", className)}>
      {socialLinks.map((s) => {
        const Icon = iconByKey[s.key];
        return (
          <Link
            key={s.key}
            href={s.href}
            target="_blank"
            rel="noreferrer"
            className={cn(
              "inline-flex items-center justify-center rounded-full border border-[var(--border)] bg-white/5 p-0.5 shadow-[0_0_0_1px_rgba(255,255,255,0.02)_inset] transition hover:shadow-[0_0_50px_rgba(109,40,217,0.35)] hover:bg-white/10"
            )}
            aria-label={s.label}
          >
            <Icon className={`${px} hidden`} />
            <span className={cn("inline-flex items-center justify-center rounded-full", px, "bg-transparent")}>
              <Icon className={iconSize} />
            </span>
          </Link>
        );
      })}
      <Link
        href="mailto:your-mahenthvtra@gmail.com"
        className="inline-flex items-center justify-center rounded-full border border-[var(--border)] bg-white/5 p-0.5 transition hover:bg-white/10 hover:shadow-[0_0_50px_rgba(34,211,238,0.25)]"
        aria-label="Email"
      >
        <Mail className="h-4 w-4" />
      </Link>
    </div>
  );
}

