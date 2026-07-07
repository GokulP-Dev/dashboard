import type { HTMLAttributes } from "react";
import { cn } from "@/lib/cn";

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  tone?: "navy" | "amber" | "teal" | "rose";
}

const TONE_MAP: Record<NonNullable<BadgeProps["tone"]>, string> = {
  navy: "bg-navy/10 text-navy border-navy/30",
  amber: "bg-amber/15 text-amber border-amber/40",
  teal: "bg-teal/10 text-teal border-teal/30",
  rose: "bg-rose/10 text-rose border-rose/30",
};

export function Badge({ tone = "navy", className, ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        "font-data text-[11px] uppercase tracking-wide px-2 py-0.5 rounded-full border",
        TONE_MAP[tone],
        className
      )}
      {...props}
    />
  );
}
