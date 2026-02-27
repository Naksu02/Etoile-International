import * as React from "react";
import { cn } from "./utils";

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "outline" | "solid";
}

export const Badge = React.forwardRef<HTMLSpanElement, BadgeProps>(
  ({ className, variant = "outline", ...props }, ref) => (
    <span
      ref={ref}
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-medium tracking-wide",
        variant === "outline"
          ? "border-accent/50 bg-transparent text-accent"
          : "border-transparent bg-accent/15 text-accent",
        className
      )}
      {...props}
    />
  )
);

Badge.displayName = "Badge";

