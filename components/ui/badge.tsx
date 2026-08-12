import type { HTMLAttributes } from "react";

type Variant = "pass" | "fail" | "warn" | "info" | "verified";

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant: Variant;
}

const VARIANT_CLASSES: Record<Variant, string> = {
  pass: "bg-pass/10 text-pass",
  fail: "bg-fail/10 text-fail",
  warn: "bg-warn/10 text-warn",
  info: "bg-info/10 text-info",
  verified: "bg-pass/10 text-pass",
};

export function Badge({ variant, className, children, ...props }: BadgeProps) {
  const classes = [
    "inline-block font-mono text-[10px] font-bold uppercase tracking-[0.1em] rounded-[3px] px-2 py-[3px]",
    VARIANT_CLASSES[variant],
    className ?? "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <span className={classes} {...props}>
      {children}
    </span>
  );
}
