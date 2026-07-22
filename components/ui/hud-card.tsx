import type { HTMLAttributes } from "react";

/**
 * The primary card component used throughout the dashboard, named for its
 * corner-bracket decoration. See docs/assumptr frontend documentation.docx §7.3.
 *
 * Usage:
 *   <HudCard>
 *     <HudCard.Header actions={<Button small>Export</Button>}>Title</HudCard.Header>
 *     <HudCard.Body>...</HudCard.Body>
 *   </HudCard>
 */
export function HudCard({ className, children, ...props }: HTMLAttributes<HTMLDivElement>) {
  const classes = [
    "relative rounded-r3 border border-border bg-deep",
    "before:content-[''] before:absolute before:top-0 before:left-0 before:w-[14px] before:h-[14px]",
    "before:border-t-[1.5px] before:border-l-[1.5px] before:border-strike before:rounded-tl-r3 before:pointer-events-none",
    "after:content-[''] after:absolute after:bottom-0 after:right-0 after:w-[14px] after:h-[14px]",
    "after:border-b-[1.5px] after:border-r-[1.5px] after:border-strike after:rounded-br-r3 after:pointer-events-none",
    className ?? "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={classes} {...props}>
      {children}
    </div>
  );
}

interface HudCardHeaderProps extends HTMLAttributes<HTMLDivElement> {
  actions?: React.ReactNode;
}

function HudCardHeader({ className, children, actions, ...props }: HudCardHeaderProps) {
  const classes = [
    "flex items-center justify-between border-b border-border px-[18px] py-[14px]",
    className ?? "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={classes} {...props}>
      <h3 className="font-display text-[13px] font-bold text-chalk">{children}</h3>
      {actions}
    </div>
  );
}

function HudCardBody({ className, children, ...props }: HTMLAttributes<HTMLDivElement>) {
  const classes = ["px-[18px] py-[14px]", className ?? ""].filter(Boolean).join(" ");

  return (
    <div className={classes} {...props}>
      {children}
    </div>
  );
}

HudCard.Header = HudCardHeader;
HudCard.Body = HudCardBody;
