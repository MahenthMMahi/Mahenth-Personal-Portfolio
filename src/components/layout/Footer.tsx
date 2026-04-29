import Link from "next/link";

import { SocialIconLinks } from "@/components/social/SocialLinks";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[var(--border)] bg-white/0">
      <div className="mx-auto max-w-6xl px-4 py-10">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="space-y-2">
            <div className="text-sm font-semibold tracking-tight">Mahenth M</div>
            <div className="text-xs text-muted-foreground">
              Java Backend Developer • Spring Boot • Workflow Systems
            </div>
          </div>
          <div className="flex flex-col gap-3 sm:items-end">
            <SocialIconLinks />
            <div className="text-xs text-muted-foreground">
              © {year} Mahenth M. All rights reserved.
            </div>
            <Link
              href="/"
              className="text-xs text-muted-foreground hover:text-foreground"
            >
              Back to top
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

