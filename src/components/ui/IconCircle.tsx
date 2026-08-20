import type { ReactNode } from "react";

import { cn } from "@/lib/cn";

const sizes = {
  sm: "h-11 w-11",
  md: "h-12 w-12",
} as const;

interface IconCircleProps {
  children: ReactNode;
  size?: keyof typeof sizes;
  className?: string;
}

/** Gold-ringed circle used behind Lucide icons across the site. */
export function IconCircle({
  children,
  size = "md",
  className,
}: IconCircleProps) {
  return (
    <span
      className={cn(
        "grid shrink-0 place-items-center rounded-full border border-gold-400/50 bg-cream-50 text-forest-700",
        sizes[size],
        className,
      )}
    >
      {children}
    </span>
  );
}
