import * as React from "react";

import { cn } from "@/lib/utils";

export type TextareaProps = React.TextareaHTMLAttributes<HTMLTextAreaElement>;

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, ...props }, ref) => {
    return (
      <textarea
        ref={ref}
        className={cn(
          "min-h-[120px] w-full resize-none rounded-[var(--radius)] border border-[var(--border)] bg-[rgba(255,255,255,0.04)] px-4 py-3 text-sm text-foreground shadow-[0_0_0_1px_rgba(255,255,255,0.02)_inset] placeholder:text-muted-foreground outline-none backdrop-blur transition-colors focus-visible:ring-2 focus-visible:ring-[var(--ring)]",
          className
        )}
        {...props}
      />
    );
  }
);
Textarea.displayName = "Textarea";

