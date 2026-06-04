import { Section, Eyebrow } from "./Section";
import { ExamplesCarousel } from "./ExamplesCarousel";

const CAPS = [
  {
    t: "Подключает утвержденные источники",
    d: "Папки, документы, политики, инструкции, регламенты, проектные материалы, шаблоны, базы знаний и внутренние файлы компании.",
  },
  {
    t: "Позволяет спрашивать обычным языком",
    d: "Сотрудникам не нужно вспоминать названия файлов или разбираться в структуре папок. Достаточно задать вопрос.",
  },
  {
    t: "Дает ответы с источниками",
    d: "Atlas отвечает на основе проиндексированных знаний компании и показывает, откуда получена информация.",
  },
  {
    t: "Учитывает права доступа",
    d: "Пользователь получает ответы только из тех источников, к которым у него есть доступ.",
  },
  {
    t: "Находит несоответствия",
    d: "Atlas помогает выявлять вопросы, на которые в текущих документах нет надежного ответа.",
  },
  {
    t: "Улучшается со временем",
    d: "Обратная связь, тестирование и проверка ответов помогают повышать качество базы знаний и самого агента.",
  },
];

export function WhatAtlasDoes() {
  return (
    <Section id="what-atlas-does" className="bg-muted/40">
      <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr]">
        <div>
          <Eyebrow>Что делает Atlas</Eyebrow>
          <h2 className="text-balance text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
            Безопасный доступ к знаниям компании через настраиваемого ИИ-агента.
          </h2>
          <div className="mt-6 space-y-4 text-[15px] leading-relaxed text-muted-foreground">
            <p>
              Atlas подключается к утвержденным источникам знаний компании,
              эффективно индексирует содержимое и позволяет сотрудникам задавать
              вопросы обычным языком.
            </p>
            <p>
              Агент находит релевантную информацию, формирует понятный ответ и
              показывает документы, на которых он основан. Если ответа нет в
              утвержденных источниках, Atlas честно сообщит об этом.
            </p>
          </div>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          {CAPS.map((c) => (
            <div
              key={c.t}
              className="rounded-md border border-border bg-card p-5"
            >
              <h3 className="text-[15px] font-semibold tracking-tight">
                {c.t}
              </h3>
              <p className="mt-2 text-[13px] leading-relaxed text-muted-foreground">
                {c.d}
              </p>
            </div>
          ))}
        </div>
      </div>
      <div className="mt-16">
        <ExamplesCarousel />
      </div>
    </Section>
  );
}