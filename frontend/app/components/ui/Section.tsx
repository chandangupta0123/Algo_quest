// Copyright 2026 AlgoUniversity YC S21
// SPDX-License-Identifier: Apache-2.0
import { forwardRef, type HTMLAttributes } from "react";
import { cn } from "~/lib/utils";

export interface SectionProps extends HTMLAttributes<HTMLElement> {
  variant?: "default" | "muted" | "gradient" | "dark";
  padding?: "sm" | "md" | "lg";
}

const Section = forwardRef<HTMLElement, SectionProps>(
  ({ className, variant = "default", padding = "lg", ...props }, ref) => {
    const variants = {
      default: "bg-background",
      muted: "bg-surface-1",
      gradient: "gradient-bg text-white",
      dark: "bg-[#020617] text-white",
    };

    const paddings = {
      sm: "py-12",
      md: "py-16",
      lg: "py-20 lg:py-28",
    };

    return (
      <section
        ref={ref}
        className={cn(variants[variant], paddings[padding], className)}
        {...props}
      />
    );
  }
);

Section.displayName = "Section";

export { Section };
