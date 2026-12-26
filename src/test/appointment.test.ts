import { describe, expect, it } from "vitest";

import {
  buildWhatsAppMessage,
  buildWhatsAppUrl,
  validateAppointment,
  type AppointmentValues,
} from "@/lib/appointment";

const valid: AppointmentValues = {
  name: "Sara Ahmadi",
  phone: "۰۹۱۲۱۲۳۴۵۶۷",
  service: "Bridal makeup",
  specialist: "Sara",
  date: "2027-01-10",
  message: "",
};

const labels = {
  greeting: "Hello",
  name: "Name",
  phone: "Phone",
  service: "Service",
  specialist: "Specialist",
  date: "Preferred date",
  message: "Message",
};

describe("appointment request", () => {
  it("accepts a complete request, including a phone number typed in Persian digits", () => {
    expect(validateAppointment(valid, "2027-01-01")).toEqual({});
  });

  it("requires name, phone, service and date", () => {
    const errors = validateAppointment(
      { ...valid, name: " ", phone: "", service: "", date: "" },
      "2027-01-01",
    );
    expect(errors).toEqual({
      name: "name",
      phone: "phoneRequired",
      service: "service",
      date: "dateRequired",
    });
  });

  it("rejects a phone number with letters and a date in the past", () => {
    const errors = validateAppointment({ ...valid, phone: "abc123", date: "2026-12-31" }, "2027-01-01");
    expect(errors).toEqual({ phone: "phoneInvalid", date: "datePast" });
  });

  it("puts every entered detail into the WhatsApp message and link", () => {
    const message = buildWhatsAppMessage({ ...valid, message: "Evening please" }, labels);
    expect(message).toBe(
      [
        "Hello",
        "",
        "Name: Sara Ahmadi",
        "Phone: 09121234567",
        "Service: Bridal makeup",
        "Specialist: Sara",
        "Preferred date: 2027-01-10",
        "Message: Evening please",
      ].join("\n"),
    );
    expect(buildWhatsAppUrl("98 912 000 0000", message)).toBe(
      `https://wa.me/989120000000?text=${encodeURIComponent(message)}`,
    );
  });
});
