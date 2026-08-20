import type { ComponentPropsWithoutRef, ReactNode } from "react";

import { cn } from "@/lib/cn";

export type ButtonVariant =
  "primary" | "secondary" | "light" | "outline-light" | "ghost";

export type ButtonSize = "sm" | "md" | "lg";

const base =
  "inline-flex cursor-pointer select-none items-center justify-center gap-2 rounded-full text-center font-medium text-balance tracking-wide transition duration-200 ease-out motion-safe:active:scale-[0.98] disabled:pointer-events-none disabled:opacity-60";

const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-forest-700 text-cream-50 shadow-soft hover:bg-forest-800 hover:shadow-lift",
  secondary:
    "border border-forest-700/40 bg-transparent text-forest-700 hover:border-forest-700 hover:bg-forest-50",
  light:
    "bg-cream-50 text-forest-800 shadow-soft hover:bg-white hover:shadow-lift",
  "outline-light":
    "border border-cream-50/60 bg-transparent text-cream-50 hover:border-cream-50 hover:bg-cream-50/10",
  ghost:
    "px-0 text-forest-700 underline-offset-4 hover:text-forest-900 hover:underline",
};

const sizes: Record<ButtonSize, string> = {
  sm: "min-h-11 px-4 text-sm sm:px-5",
  md: "min-h-12 px-7 text-sm",
  lg: "min-h-14 px-8 text-base",
};

interface BaseProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: ReactNode;
}

type AnchorButtonProps = BaseProps & {
  href: string;
  /** Opens in a new tab with rel="noopener noreferrer". */
  external?: boolean;
} & Omit<ComponentPropsWithoutRef<"a">, "href" | "className" | "children">;

type NativeButtonProps = BaseProps & {
  href?: undefined;
  external?: undefined;
} & Omit<ComponentPropsWithoutRef<"button">, "className" | "children">;

export type ButtonProps = AnchorButtonProps | NativeButtonProps;

/**
 * Shared button. Renders an <a> when `href` is given, otherwise a <button>.
 * All CTAs on the site should use this so hover/focus/touch-target rules stay consistent.
 */
export function Button(props: ButtonProps) {
  if (props.href !== undefined) {
    const {
      href,
      external,
      variant = "primary",
      size = "md",
      className,
      children,
      ...rest
    } = props;
    return (
      <a
        href={href}
        className={cn(base, variants[variant], sizes[size], className)}
        {...(external
          ? { target: "_blank", rel: "noopener noreferrer" }
          : null)}
        {...rest}
      >
        {children}
      </a>
    );
  }

  const {
    variant = "primary",
    size = "md",
    className,
    children,
    type = "button",
    ...rest
  } = props;
  return (
    <button
      type={type}
      className={cn(base, variants[variant], sizes[size], className)}
      {...rest}
    >
      {children}
    </button>
  );
}
