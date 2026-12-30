import { Check } from "lucide-react";
import { useState, type FormEvent, type ReactNode } from "react";

import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { contact, serviceCategories, team } from "@/config/site";
import { ui } from "@/config/translations";
import {
  buildWhatsAppMessage,
  buildWhatsAppUrl,
  localToday,
  validateAppointment,
  type AppointmentErrors,
  type AppointmentValues,
} from "@/lib/appointment";
import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";

import { btn, Reveal, SectionHeading } from "./primitives";

const EMPTY: AppointmentValues = {
  name: "",
  phone: "",
  service: "",
  specialist: "any",
  date: "",
  message: "",
};

const FIELD =
  "min-h-11 w-full border border-espresso/25 bg-offwhite px-4 py-2.5 text-base text-espresso transition-colors duration-300 placeholder:text-muted-foreground focus:border-burgundy focus:outline-hidden aria-invalid:border-destructive";

function Field({
  id,
  label,
  error,
  className,
  children,
}: {
  id: string;
  label: string;
  error?: string | undefined;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-2 block text-sm font-medium">
        {label}
      </label>
      {children}
      {error ? (
        <p id={`${id}-error`} role="alert" className="mt-2 text-sm text-destructive">
          {error}
        </p>
      ) : null}
    </div>
  );
}

export function AppointmentForm() {
  const { t, dir } = useI18n();
  const [values, setValues] = useState<AppointmentValues>(EMPTY);
  const [errors, setErrors] = useState<AppointmentErrors>({});
  const [sentUrl, setSentUrl] = useState<string | null>(null);

  const set = (key: keyof AppointmentValues, value: string) => {
    setValues((v) => ({ ...v, [key]: value }));
    if (key === "name" || key === "phone" || key === "service" || key === "date") {
      setErrors((e) => {
        const { [key]: _removed, ...rest } = e;
        return rest;
      });
    }
  };
  const err = (key: keyof AppointmentErrors) => {
    const code = errors[key];
    return code ? t(ui.form.errors[code]) : undefined;
  };
  const aria = (id: string, key: keyof AppointmentErrors) =>
    errors[key] ? { "aria-invalid": true as const, "aria-describedby": `${id}-error` } : {};

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const found = validateAppointment(values, localToday());
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    const service = serviceCategories.flatMap((c) => c.items).find((i) => i.en === values.service);
    const member = team.find((m) => m.key === values.specialist);
    const message = buildWhatsAppMessage(
      {
        ...values,
        service: service ? t(service) : values.service,
        specialist: member ? t(member.name) : t(ui.form.anySpecialist),
      },
      {
        greeting: t(ui.form.wa.greeting),
        name: t(ui.form.wa.name),
        phone: t(ui.form.wa.phone),
        service: t(ui.form.wa.service),
        specialist: t(ui.form.wa.specialist),
        date: t(ui.form.wa.date),
        message: t(ui.form.wa.message),
      },
    );
    const url = buildWhatsAppUrl(contact.whatsappNumber, message);
    window.open(url, "_blank", "noopener,noreferrer");
    setSentUrl(url);
  };

  return (
    <section id="appointment" className="bg-ivory py-16 md:py-20 lg:py-28">
      <div className="container-hana grid lg:grid-cols-12">
        <div className="bg-burgundy p-7 text-offwhite sm:p-10 lg:col-span-5 lg:p-12">
          <SectionHeading
            tone="dark"
            eyebrow={t(ui.form.eyebrow)}
            title={t(ui.form.title)}
            intro={t(ui.form.intro)}
          />
          <Reveal delay={100}>
            <ol className="mt-9 border-t border-offwhite/20">
              {ui.form.steps.map((step, i) => (
                <li
                  key={step.en}
                  className="flex items-baseline gap-4 border-b border-offwhite/20 py-3.5"
                >
                  <span className="font-[Cormorant_Garamond] text-lg text-butter" dir="ltr">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {t(step)}
                </li>
              ))}
            </ol>
            <p className="mt-6 border-s-2 border-champagne ps-4 text-sm text-offwhite/65">
              {t(ui.form.demoNumber)}
            </p>
          </Reveal>
        </div>

        <Reveal className="border border-t-0 border-espresso/10 bg-offwhite p-6 sm:p-10 lg:col-span-7 lg:border-s-0 lg:border-t lg:p-12">
          {sentUrl ? (
            <div role="status" className="fade-in">
              <span className="flex size-12 items-center justify-center rounded-full bg-burgundy text-butter">
                <Check aria-hidden className="size-6" />
              </span>
              <h3 className="display display-md mt-7">{t(ui.form.successTitle)}</h3>
              <p className="mt-4 text-muted-foreground">{t(ui.form.successBody)}</p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href={sentUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={btn("burgundy")}
                >
                  {t(ui.form.openAgain)}
                </a>
                <button
                  type="button"
                  className={btn("outlineDark")}
                  onClick={() => {
                    setValues(EMPTY);
                    setSentUrl(null);
                  }}
                >
                  {t(ui.form.another)}
                </button>
              </div>
            </div>
          ) : (
            <form noValidate onSubmit={onSubmit} className="grid gap-5 sm:grid-cols-2">
              <Field id="ap-name" label={t(ui.form.name)} error={err("name")}>
                <input
                  id="ap-name"
                  type="text"
                  autoComplete="name"
                  value={values.name}
                  onChange={(e) => set("name", e.target.value)}
                  className={FIELD}
                  {...aria("ap-name", "name")}
                />
              </Field>
              <Field id="ap-phone" label={t(ui.form.phone)} error={err("phone")}>
                <input
                  id="ap-phone"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  dir="ltr"
                  value={values.phone}
                  onChange={(e) => set("phone", e.target.value)}
                  className={cn(FIELD, "rtl:text-end")}
                  {...aria("ap-phone", "phone")}
                />
              </Field>
              <Field id="ap-service" label={t(ui.form.service)} error={err("service")}>
                <Select dir={dir} value={values.service} onValueChange={(v) => set("service", v)}>
                  <SelectTrigger
                    id="ap-service"
                    className={cn(FIELD, "h-auto rounded-none shadow-none")}
                    {...aria("ap-service", "service")}
                  >
                    <SelectValue placeholder={t(ui.form.servicePlaceholder)} />
                  </SelectTrigger>
                  <SelectContent className="max-h-72 rounded-none">
                    {serviceCategories.map((c) => (
                      <SelectGroup key={c.id}>
                        <SelectLabel className="text-burgundy">{t(c.title)}</SelectLabel>
                        {c.items.map((item) => (
                          <SelectItem key={item.en} value={item.en}>
                            {t(item)}
                          </SelectItem>
                        ))}
                      </SelectGroup>
                    ))}
                  </SelectContent>
                </Select>
              </Field>
              <Field id="ap-specialist" label={t(ui.form.specialist)}>
                <Select
                  dir={dir}
                  value={values.specialist}
                  onValueChange={(v) => set("specialist", v)}
                >
                  <SelectTrigger
                    id="ap-specialist"
                    className={cn(FIELD, "h-auto rounded-none shadow-none")}
                  >
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="rounded-none">
                    <SelectItem value="any">{t(ui.form.anySpecialist)}</SelectItem>
                    {team.map((m) => (
                      <SelectItem key={m.key} value={m.key}>
                        {t(m.name)} — {t(m.role)}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </Field>
              <Field
                id="ap-date"
                label={t(ui.form.date)}
                error={err("date")}
                className="sm:col-span-2"
              >
                <input
                  id="ap-date"
                  type="date"
                  value={values.date}
                  onChange={(e) => set("date", e.target.value)}
                  className={FIELD}
                  {...aria("ap-date", "date")}
                />
              </Field>
              <Field id="ap-message" label={t(ui.form.message)} className="sm:col-span-2">
                <textarea
                  id="ap-message"
                  rows={4}
                  maxLength={500}
                  value={values.message}
                  placeholder={t(ui.form.messagePlaceholder)}
                  onChange={(e) => set("message", e.target.value)}
                  className={FIELD}
                />
              </Field>
              <button type="submit" className={btn("burgundy", "sm:col-span-2")}>
                {t(ui.form.submit)}
              </button>
            </form>
          )}
        </Reveal>
      </div>
    </section>
  );
}
