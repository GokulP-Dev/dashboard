import type { HTMLAttributes } from "react";
import { cn } from "@/lib/cn";

export function Card({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "rounded-sm border border-line bg-paper-raised shadow-[0_1px_0_0_var(--line)]",
        className
      )}
      {...props}
    />
  );
}
