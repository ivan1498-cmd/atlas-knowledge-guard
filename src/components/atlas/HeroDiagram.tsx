export function HeroDiagram() {
  return (
    <div className="relative overflow-hidden atlas-card-dark shadow-glow p-6 sm:p-8">
      <div className="absolute inset-0 [background-image:linear-gradient(to_right,oklch(1_0_0/4%)_1px,transparent_1px),linear-gradient(to_bottom,oklch(1_0_0/4%)_1px,transparent_1px)] [background-size:32px_32px] pointer-events-none" />
      <div className="absolute -top-24 -right-24 h-64 w-64 rounded-full bg-accent/20 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-verified/15 blur-3xl pointer-events-none" />
      <div className="relative">
        <div className="mb-6 flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-surface-dark-muted">
          <span className="h-1.5 w-1.5 rounded-full bg-verified" />
          Atlas · Private Knowledge Pipeline
        </div>
        <FlowRow
          steps={["Документы", "Индексация", "Контроль доступа", "Достоверные ответы"]}
        />
        <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3">
          <NodeChip label="Локально" />
          <NodeChip label="Частное облако" />
          <NodeChip label="Контролируемое облако" />
          <NodeChip label="Источники" muted />
          <NodeChip label="Поиск" muted />
          <NodeChip label="Контроль качества" muted />
        </div>
      </div>
    </div>
  );
}

function FlowRow({ steps }: { steps: string[] }) {
  return (
    <div className="flex flex-col gap-3">
      {steps.map((s, i) => (
        <div key={s} className="flex items-center gap-3">
          <div className="grid h-8 w-8 shrink-0 place-items-center rounded-lg border border-surface-dark-border bg-[oklch(0.24_0.03_260)] text-[11px] font-mono text-accent">
            0{i + 1}
          </div>
          <div className="flex-1 rounded-lg border border-surface-dark-border bg-[oklch(0.24_0.03_260)] px-4 py-3 text-sm text-surface-dark-foreground shadow-sm">
            {s}
          </div>
        </div>
      ))}
    </div>
  );
}

function NodeChip({ label, muted = false }: { label: string; muted?: boolean }) {
  return (
    <div
      className={
        "rounded-lg border border-surface-dark-border bg-white/5 px-3 py-2 text-[12px] transition-colors hover:border-accent/60 " +
        (muted ? "text-surface-dark-muted" : "text-surface-dark-foreground")
      }
    >
      <span className="mr-2 inline-block h-1 w-1 rounded-full bg-accent align-middle" />
      {label}
    </div>
  );
}