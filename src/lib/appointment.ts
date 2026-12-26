/** Appointment request rules: validation and the WhatsApp hand-off message. */

export type AppointmentValues = {
  name: string;
  phone: string;
  service: string;
  specialist: string;
  date: string; // yyyy-mm-dd
  message: string;
};

export type AppointmentErrorKey =
  | "name"
  | "phoneRequired"
  | "phoneInvalid"
  | "service"
  | "dateRequired"
  | "datePast";

export type AppointmentErrors = Partial<
  Record<"name" | "phone" | "service" | "date", AppointmentErrorKey>
>;

/** Converts Persian and Arabic digits to Latin digits. */
export function normalizeDigits(value: string): string {
  return value
    .replace(/[۰-۹]/g, (d) => String(d.charCodeAt(0) - 0x06f0))
    .replace(/[٠-٩]/g, (d) => String(d.charCodeAt(0) - 0x0660));
}

export function isValidPhone(raw: string): boolean {
  const cleaned = normalizeDigits(raw).replace(/[\s\-()]/g, "");
  return /^\+?\d{8,15}$/.test(cleaned);
}

/** `today` is yyyy-mm-dd in the visitor's local time. */
export function validateAppointment(values: AppointmentValues, today: string): AppointmentErrors {
  const errors: AppointmentErrors = {};
  if (values.name.trim().length < 2) errors.name = "name";
  if (!values.phone.trim()) errors.phone = "phoneRequired";
  else if (!isValidPhone(values.phone)) errors.phone = "phoneInvalid";
  if (!values.service) errors.service = "service";
  if (!values.date) errors.date = "dateRequired";
  else if (values.date < today) errors.date = "datePast";
  return errors;
}

export type MessageLabels = {
  greeting: string;
  name: string;
  phone: string;
  service: string;
  specialist: string;
  date: string;
  message: string;
};

/** Builds the text the visitor sends to the salon. Values are already display text. */
export function buildWhatsAppMessage(values: AppointmentValues, labels: MessageLabels): string {
  const lines = [
    labels.greeting,
    "",
    `${labels.name}: ${values.name.trim()}`,
    `${labels.phone}: ${normalizeDigits(values.phone.trim())}`,
    `${labels.service}: ${values.service}`,
    `${labels.specialist}: ${values.specialist}`,
    `${labels.date}: ${values.date}`,
  ];
  if (values.message.trim()) lines.push(`${labels.message}: ${values.message.trim()}`);
  return lines.join("\n");
}

export function buildWhatsAppUrl(number: string, message: string): string {
  return `https://wa.me/${number.replace(/\D/g, "")}?text=${encodeURIComponent(message)}`;
}

export function localToday(now: Date = new Date()): string {
  const pad = (v: number) => String(v).padStart(2, "0");
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
}
