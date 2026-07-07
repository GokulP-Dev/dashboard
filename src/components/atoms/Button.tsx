import type { ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/cn";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  active?: boolean;
  variant?: "primary" | "ghost";
}

export function Button({
  active = false,
  variant = "ghost",
  className,
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(
        "font-display text-sm px-3 py-1.5 rounded-sm border transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy disabled:opacity-40 disabled:cursor-not-allowed",
        variant === "primary" &&
          "bg-navy border-navy text-paper hover:bg-navy-soft",
        variant === "ghost" && !active &&
          "bg-transparent border-line text-ink-soft hover:border-navy hover:text-ink",
        variant === "ghost" && active &&
          "bg-ink text-paper border-ink",
        className
      )}
      {...props}
    />
  );
}
