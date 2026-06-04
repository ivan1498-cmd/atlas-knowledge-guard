import { Button } from "@/components/ui/button";

export function FinalCTA() {
  return (
    <section
      id="contact"
      className="scroll-mt-20 bg-surface-dark text-surface-dark-foreground"
    >
      <div className="mx-auto w-full max-w-[900px] px-6 py-24 text-center sm:px-8 sm:py-32">
        <div className="mb-6 inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.22em] text-accent">
          <span className="h-px w-6 bg-accent" />
          Контакты
          <span className="h-px w-6 bg-accent" />
        </div>
        <h2 className="text-balance text-3xl font-semibold leading-tight tracking-tight sm:text-5xl">
          Начните с оценки внедрения Atlas.
        </h2>
        <div className="mx-auto mt-6 max-w-2xl space-y-4 text-[15px] leading-relaxed text-surface-dark-muted">
          <p>
            Первый шаг — определить подходящую область знаний, требования
            безопасности, вариант развертывания и рамки пилота.
          </p>
          <p>
            Мы поможем понять, где Atlas может быстро дать ценность и как при
            этом сохранить контроль над данными компании.
          </p>
        </div>
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <Button
            asChild
            size="lg"
            className="rounded-xl bg-accent text-accent-foreground shadow-lg shadow-accent/25 hover:bg-accent/90 hover:shadow-xl transition-all"
          >
            <a href="mailto:atlas@orgmind.com">Запросить оценку внедрения</a>
          </Button>
          <Button
            asChild
            size="lg"
            variant="outline"
            className="rounded-xl border-surface-dark-border bg-white/5 backdrop-blur text-surface-dark-foreground hover:bg-white/5 hover:text-surface-dark-foreground"
          >
            <a href="mailto:atlas@orgmind.com">Обсудить варианты развертывания</a>
          </Button>
        </div>
      </div>
    </section>
  );
}