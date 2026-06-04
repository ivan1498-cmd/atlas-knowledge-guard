import { Section, Eyebrow } from "./Section";
import { ShieldCheck, Check } from "lucide-react";

const DEPLOYMENTS = [
  {
    t: "Локальное развертывание",
    sub: "Для компаний с повышенными требованиями к безопасности",
    body:
      "Atlas может работать на сервере клиента или на VPS под контролем клиента. Документы, индексы и служебные данные остаются в контролируемой клиентом инфраструктуре.",
    fit: [
      "чувствительных внутренних данных",
      "HR и финансовых документов",
      "юридических и комплаенс-материалов",
      "компаний со строгими требованиями ИБ",
    ],
  },
  {
    t: "Частное облако",
    sub: "Для компаний, которым нужны и контроль, и масштабируемость",
    body:
      "Atlas может быть развернут в облачной инфраструктуре клиента с выделенными базами данных, приватной сетью и настройками безопасности под требования компании.",
    fit: [
      "среднего бизнеса",
      "внедрения в нескольких департаментах",
      "чувствительных, но масштабируемых сценариев",
      "компаний с собственными требованиями к облачной инфраструктуре",
    ],
  },
  {
    t: "Контролируемое облачное развертывание",
    sub: "Для быстрого старта",
    body:
      "Atlas может работать в управляемой среде с согласованными настройками безопасности. Такой вариант подходит для пилотов или менее чувствительных областей знаний.",
    fit: [
      "быстрого запуска",
      "пилотного внедрения",
      "малого и среднего бизнеса",
      "отдельных баз знаний",
    ],
  },
];

const CONTROLS = [
  "где хранятся данные",
  "как они индексируются",
  "кто имеет доступ к каким источникам",
  "какая модель используется",
  "что логируется",
  "какие источники доступны агенту",
  "когда агент должен отказаться от ответа или направить вопрос человеку",
];

const SECURITY = [
  "развертывание в инфраструктуре клиента",
  "аутентификация пользователей",
  "роли и группы",
  "доступы на уровне источников",
  "приватная индексация документов",
  "настраиваемое логирование",
  "контролируемый доступ к ИИ-модели",
];

export function Privacy() {
  return (
    <Section id="privacy" dark>
      <div className="max-w-3xl">
        <Eyebrow dark>Конфиденциальность</Eyebrow>
        <h2 className="text-balance text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
          Данные компании остаются в контуре компании.
        </h2>
        <div className="mt-6 space-y-4 text-[15px] leading-relaxed text-surface-dark-muted">
          <p>
            Atlas создан для компаний, которые ценят конфиденциальность своих
            данных.
          </p>
          <p>
            Политики, договоры, HR-документы, финансовые процедуры, клиентские
            материалы, проектные файлы и внутренние решения не должны
            бесконтрольно попадать во внешние ИИ-сервисы.
          </p>
          <p>
            Atlas спроектирован вокруг конфиденциальности. В зависимости от
            требований безопасности решение можно развернуть локально, в
            частном облаке клиента, на VPS под контролем клиента или в
            выделенной управляемой среде.
          </p>
        </div>
      </div>

      <div className="mt-10 rounded-md border border-surface-dark-border bg-[oklch(0.21_0.03_260)] p-6 sm:p-8">
        <div className="flex items-start gap-4">
          <ShieldCheck className="mt-0.5 h-6 w-6 shrink-0 text-verified" />
          <p className="text-lg font-medium leading-snug text-surface-dark-foreground sm:text-xl">
            Задача Atlas — дать сотрудникам удобный ИИ-доступ к знаниям
            компании, сохраняя данные во внутреннем контуре.
          </p>
        </div>
        <div className="mt-6 grid gap-2 sm:grid-cols-2">
          {CONTROLS.map((c) => (
            <div
              key={c}
              className="flex items-start gap-2 text-[13px] text-surface-dark-muted"
            >
              <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
              <span>{c}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-10 grid gap-4 lg:grid-cols-3">
        {DEPLOYMENTS.map((d) => (
          <div
            key={d.t}
            className="flex flex-col rounded-md border border-surface-dark-border bg-[oklch(0.21_0.03_260)] p-6"
          >
            <h3 className="text-lg font-semibold tracking-tight">{d.t}</h3>
            <p className="mt-2 text-[12px] uppercase tracking-[0.16em] text-accent">
              {d.sub}
            </p>
            <p className="mt-4 text-sm leading-relaxed text-surface-dark-muted">
              {d.body}
            </p>
            <div className="mt-5 border-t border-surface-dark-border pt-4">
              <div className="mb-2 text-[11px] font-medium uppercase tracking-[0.16em] text-surface-dark-muted">
                Подходит для
              </div>
              <ul className="space-y-1.5 text-[13px] text-surface-dark-foreground">
                {d.fit.map((f) => (
                  <li key={f} className="flex items-start gap-2">
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-verified" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-10 rounded-md border border-surface-dark-border p-6 sm:p-8">
        <h3 className="text-base font-semibold tracking-tight">
          Настройки безопасности
        </h3>
        <div className="mt-5 grid gap-2 sm:grid-cols-2">
          {SECURITY.map((s) => (
            <div
              key={s}
              className="flex items-start gap-2 text-[13px] text-surface-dark-foreground"
            >
              <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-verified" />
              <span>{s}</span>
            </div>
          ))}
        </div>
      </div>

      <p className="mt-10 max-w-3xl border-l-2 border-accent pl-5 text-[15px] leading-relaxed text-surface-dark-foreground">
        Для Atlas конфиденциальность — не дополнительная опция. Это базовый
        принцип продукта.
      </p>
    </Section>
  );
}