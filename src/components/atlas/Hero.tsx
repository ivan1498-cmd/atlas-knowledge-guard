import { Button } from "@/components/ui/button";
import { HeroDiagram } from "./HeroDiagram";

export function Hero() {
  return (
    <section
      id="overview"
      className="relative scroll-mt-20 bg-surface-dark text-surface-dark-foreground"
    >
      <div className="absolute inset-0 [background-image:radial-gradient(circle_at_20%_20%,oklch(0.62_0.10_230/12%),transparent_60%)] pointer-events-none" />
      <div className="relative mx-auto grid w-full max-w-[1200px] gap-12 px-6 py-20 sm:px-8 sm:py-28 lg:grid-cols-[1.05fr_1fr] lg:items-center">
        <div>
          <div className="mb-6 inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.22em] text-accent">
            <span className="h-px w-6 bg-accent" />
            OrgMind Atlas
          </div>
          <h1 className="text-balance text-[2rem] font-semibold leading-[1.1] tracking-tight sm:text-5xl lg:text-[3.4rem]">
            <span className="text-gradient-accent">Приватный</span> ИИ-агент для работы с корпоративными знаниями.
          </h1>
          <p className="mt-6 max-w-xl text-[15px] leading-relaxed text-surface-dark-muted">
            Atlas превращает неструктурированные документы компании в удобный
            ИИ-поиск: сотрудники задают вопросы обычным языком и получают ответы
            со ссылками на источники. Система разворачивается локально, в
            частном облаке или в контролируемой облачной среде.
          </p>
          <ul className="mt-8 grid max-w-xl gap-2.5 text-sm">
            {[
              "Ваши данные под вашим контролем",
              "Ответы со ссылками на источники",
              "Встроенный контроль качества",
              "Быстрый запуск",
              "Гибкая и масштабируемая архитектура",
            ].map((b) => (
              <li key={b} className="flex items-start gap-3">
                <span className="mt-2 h-1 w-3 shrink-0 bg-accent" />
                <span className="text-surface-dark-foreground">{b}</span>
              </li>
            ))}
          </ul>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Button asChild size="lg" className="rounded-xl bg-accent text-accent-foreground shadow-lg shadow-accent/25 hover:bg-accent/90 hover:shadow-xl transition-all">
              <a href="#contact">Запросить оценку внедрения</a>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="rounded-xl border-surface-dark-border bg-white/5 backdrop-blur text-surface-dark-foreground hover:bg-white/5 hover:text-surface-dark-foreground"
            >
              <a href="#privacy">Как Atlas защищает данные</a>
            </Button>
          </div>
          <p className="mt-8 max-w-xl border-l border-surface-dark-border pl-4 text-[13px] leading-relaxed text-surface-dark-muted">
            Для компаний, которым нужен ИИ-доступ к внутренним знаниям без риска
            передать чувствительные данные в неконтролируемые внешние сервисы.
          </p>
        </div>
        <HeroDiagram />
      </div>
    </section>
  );
}