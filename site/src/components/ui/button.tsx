"use client";

import Link from "next/link";
import { setFillOrigin } from "./origin-fill";
import { cn } from "@/lib/cn";

type Variant = "primary" | "secondary" | "ghost" | "flat";
type Size = "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 rounded-xl font-semibold whitespace-nowrap select-none " +
  "transition-[background-color,border-color,color,transform] duration-150 ease-out " +
  "active:scale-[0.98] disabled:pointer-events-none disabled:opacity-55";

const variants: Record<Variant, string> = {
  primary: "origin-fill origin-fill-primary bg-copper text-graphite-900",
  secondary:
    "origin-fill border border-graphite-600 bg-transparent text-chalk hover:border-copper",
  flat: "active:scale-none",
  ghost: "text-chalk hover:text-amber",
};

const sizes: Record<Size, string> = {
  md: "min-h-11 px-5 text-[0.9375rem]",
  lg: "min-h-13 px-7 text-base",
};

export function buttonClass(variant: Variant = "primary", size: Size = "md", className?: string) {
  return cn(base, variants[variant], sizes[size], className);
}

interface Common {
  variant?: Variant;
  size?: Size;
}

export function Button({
  variant,
  size,
  className,
  type = "button",
  onPointerEnter,
  ...props
}: Common & React.ComponentProps<"button">) {
  return <button type={type} className={buttonClass(variant, size, className)} onPointerEnter={(event) => { setFillOrigin(event); onPointerEnter?.(event); }} {...props} />;
}

export function ButtonLink({
  variant,
  size,
  className,
  href,
  onPointerEnter,
  ...props
}: Common & Omit<React.ComponentProps<"a">, "href"> & { href: string }) {
  const cls = buttonClass(variant, size, className);
  const external = /^(https?:|tel:|mailto:)/.test(href);
  if (external) {
    return <a href={href} className={cls} onPointerEnter={(event) => { setFillOrigin(event); onPointerEnter?.(event); }} {...props} />;
  }
  return <Link href={href} className={cls} onPointerEnter={(event) => { setFillOrigin(event); onPointerEnter?.(event); }} {...props} />;
}
