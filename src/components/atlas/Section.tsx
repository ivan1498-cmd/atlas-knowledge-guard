import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

export function Section({
  id,
  dark = false,
  className,
  children,
}: {
  id?: string;
  dark?: boolean;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      className={cn(
        "scroll-mt-20 py-20 sm:py-28",
        dark
          ? "bg-surface-dark text-surface-dark-foreground"
          : "bg-background text-foreground",
        className,
      )}
    >
      <div className="mx-auto w-full max-w-[1200px] px-6 sm:px-8">{children}</div>
    </section>
  );
}

export function Eyebrow({
  children,
  dark = false,
}: {
  children: ReactNode;
  dark?: boolean;
}) {
  return (
    <div
      className={cn(
        "mb-5 inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.18em]",
        dark ? "text-accent" : "text-accent",
      )}
    >
      <span className="h-px w-6 bg-accent" />
      {children}
    </div>
  );
}