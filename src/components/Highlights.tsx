import { IconCircle } from "@/components/ui/IconCircle";
import { Reveal } from "@/components/ui/Reveal";
import { resortData } from "@/data/resortData";
import { cn } from "@/lib/cn";

/**
 * Compact strip of four quiet reassurances directly under the hero.
 * Intentionally copy-only: no numbers, ratings, or claims beyond resortData.
 */
export function Highlights() {
  const { highlights } = resortData;

  return (
    <section
      aria-label="Highlights"
      className="border-y border-stone-200/70 bg-cream-50"
    >
      <div className="container-x py-8 md:py-10">
        <ul
          role="list"
          className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4 xl:gap-0"
        >
          {highlights.map((item, index) => (
            <Reveal
              key={item.title}
              as="li"
              delay={index * 80}
              className={cn(
                "flex min-w-0 items-start gap-4",
                index === 0
                  ? "xl:pr-8"
                  : "xl:border-l xl:border-stone-200/70 xl:px-8",
              )}
            >
              <IconCircle>
                <item.icon
                  className="h-6 w-6"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
              </IconCircle>
              <div className="min-w-0">
                <p className="text-base font-semibold text-charcoal">
                  {item.title}
                </p>
                <p className="mt-1 text-sm leading-relaxed text-stone-600">
                  {item.description}
                </p>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
