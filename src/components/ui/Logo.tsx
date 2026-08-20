import { Leaf } from "lucide-react";

import { cn } from "@/lib/cn";

interface LogoProps {
  name: string;
  /** Small locality line under the wordmark; omit to hide it. */
  subtitle?: string;
  /** "dark" = dark text for light backgrounds; "light" = cream text for dark/hero backgrounds. */
  tone?: "dark" | "light";
  className?: string;
}

/**
 * Wordmark + leaf monogram. Takes its text as props (no data import) so it can
 * be used from the client-side Navbar without pulling content into the bundle.
 * Swap the <Leaf/> for the real logo asset when available.
 */
export function Logo({ name, subtitle, tone = "dark", className }: LogoProps) {
  const light = tone === "light";
  return (
    <span className={cn("inline-flex items-center gap-3", className)}>
      <span
        aria-hidden="true"
        className={cn(
          "grid h-10 w-10 shrink-0 place-items-center rounded-full border transition-colors duration-300",
          light
            ? "border-cream-50/40 text-gold-300"
            : "border-forest-700/25 text-forest-700",
        )}
      >
        <Leaf className="h-[18px] w-[18px]" strokeWidth={1.5} />
      </span>
      <span className="flex min-w-0 flex-col leading-none">
        <span
          className={cn(
            "truncate font-display text-[1.2rem] tracking-wide transition-colors duration-300 sm:text-[1.45rem]",
            light ? "text-cream-50" : "text-charcoal",
          )}
        >
          {name}
        </span>
        {subtitle ? (
          <span
            className={cn(
              "eyebrow mt-1 hidden text-[0.58rem] tracking-[0.28em] whitespace-nowrap transition-colors duration-300 sm:block",
              light ? "text-gold-300" : "text-gold-700",
            )}
          >
            {subtitle}
          </span>
        ) : null}
      </span>
    </span>
  );
}
