import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium transition-colors backdrop-blur",
  {
    variants: {
      variant: {
        default:
          "border-[var(--border)] bg-white/60 text-foreground dark:bg-white/5 dark:text-white/90",
        primary: "border-transparent bg-[linear-gradient(90deg,var(--accent-from),var(--accent-mid),var(--accent-to))] text-white shadow-[0_12px_40px_rgba(109,40,217,0.35)]",
        outline: "bg-transparent text-foreground/80 hover:bg-white/5 dark:hover:bg-white/10",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return <div className={cn(badgeVariants({ variant }), className)} {...props} />;
}

