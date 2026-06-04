import { Button } from "@/components/ui/button";

const COLS = [
  {
    h: "Продукт",
    links: [
      ["Обзор", "#overview"],
      ["Конфиденциальность", "#privacy"],
      ["Контроль качества", "#quality"],
      ["Архитектура", "#architecture"],
      ["Сценарии", "#use-cases"],
      ["Внедрение", "#delivery"],
    ],
  },
  {
    h: "Развертывание",
    links: [
      ["Локальное развертывание", "#privacy"],
      ["Частное облако", "#privacy"],
      ["Управляемое облако", "#privacy"],
    ],
  },
  {
    h: "OrgMind",
    links: [
      ["Фреймворк OrgMind", "#why-orgmind"],
      ["Услуги OrgMind", "#why-orgmind"],
      ["Контакты", "#contact"],
    ],
  },
  {
    h: "Доверие",
    links: [
      ["Конфиденциальность", "#privacy"],
      ["Безопасность", "#privacy"],
      ["Условия", "#contact"],
    ],
  },
];

export function Footer() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto w-full max-w-[1200px] px-6 py-16 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_2fr]">
          <div>
            <div className="flex items-center gap-2 font-semibold tracking-tight">
              <span className="grid h-7 w-7 place-items-center rounded-lg bg-gradient-to-br from-foreground to-[oklch(0.30_0.05_260)] text-background shadow-md text-[11px] font-bold">
                OM
              </span>
              <span>OrgMind Atlas</span>
            </div>
            <p className="mt-5 text-[14px] font-medium text-foreground">
              Приватный ИИ-агент для работы с корпоративными знаниями.
            </p>
            <p className="mt-3 max-w-md text-[13px] leading-relaxed text-muted-foreground">
              Atlas помогает компаниям превращать внутренние знания в доступную
              и структурированную информацию с развертыванием под контролем
              клиента, гибкой архитектурой и встроенным контролем качества.
            </p>
            <Button asChild className="mt-6 rounded-lg">
              <a href="#contact">Запросить оценку внедрения</a>
            </Button>
          </div>
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
            {COLS.map((c) => (
              <div key={c.h}>
                <div className="mb-3 text-[11px] font-medium uppercase tracking-[0.18em] text-muted-foreground">
                  {c.h}
                </div>
                <ul className="space-y-2">
                  {c.links.map(([label, href]) => (
                    <li key={label}>
                      <a
                        href={href}
                        className="text-[13px] text-foreground hover:text-accent"
                      >
                        {label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-12 flex flex-col gap-3 border-t border-border pt-6 text-[12px] text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <div>© {new Date().getFullYear()} OrgMind. Все права защищены.</div>
          <div>atlas.orgmind.com</div>
        </div>
      </div>
    </footer>
  );
}