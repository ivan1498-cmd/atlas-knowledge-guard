import { useState, type FormEvent, type ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Mail, Send, CheckCircle2 } from "lucide-react";
import { z } from "zod";

const ContactSchema = z.object({
  name: z.string().trim().min(2, "Укажите имя").max(100),
  company: z.string().trim().min(2, "Укажите компанию").max(150),
  email: z.string().trim().email("Некорректный email").max(255),
  message: z.string().trim().min(10, "Опишите задачу подробнее").max(2000),
});

type Values = z.infer<typeof ContactSchema>;

export function FinalCTA() {
  const [values, setValues] = useState<Values>({ name: "", company: "", email: "", message: "" });
  const [errors, setErrors] = useState<Partial<Record<keyof Values, string>>>({});
  const [sent, setSent] = useState(false);

  const update =
    (k: keyof Values) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setValues((v) => ({ ...v, [k]: e.target.value }));

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const parsed = ContactSchema.safeParse(values);
    if (!parsed.success) {
      const fieldErrors: Partial<Record<keyof Values, string>> = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] as keyof Values;
        if (!fieldErrors[key]) fieldErrors[key] = issue.message;
      }
      setErrors(fieldErrors);
      return;
    }
    setErrors({});
    const { name, company, email, message } = parsed.data;
    const subject = encodeURIComponent(`Atlas — запрос на оценку внедрения (${company})`);
    const body = encodeURIComponent(
      `Имя: ${name}\nКомпания: ${company}\nEmail: ${email}\n\nСообщение:\n${message}`,
    );
    window.location.href = `mailto:atlas@orgmind.com?subject=${subject}&body=${body}`;
    setSent(true);
  };

  return (
    <section
      id="contact"
      className="scroll-mt-20 overflow-hidden bg-surface-dark text-surface-dark-foreground"
    >
      <div className="relative mx-auto w-full max-w-[1100px] px-6 py-20 sm:px-8 sm:py-32">
        <div className="absolute -top-24 right-10 h-72 w-72 rounded-full bg-accent/20 blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-10 h-72 w-72 rounded-full bg-verified/10 blur-3xl pointer-events-none" />
        <div className="relative grid min-w-0 gap-12 lg:grid-cols-[1fr_1.1fr] lg:items-start">
          <div className="min-w-0">
            <div className="mb-6 inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.22em] text-accent">
              <span className="h-px w-6 bg-accent" />
              Контакты
            </div>
            <h2 className="text-balance text-3xl font-semibold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
              Начните с <span className="text-gradient-accent">оценки внедрения</span> Atlas.
            </h2>
            <div className="mt-6 space-y-4 text-[15px] leading-relaxed text-surface-dark-muted">
              <p>
                Первый шаг — определить подходящую область знаний, требования
                безопасности, вариант развертывания и рамки пилота.
              </p>
              <p>
                Мы поможем понять, где Atlas может быстро дать ценность и как при
                этом сохранить контроль над данными компании.
              </p>
            </div>
            <a
              href="mailto:atlas@orgmind.com"
              className="mt-8 inline-flex items-center gap-2 text-sm text-surface-dark-foreground transition-colors hover:text-accent"
            >
              <Mail className="h-4 w-4 text-accent" />
              atlas@orgmind.com
            </a>
          </div>

          <form
            onSubmit={onSubmit}
            noValidate
            className="atlas-card-dark relative w-full min-w-0 p-5 sm:p-8 shadow-glow"
          >
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent to-transparent" />
            {sent ? (
              <div className="flex flex-col items-center gap-4 py-10 text-center">
                <CheckCircle2 className="h-12 w-12 text-verified" />
                <h3 className="text-xl font-semibold tracking-tight">
                  Спасибо! Сообщение готово к отправке.
                </h3>
                <p className="max-w-sm text-sm text-surface-dark-muted">
                  Откроется ваш почтовый клиент с предзаполненным письмом. Если
                  этого не произошло — напишите нам на{" "}
                  <a className="text-accent underline-offset-2 hover:underline" href="mailto:atlas@orgmind.com">
                    atlas@orgmind.com
                  </a>
                  .
                </p>
                <Button
                  type="button"
                  variant="outline"
                  className="mt-2 rounded-xl border-surface-dark-border bg-white/5 text-surface-dark-foreground hover:bg-white/10 hover:text-surface-dark-foreground"
                  onClick={() => {
                    setSent(false);
                    setValues({ name: "", company: "", email: "", message: "" });
                  }}
                >
                  Отправить ещё одно
                </Button>
              </div>
            ) : (
              <>
                <h3 className="text-lg font-semibold tracking-tight">
                  Оставьте заявку
                </h3>
                <p className="mt-1 text-sm text-surface-dark-muted">
                  Ответим в течение одного рабочего дня.
                </p>
                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  <Field label="Имя" id="name" error={errors.name}>
                    <Input
                      id="name"
                      value={values.name}
                      onChange={update("name")}
                      maxLength={100}
                      autoComplete="name"
                      className="rounded-lg border-surface-dark-border bg-white/5 text-surface-dark-foreground placeholder:text-surface-dark-muted focus-visible:ring-accent"
                      placeholder="Айгерим"
                    />
                  </Field>
                  <Field label="Компания" id="company" error={errors.company}>
                    <Input
                      id="company"
                      value={values.company}
                      onChange={update("company")}
                      maxLength={150}
                      autoComplete="organization"
                      className="rounded-lg border-surface-dark-border bg-white/5 text-surface-dark-foreground placeholder:text-surface-dark-muted focus-visible:ring-accent"
                      placeholder="ТОО «Пример»"
                    />
                  </Field>
                </div>
                <div className="mt-4">
                  <Field label="Рабочий email" id="email" error={errors.email}>
                    <Input
                      id="email"
                      type="email"
                      value={values.email}
                      onChange={update("email")}
                      maxLength={255}
                      autoComplete="email"
                      className="rounded-lg border-surface-dark-border bg-white/5 text-surface-dark-foreground placeholder:text-surface-dark-muted focus-visible:ring-accent"
                      placeholder="name@company.kz"
                    />
                  </Field>
                </div>
                <div className="mt-4">
                  <Field label="Что хотите обсудить" id="message" error={errors.message}>
                    <Textarea
                      id="message"
                      value={values.message}
                      onChange={update("message")}
                      maxLength={2000}
                      rows={5}
                      className="rounded-lg border-surface-dark-border bg-white/5 text-surface-dark-foreground placeholder:text-surface-dark-muted focus-visible:ring-accent"
                      placeholder="Кратко опишите задачу, тип источников и требования к безопасности."
                    />
                  </Field>
                </div>
                <Button
                  type="submit"
                  size="lg"
                  className="mt-6 w-full rounded-xl bg-accent text-accent-foreground shadow-lg shadow-accent/25 transition-all hover:bg-accent/90 hover:shadow-xl"
                >
                  <Send className="mr-2 h-4 w-4" />
                  Запросить оценку внедрения
                </Button>
                <p className="mt-3 text-center text-[12px] text-surface-dark-muted">
                  Нажимая кнопку, вы соглашаетесь, что мы свяжемся с вами по
                  указанному адресу.
                </p>
              </>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  id,
  error,
  children,
}: {
  label: string;
  id: string;
  error?: string;
  children: ReactNode;
}) {
  return (
    <div className="grid gap-1.5">
      <Label
        htmlFor={id}
        className="text-[12px] font-medium uppercase tracking-[0.14em] text-surface-dark-muted"
      >
        {label}
      </Label>
      {children}
      {error && <p className="text-[12px] text-destructive">{error}</p>}
    </div>
  );
}