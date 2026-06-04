import { Section, Eyebrow } from "./Section";

const STEPS = [
  { t: "Подключение", d: "Atlas подключается к утвержденным источникам знаний: папкам, библиотекам документов, загруженным файлам, внутренним репозиториям или выбранным экспортам из систем." },
  { t: "Индексация", d: "Документы обрабатываются, разбиваются на смысловые фрагменты, обогащаются метаданными и индексируются для поиска." },
  { t: "Настройка контроля", d: "Настраиваются доступы, рабочие пространства, группы пользователей, правила логирования и поведение ответов." },
  { t: "Вопрос", d: "Сотрудник задает вопрос в простом ИИ-интерфейсе." },
  { t: "Поиск", d: "Atlas ищет релевантные фрагменты в разрешенных источниках." },
  { t: "Ответ", d: "ИИ формирует понятный ответ на основе найденных материалов." },
  { t: "Проверка", d: "Пользователь видит источники и может оценить качество ответа." },
  { t: "Улучшение", d: "Администраторы анализируют слабые ответы, выявляют пробелы, обновляют документы и улучшают базу знаний." },
];

export function HowItWorks() {
  return (
    <Section id="how-it-works">
      <div className="max-w-3xl">
        <Eyebrow>Как это работает</Eyebrow>
        <h2 className="text-balance text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
          От разрозненных документов — к безопасным ИИ-ответам.
        </h2>
      </div>
      <div className="mt-12 grid gap-px overflow-hidden rounded-md border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
        {STEPS.map((s, i) => (
          <div key={s.t} className="bg-card p-6">
            <div className="mb-3 font-mono text-[11px] tracking-[0.18em] text-accent">
              {String(i + 1).padStart(2, "0")}
            </div>
            <h3 className="text-[15px] font-semibold tracking-tight">{s.t}</h3>
            <p className="mt-2 text-[13px] leading-relaxed text-muted-foreground">
              {s.d}
            </p>
          </div>
        ))}
      </div>
      <p className="mt-10 max-w-3xl border-l-2 border-accent pl-5 text-[15px] leading-relaxed text-foreground">
        Atlas превращает знания компании в управляемый, проверяемый и постоянно
        улучшающийся ИИ-слой.
      </p>
    </Section>
  );
}