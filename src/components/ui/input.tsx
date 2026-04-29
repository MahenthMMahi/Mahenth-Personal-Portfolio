import * as React from "react";

import { cn } from "@/lib/utils";

export type InputProps = React.InputHTMLAttributes<HTMLInputElement>;

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, ...props }, ref) => {
    return (
      <input
        ref={ref}
        type={type}
        className={cn(
          "h-11 w-full rounded-[var(--radius)] border border-[var(--border)] bg-[rgba(255,255,255,0.04)] px-4 py-2 text-sm text-foreground shadow-[0_0_0_1px_rgba(255,255,255,0.02)_inset] placeholder:text-muted-foreground outline-none backdrop-blur transition-colors focus-visible:ring-2 focus-visible:ring-[var(--ring)]",
          className
        )}
        {...props}
      />
    );
  }
);
Input.displayName = "Input";

