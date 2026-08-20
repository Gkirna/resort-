/**
 * Enquiry form helpers — pure functions, no data imports (used by the client
 * form). The copy for labels/messages is passed in from resortData.
 */

export type EnquiryField =
  "name" | "phone" | "checkIn" | "checkOut" | "guests" | "interest" | "message";

export type EnquiryValues = Record<EnquiryField, string>;

export const EMPTY_ENQUIRY: EnquiryValues = {
  name: "",
  phone: "",
  checkIn: "",
  checkOut: "",
  guests: "",
  interest: "",
  message: "",
};

export interface EnquiryErrorCopy {
  required: string;
  phone: string;
  dates: string;
  guests: string;
}

/** Formats "YYYY-MM-DD" as e.g. "14 Sept 2026" without timezone drift. */
export function formatEnquiryDate(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  if (!y || !m || !d) return iso;
  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(new Date(y, m - 1, d));
}

/** Today's date as "YYYY-MM-DD" in the visitor's local time. */
export function todayIso(): string {
  const now = new Date();
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
}

export function validateEnquiry(
  values: EnquiryValues,
  copy: EnquiryErrorCopy,
): Partial<Record<EnquiryField, string>> {
  const errors: Partial<Record<EnquiryField, string>> = {};

  if (values.name.trim().length < 2) errors.name = copy.required;

  const digits = values.phone.replace(/\D/g, "");
  if (!values.phone.trim()) errors.phone = copy.required;
  else if (digits.length < 8 || digits.length > 15) errors.phone = copy.phone;

  if (values.checkIn && values.checkOut && values.checkOut < values.checkIn) {
    errors.checkOut = copy.dates;
  }

  if (values.guests.trim()) {
    const n = Number(values.guests);
    if (!Number.isInteger(n) || n < 1 || n > 50) errors.guests = copy.guests;
  }

  return errors;
}

/** Builds the human-readable message sent via WhatsApp / email. */
export function buildEnquiryMessage(
  values: EnquiryValues,
  labels: Record<EnquiryField, string>,
  intro: string,
): string {
  const lines: string[] = [intro, ""];
  const add = (field: EnquiryField, value: string) => {
    if (value.trim()) lines.push(`${labels[field]}: ${value.trim()}`);
  };
  add("name", values.name);
  add("phone", values.phone);
  add("checkIn", values.checkIn ? formatEnquiryDate(values.checkIn) : "");
  add("checkOut", values.checkOut ? formatEnquiryDate(values.checkOut) : "");
  add("guests", values.guests);
  add("interest", values.interest);
  add("message", values.message);
  return lines.join("\n");
}

export function mailtoUrl(
  email: string,
  subject: string,
  body: string,
): string {
  const params = new URLSearchParams({
    subject,
    body: body.replace(/\n/g, "\r\n"),
  });
  // URLSearchParams encodes spaces as "+", which mail clients show literally.
  return `mailto:${email}?${params.toString().replace(/\+/g, "%20")}`;
}
