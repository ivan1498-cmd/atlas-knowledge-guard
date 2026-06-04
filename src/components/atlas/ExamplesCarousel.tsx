import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { FileText, Sparkles } from "lucide-react";

const CARDS = [
  {
    q: "Какой у нас порядок согласования расходов?",
    a: "Расходы до 50 000 ₸ согласуются непосредственным руководителем. Расходы выше 50 000 ₸ дополнительно направляются финансовому менеджеру. Для командировочных и представительских расходов необходимо приложить подтверждающие документы до закрытия авансового отчета.",
    s: "Политика расходов, раздел 3.2 «Согласование расходов», абз. 2–4",
  },
  {
    q: "Где находится актуальный чек-лист для онбординга?",
    a: "Актуальный чек-лист для онбординга находится в базе HR-документов. Он включает подготовку рабочего доступа, вводную встречу с руководителем, подключение к внутренним системам, ознакомление с политиками компании и контрольную встречу по итогам первой недели.",
    s: "HR / Онбординг, документ «Чек-лист нового сотрудника», раздел 1 «Первые 5 рабочих дней»",
  },
  {
    q: "Какая инструкция описывает процесс ответов на вопросы клиента?",
    a: "Процесс описан в инструкции по обработке входящих клиентских запросов. В документе указаны этапы регистрации запроса, определения ответственного, проверки статуса, подготовки ответа и передачи вопроса на эскалацию при необходимости.",
    s: "Операционные регламенты, документ «Обработка клиентских запросов», раздел 2 «Порядок работы с запросом»",
  },
  {
    q: "Суммируй проектные материалы по этому клиенту.",
    a: "По проектным материалам видно, что клиент планирует внедрение в два этапа: сначала пилот для внутренней базы знаний, затем расширение на операционные документы и шаблоны. Основные ограничения связаны с доступами, безопасностью данных и качеством исходной документации.",
    s: "Проекты / Клиентские материалы, документ «Project Brief», разделы 1.1 «Цель проекта» и 2.3 «Ограничения»",
  },
  {
    q: "Есть ли у нас стандартный ответ на такой вопрос клиента?",
    a: "Да, для такого вопроса есть утвержденная формулировка. Ответ должен объяснять, что сроки внедрения зависят от объема источников, требований к безопасности, количества пользователей и необходимости интеграций. Для точной оценки предлагается провести аудит.",
    s: "Продажи / FAQ, документ «Стандартные ответы клиентам», раздел 5 «Сроки и оценка внедрения»",
  },
];

export function ExamplesCarousel() {
  return (
    <div className="relative overflow-hidden rounded-3xl border border-border bg-gradient-to-br from-card via-background to-muted/40 p-5 shadow-[var(--shadow-card)] sm:p-8">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-24 -right-16 h-64 w-64 rounded-full opacity-30 blur-3xl"
        style={{ background: "var(--gradient-accent)" }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent, color-mix(in oklab, var(--color-accent) 70%, transparent), transparent)",
        }}
      />
      <div className="relative mb-6 flex flex-col gap-3 sm:mb-8 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.18em] text-accent">
            <Sparkles className="h-3 w-3" />
            Примеры
          </div>
          <h3 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            Примеры вопросов
          </h3>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">
            Atlas отвечает на вопросы сотрудников со ссылками на конкретные
            документы и разделы.
          </p>
        </div>
      </div>
      <Carousel opts={{ align: "start" }} className="w-full">
        <CarouselContent className="-ml-4">
          {CARDS.map((c, i) => (
            <CarouselItem
              key={i}
              className="pl-4 md:basis-1/2 lg:basis-1/3"
            >
              <div className="flex h-full flex-col atlas-card-soft p-5 sm:p-6">
                <div className="text-[10px] font-mono uppercase tracking-[0.18em] text-muted-foreground">
                  Atlas · ответ
                </div>
                <div className="mt-4">
                  <div className="text-[11px] font-medium uppercase tracking-[0.16em] text-accent">
                    Вопрос
                  </div>
                  <p className="mt-1 text-[15px] font-medium leading-snug text-foreground">
                    {c.q}
                  </p>
                </div>
                <div className="mt-4 flex-1">
                  <div className="text-[11px] font-medium uppercase tracking-[0.16em] text-muted-foreground">
                    Ответ
                  </div>
                  <p className="mt-1 text-sm leading-relaxed text-foreground">
                    {c.a}
                  </p>
                </div>
                <div className="mt-5 border-t border-border pt-4">
                  <div className="text-[11px] font-medium uppercase tracking-[0.16em] text-muted-foreground">
                    Источник
                  </div>
                  <div className="mt-2 inline-flex max-w-full items-start gap-2 rounded-lg border border-border bg-muted/60 px-3 py-2 text-[12px] leading-snug text-accent">
                    <FileText className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                    <span className="underline-offset-2 hover:underline">
                      {c.s}
                    </span>
                  </div>
                </div>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <div className="mt-6 flex items-center justify-end gap-2">
          <CarouselPrevious className="static translate-y-0 rounded-lg" />
          <CarouselNext className="static translate-y-0 rounded-lg" />
        </div>
      </Carousel>
    </div>
  );
}