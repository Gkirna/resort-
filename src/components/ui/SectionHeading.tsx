import { cn } from "@/lib/cn";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  /** Set when the section sits on a dark (forest) background. */
  onDark?: boolean;
  as?: "h2" | "h3";
  id?: string;
  className?: string;
}

/**
 * Eyebrow + heading + optional description, used at the top of every section.
 */
export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  onDark = false,
  as: Tag = "h2",
  id,
  className,
}: SectionHeadingProps) {
  const centered = align === "center";
  return (
    <div
      className={cn("max-w-2xl", centered && "mx-auto text-center", className)}
    >
      {eyebrow ? (
        <p
          className={cn(
            "eyebrow flex items-center gap-3",
            centered && "justify-center",
            onDark ? "text-gold-300" : "text-gold-700",
          )}
        >
          <span
            aria-hidden="true"
            className={cn("h-px w-8", onDark ? "bg-gold-400" : "bg-gold-500")}
          />
          {eyebrow}
        </p>
      ) : null}
      <Tag
        id={id}
        className={cn(
          "mt-4 font-display text-4xl leading-[1.08] sm:text-5xl lg:text-[3.4rem]",
          onDark ? "text-cream-50" : "text-charcoal",
        )}
      >
        {title}
      </Tag>
      {description ? (
        <p
          className={cn(
            "mt-5 text-base leading-relaxed sm:text-lg",
            onDark ? "text-sand-200" : "text-stone-600",
          )}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
