import { Section, Eyebrow } from "./Section";
import { ArrowRight } from "lucide-react";

const LOOP = [
  "Тестовые вопросы",
  "Поиск источников",
  "Ответ",
  "Проверка",
  "Обратная связь",
  "Улучшение",
];

const CARDS = [
  { t: "Проверка источников", d: "Ответы сопровождаются ссылками или указанием документов, на основании которых они сформированы." },
  { t: "Поведение при отсутствии источника", d: "Если в утвержденных материалах недостаточно информации, Atlas может честно сказать, что ответа нет." },
  { t: "Тестовые вопросы", d: "Перед запуском Atlas проверяется на наборе реальных вопросов компании." },
  { t: "Проверка поиска", d: "Система настраивается так, чтобы по типовым вопросам находились правильные документы." },
  { t: "Обратная связь", d: "Пользователи могут отметить ответ как полезный, неверный, неполный или устаревший." },
  { t: "Очередь для проверки", d: "Слабые или негативно оцененные ответы могут попадать на проверку администратору." },
  { t: "Выявление пробелов", d: "Atlas показывает, какие вопросы сотрудники задают, но база знаний не может на них надежно ответить." },
  { t: "Поиск устаревших материалов", d: "Система помогает находить старые документы, дублирующиеся версии и противоречивые материалы." },
  { t: "Регрессионное тестирование", d: "После изменений в документах, настройках или промптах ключевые вопросы можно проверять повторно." },
];

export function Quality() {
  return (
    <Section id="quality">
      <div className="max-w-3xl">
        <Eyebrow>Контроль качества</Eyebrow>
        <h2 className="text-balance text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
          Контроль качества ответов Atlas встроен в базовую версию продукта.
        </h2>
        <div className="mt-6 space-y-4 text-[15px] leading-relaxed text-muted-foreground">
          <p>
            Многие ИИ-решения для документов заканчиваются на уровне «загрузите
            файлы и задавайте вопросы».
          </p>
          <p>Для реального бизнеса этого недостаточно.</p>
          <p>
            Пользователям нужны ответы, которые можно проверить. Администраторам
            нужно видеть, где база знаний неполная. Руководителям важно
            понимать, что система не просто красиво отвечает, а действительно
            становится надежнее.
          </p>
          <p>Atlas включает контроль качества как часть продуктовой логики.</p>
        </div>
      </div>

      <div className="mt-12 atlas-card p-6 sm:p-8 relative overflow-hidden">
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent to-transparent" />
        <div className="mb-4 text-[11px] font-medium uppercase tracking-[0.18em] text-accent">
          Цикл качества
        </div>
        <div className="flex flex-wrap items-center gap-x-2 gap-y-3">
          {LOOP.map((step, i) => (
            <div key={step} className="flex items-center gap-2">
              <div className="rounded-lg border border-border bg-muted/60 px-3 py-2 text-[13px] font-medium text-foreground">
                {step}
              </div>
              {i < LOOP.length - 1 && (
                <ArrowRight className="h-3.5 w-3.5 text-muted-foreground" />
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="mt-8 grid gap-3 sm:mt-10 sm:gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {CARDS.map((c) => (
          <div key={c.t} className="atlas-card-soft p-5 sm:p-6">
            <div className="flex items-start gap-3">
              <span className="atlas-dot mt-1.5 shrink-0" />
              <h3 className="text-[14px] font-semibold leading-snug tracking-tight sm:text-[15px]">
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
        Atlas создан для доверия. Он не просто генерирует ответы — он помогает
        контролировать их надежность.
      </p>
    </Section>
  );
}