"use client";

import { type ButtonHTMLAttributes, forwardRef } from "react";

type Variant = "primary" | "ghost" | "danger";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  small?: boolean;
  fullWidth?: boolean;
}

const VARIANT_CLASSES: Record<Variant, string> = {
  primary:
    "bg-strike text-white border border-transparent hover:shadow-[0_0_20px_rgba(222,13,15,0.45)]",
  ghost:
    "bg-transparent text-mist border border-border hover:text-strike hover:border-strike",
  danger:
    "bg-fail/10 text-fail border border-fail/40 hover:bg-fail/20",
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = "primary", small, fullWidth, className, children, ...props }, ref) => {
    const classes = [
      "inline-flex items-center gap-2 rounded-r font-display font-semibold transition-colors",
      "disabled:opacity-50 disabled:pointer-events-none",
      small ? "px-[14px] py-[6px] text-xs" : "px-5 py-2.5 text-[13px]",
      fullWidth ? "w-full justify-center" : "justify-center",
      VARIANT_CLASSES[variant],
      className ?? "",
    ]
      .filter(Boolean)
      .join(" ");

    return (
      <button ref={ref} className={classes} {...props}>
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";
