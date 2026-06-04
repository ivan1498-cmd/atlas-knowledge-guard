import { Section, Eyebrow } from "./Section";

const CARDS = [
  { t: "Практическая экспертиза в ИИ", d: "Мы экспертно знаем RAG, поиск, промптинг, поведение моделей, оценку качества и ограничения ИИ-систем." },
  { t: "Дисциплина software delivery", d: "Мы проектируем решения, которые должны работать стабильно, масштабироваться, поддерживаться и встраиваться в реальную инфраструктуру." },
  { t: "Понимание бизнес-процессов", d: "Atlas создается вокруг того, как компании реально используют знания: политики, документы, согласования, онбординг, проекты, операции и управление." },
  { t: "Фокус на качестве", d: "Собственные методологии разработки и внедрения основанные на лучших практиках индустрии." },
];

export function WhyOrgMind() {
  return (
    <Section id="why-orgmind" className="bg-muted/40">
      <div className="max-w-3xl">
        <Eyebrow>Почему OrgMind</Eyebrow>
        <h2 className="text-balance text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
          Мы понимаем не только ИИ, но и реальную разработку корпоративных
          программных продуктов.
        </h2>
        <p className="mt-6 text-[15px] leading-relaxed text-muted-foreground">
          Atlas — это продукт, созданный с учетом практического опыта в ИИ,
          архитектуре, интеграциях, безопасности, внедрении и сопровождении
          программных решений.
        </p>
      </div>

      <div className="mt-10 grid gap-3 sm:gap-4 sm:grid-cols-2">
        <div className="atlas-card-soft relative overflow-hidden p-6 sm:p-8">
          <div aria-hidden className="pointer-events-none absolute -top-16 -right-16 h-48 w-48 rounded-full opacity-25 blur-3xl" style={{ background: "var(--gradient-accent)" }} />
          <div className="text-5xl font-semibold tracking-tight sm:text-6xl">
            <span className="text-gradient-accent">6+</span> <span className="text-accent">лет</span>
          </div>
          <p className="mt-3 text-sm text-muted-foreground">
            создания и внедрения ИИ-продуктов
          </p>
        </div>
        <div className="atlas-card-soft relative overflow-hidden p-6 sm:p-8">
          <div aria-hidden className="pointer-events-none absolute -top-16 -right-16 h-48 w-48 rounded-full opacity-25 blur-3xl" style={{ background: "var(--gradient-accent)" }} />
          <div className="text-5xl font-semibold tracking-tight sm:text-6xl">
            <span className="text-gradient-accent">18+</span> <span className="text-accent">лет</span>
          </div>
          <p className="mt-3 text-sm text-muted-foreground">
            разработки и поставки программных решений
          </p>
        </div>
      </div>

      <div className="mt-10 max-w-3xl text-[15px] leading-relaxed text-muted-foreground">
        <p className="font-medium text-foreground">Команда OrgMind объединяет:</p>
        <ul className="mt-4 space-y-2">
          {[
            "5+ лет опыта в создании и внедрении ИИ-продуктов;",
            "18+ лет опыта в разработке и поставке программных решений;",
            "опыт внедрения промышленных систем в России и зарубежом;",
            "понимание требований к безопасности, данным и поддержке;",
            "умение переводить бизнес-задачи в работающие программные продукты.",
          ].map((s) => (
            <li key={s} className="flex items-start gap-3">
              <span className="mt-2 h-1 w-3 shrink-0 bg-accent" />
              <span>{s}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-8 grid gap-3 sm:mt-10 sm:gap-4 sm:grid-cols-2">
        {CARDS.map((c) => (
          <div key={c.t} className="atlas-card-soft p-5 sm:p-6">
            <div className="flex items-start gap-3">
              <span className="atlas-dot mt-2 shrink-0" />
              <h3 className="text-[15px] font-semibold leading-snug tracking-tight sm:text-base">
                {c.t}
              </h3>
            </div>
            <p className="mt-2 pl-5 text-[13px] leading-relaxed text-muted-foreground sm:text-sm">
              {c.d}
            </p>
          </div>
        ))}
      </div>

      <p className="mt-10 max-w-3xl border-l-2 border-accent pl-5 text-[15px] leading-relaxed text-foreground">
        Atlas создан для компаний, которым нужны все преимущества ИИ с
        обеспечением надежной архитектуры и экспертного внедрения.
      </p>
    </Section>
  );
}