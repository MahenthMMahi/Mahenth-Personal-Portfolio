import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { Slot } from "@radix-ui/react-slot";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)] disabled:pointer-events-none disabled:opacity-50 ring-offset-background",
  {
    variants: {
      variant: {
        default:
          "bg-[linear-gradient(90deg,var(--accent-from),var(--accent-mid),var(--accent-to))] text-white shadow-[0_0_0_1px_rgba(255,255,255,0.08)_inset,0_20px_60px_rgba(109,40,217,0.25)] hover:opacity-95",
        secondary:
          "bg-black/10 text-foreground shadow-[0_0_0_1px_rgba(15,23,42,0.12)_inset] backdrop-blur supports-[backdrop-filter]:bg-black/10 hover:bg-black/15 dark:bg-white/5 dark:hover:bg-white/10",
        outline:
          "bg-transparent text-foreground shadow-[0_0_0_1px_rgba(255,255,255,0.12)_inset] hover:bg-white/5 dark:hover:bg-white/10",
        ghost:
          "bg-transparent text-foreground hover:bg-black/5 dark:hover:bg-white/10",
        link: "bg-transparent text-foreground underline-offset-4 hover:underline",
      },
      size: {
        default: "h-11 px-5",
        sm: "h-9 px-4 text-xs",
        lg: "h-12 px-6 text-base",
        icon: "h-11 w-11 p-0",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, type, asChild = false, ...props }, ref) => {
    if (asChild) {
      return (
        <Slot
          className={cn(buttonVariants({ variant, size, className }))}
          {...props}
        />
      );
    }

    return (
      <button
        ref={ref}
        type={type ?? "button"}
        className={cn(buttonVariants({ variant, size, className }))}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

