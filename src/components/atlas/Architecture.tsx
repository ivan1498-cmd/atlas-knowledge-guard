import { Section, Eyebrow } from "./Section";

const LAYERS = [
  { l: "Источники", items: ["Файлы", "Папки", "Облачные хранилища", "Notion / Confluence", "CRM / Поддержка"] },
  { l: "Индексация", items: ["Чанкинг", "Метаданные", "Векторный индекс", "Полнотекстовый поиск"] },
  { l: "ИИ-слой", items: ["Внешний шлюз", "Приватный endpoint", "Локальная модель"] },
  { l: "Контроль", items: ["Роли и группы", "Доступы к источникам", "Логирование", "Поведение ответов"] },
  { l: "Интерфейс", items: ["Вопрос обычным языком", "Ответ с источниками", "Обратная связь"] },
];

const CARDS = [
  { t: "Гибкость развертывания", d: "Atlas можно запустить локально, в частном облаке, на VPS клиента или в управляемой облачной среде." },
  { t: "Гибкость моделей", d: "Можно использовать согласованный внешний шлюз к ИИ-модели, приватный endpoint или локально развернутую модель — в зависимости от требований безопасности." },
  { t: "Гибкость источников", d: "Начать можно с загруженных файлов или папок, а затем подключить облачные хранилища (Google, Yandex), OneDrive, Notion, Confluence, CRM-экспорты, базы поддержки, проектные системы или внутренние репозитории." },
  { t: "Масштабируемость", d: "Можно начать с одной команды или одного раздела знаний, а затем расширить решение на департаменты, бизнес-функции и всю компанию." },
  { t: "Учет доступов", d: "Знания можно разделять по рабочим пространствам, департаментам, проектам, ролям и группам пользователей." },
  { t: "Готовность к контролю качества", d: "Тестирование, обратная связь, проверка ответов и мониторинг качества работают сразу после развертывания." },
];

export function Architecture() {
  return (
    <Section id="architecture" className="bg-muted/40">
      <div className="max-w-3xl">
        <Eyebrow>Архитектура</Eyebrow>
        <h2 className="text-balance text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
          Решение адаптируется под вашу инфраструктуру, требования безопасности
          и план роста.
        </h2>
        <div className="mt-6 space-y-4 text-[15px] leading-relaxed text-muted-foreground">
          <p>
            Atlas не привязан жестко к одному варианту хостинга, одной
            ИИ-модели, одной векторной базе или одному источнику документов.
          </p>
          <p>
            Модульная архитектура: продукт настраивается под среду клиента без
            необходимости подстраиваться под фиксированную схему.
          </p>
        </div>
      </div>

      <div className="mt-10 sm:mt-12 overflow-hidden atlas-card-soft">
        <div className="grid divide-y divide-border lg:grid-cols-5 lg:divide-x lg:divide-y-0">
          {LAYERS.map((layer) => (
            <div key={layer.l} className="p-4 sm:p-5">
              <div className="mb-3 text-[11px] font-medium uppercase tracking-[0.18em] text-accent">
                {layer.l}
              </div>
              <ul className="space-y-1.5 text-[13px] text-foreground">
                {layer.items.map((it) => (
                  <li key={it} className="flex items-start gap-2">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-muted-foreground" />
                    <span>{it}</span>
                  </li>
                ))}
              </ul>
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
    </Section>
  );
}