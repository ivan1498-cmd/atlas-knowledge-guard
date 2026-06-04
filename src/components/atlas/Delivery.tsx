import { Section, Eyebrow } from "./Section";

const STEPS = [
  { t: "Оценка", d: "Определяем первый сценарий, требования безопасности, источники данных, модель доступов и вариант развертывания.", r: "карта источников, требования безопасности, рамки пилота, рекомендация по развертыванию." },
  { t: "Настройка", d: "Разворачиваем среду, подключаем источники, настраиваем индексацию, доступы и поведение ответов.", r: "рабочая среда Atlas, первая проиндексированная база знаний, настройки администратора, доступы пользователей." },
  { t: "Тестирование", d: "Проверяем Atlas на реальных вопросах бизнеса, оцениваем источники, качество ответов, права доступа и поведение при отсутствии информации.", r: "набор тестовых вопросов, отчет по качеству, список доработок, решение о готовности к запуску." },
  { t: "Запуск", d: "Подключаем выбранных пользователей, включаем обратную связь, обучаем администраторов и отслеживаем первые результаты.", r: "работающий Atlas-агент, обученные пользователи, передача администрирования, активный мониторинг качества." },
  { t: "Масштабирование", d: "Добавляем новые источники, пользователей, департаменты и рабочие пространства после подтверждения ценности первого запуска.", r: "масштабируемый ИИ-слой знаний и понятный путь развития." },
];

export function Delivery() {
  return (
    <Section id="delivery">
      <div className="max-w-3xl">
        <Eyebrow>Внедрение</Eyebrow>
        <h2 className="text-balance text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
          Рабочий ИИ-агент без долгого и дорогого проекта трансформации.
        </h2>
        <div className="mt-6 space-y-4 text-[15px] leading-relaxed text-muted-foreground">
          <p>Atlas создан для быстрого и сфокусированного внедрения.</p>
          <p>
            Первый запуск не должен пытаться охватить все знания компании сразу.
            Лучше начать с конкретной области, где есть понятная бизнес-боль и
            доступные источники данных.
          </p>
          <p>
            Так компания быстро получает рабочий результат, тестирует реальные
            вопросы, подтверждает ценность и затем масштабирует решение
            осознанно.
          </p>
        </div>
      </div>
      <div className="mt-12 grid gap-4 lg:grid-cols-5">
        {STEPS.map((s, i) => (
          <div
            key={s.t}
            className="relative flex flex-col rounded-md border border-border bg-card p-6"
          >
            <div className="mb-3 font-mono text-[11px] tracking-[0.18em] text-accent">
              ШАГ {String(i + 1).padStart(2, "0")}
            </div>
            <h3 className="text-base font-semibold tracking-tight">{s.t}</h3>
            <p className="mt-3 text-[13px] leading-relaxed text-muted-foreground">
              {s.d}
            </p>
            <div className="mt-5 border-t border-border pt-4 text-[12px] leading-relaxed">
              <div className="mb-1 font-medium uppercase tracking-[0.16em] text-muted-foreground">
                Результат
              </div>
              <p className="text-foreground">{s.r}</p>
            </div>
          </div>
        ))}
      </div>
      <p className="mt-10 max-w-3xl border-l-2 border-accent pl-5 text-lg font-medium leading-snug text-foreground">
        Начните фокусно. Запустите быстро. Подтвердите ценность. Масштабируйтесь
        легко.
      </p>
    </Section>
  );
}