import type { LabelHTMLAttributes } from "react";
import { cn } from "@/lib/cn";

/** Eyebrow-style label. Renders a <label> so it can optionally be
 *  associated with a form control via `htmlFor`. */
export function Label({ className, ...props }: LabelHTMLAttributes<HTMLLabelElement>) {
  return (
    <label
      className={cn(
        "font-data text-[11px] uppercase tracking-[0.14em] text-ink-soft",
        className
      )}
      {...props}
    />
  );
}
