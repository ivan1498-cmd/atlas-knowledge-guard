import { Section, Eyebrow } from "./Section";
import { X, Check } from "lucide-react";

const LEFT = [
  "Загрузка документов",
  "Вопросы и ответы",
  "Базовая генерация текста",
  "Ограниченное описание безопасности",
  "Минимальный контроль качества",
  "Часто подходит только для демо",
  "Сложно безопасно масштабировать",
];

const RIGHT = [
  "Варианты развертывания под контролем клиента",
  "Безопасная индексация документов",
  "Ответы с источниками",
  "Поиск с учетом прав доступа",
  "Поведение при отсутствии надежного источника",
  "Тестовые вопросы перед запуском",
  "Обратная связь и проверка ответов",
  "Выявление пробелов в знаниях",
  "Гибкая архитектура",
  "Быстрое, но контролируемое внедрение",
  "Экспертиза в ИИ и software delivery",
];

export function Difference() {
  return (
    <Section id="difference">
      <div className="max-w-3xl">
        <Eyebrow>Отличие Atlas</Eyebrow>
        <h2 className="text-balance text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
          Конфиденциальность, скорость, гибкость и контроль качества — в одном
          продукте.
        </h2>
      </div>
      <div className="mt-12 grid gap-4 lg:grid-cols-2">
        <div className="atlas-card p-6 sm:p-8">
          <div className="mb-1 text-[11px] font-medium uppercase tracking-[0.18em] text-muted-foreground">
            Обычный RAG-чатбот
          </div>
          <h3 className="text-lg font-semibold tracking-tight text-muted-foreground">
            Базовое решение
          </h3>
          <ul className="mt-6 space-y-3 text-[14px]">
            {LEFT.map((s) => (
              <li key={s} className="flex items-start gap-3 text-muted-foreground">
                <X className="mt-0.5 h-4 w-4 shrink-0 opacity-60" />
                <span>{s}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="relative overflow-hidden rounded-2xl border border-foreground bg-gradient-to-br from-foreground via-foreground to-[oklch(0.18_0.05_260)] p-6 text-background shadow-2xl sm:p-8">
          <div className="absolute -top-20 -right-20 h-56 w-56 rounded-full bg-accent/25 blur-3xl pointer-events-none" />
          <div className="mb-1 text-[11px] font-medium uppercase tracking-[0.18em] text-accent">
            OrgMind Atlas
          </div>
          <h3 className="text-lg font-semibold tracking-tight">
            Продукт для внутреннего использования
          </h3>
          <ul className="mt-6 space-y-3 text-[14px]">
            {RIGHT.map((s) => (
              <li key={s} className="flex items-start gap-3">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-verified" />
                <span>{s}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <p className="mt-10 max-w-3xl border-l-2 border-accent pl-5 text-[15px] leading-relaxed text-foreground">
        Atlas создается для реального внутреннего использования.
      </p>
    </Section>
  );
}