import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const NAV = [
  { href: "#overview", label: "Обзор" },
  { href: "#privacy", label: "Конфиденциальность" },
  { href: "#architecture", label: "Архитектура" },
  { href: "#quality", label: "Контроль качества" },
  { href: "#use-cases", label: "Сценарии" },
  { href: "#delivery", label: "Внедрение" },
  { href: "#contact", label: "Контакты" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/85 backdrop-blur">
      <div className="mx-auto flex h-16 w-full max-w-[1200px] items-center justify-between px-6 sm:px-8">
        <a href="#overview" className="flex items-center gap-2 font-semibold tracking-tight">
          <span className="grid h-7 w-7 place-items-center rounded-lg bg-gradient-to-br from-foreground to-[oklch(0.30_0.05_260)] text-background shadow-md text-[11px] font-bold">
            OM
          </span>
          <span className="text-[15px]">OrgMind Atlas</span>
        </a>
        <nav className="hidden items-center gap-7 lg:flex">
          {NAV.map((n) => (
            <a
              key={n.href}
              href={n.href}
              className="text-[13px] text-muted-foreground transition-colors hover:text-foreground"
            >
              {n.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <Button asChild size="sm" className="hidden md:inline-flex rounded-lg">
            <a href="#contact">Запросить оценку</a>
          </Button>
          <button
            type="button"
            className="grid h-9 w-9 place-items-center rounded-lg border border-border lg:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label="Меню"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>
      <div
        className={cn(
          "lg:hidden overflow-hidden border-t border-border transition-[max-height]",
          open ? "max-h-[480px]" : "max-h-0",
        )}
      >
        <nav className="mx-auto flex w-full max-w-[1200px] flex-col gap-1 px-6 py-4 sm:px-8">
          {NAV.map((n) => (
            <a
              key={n.href}
              href={n.href}
              onClick={() => setOpen(false)}
              className="rounded-lg px-2 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground"
            >
              {n.label}
            </a>
          ))}
          <Button asChild className="mt-3 rounded-lg" onClick={() => setOpen(false)}>
            <a href="#contact">Запросить оценку</a>
          </Button>
        </nav>
      </div>
    </header>
  );
}