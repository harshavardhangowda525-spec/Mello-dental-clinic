import { clinic } from "@/config/clinic";

export type Enquiry = { name: string; mobile: string; treatment: string; date: string; time: string; message: string };
export type EnquiryErrors = Partial<Record<keyof Enquiry, string>>;

/** The clinic's calendar day, whatever time zone the visitor's device is in. */
export const todayInIndia = () => new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata" }).format(new Date());

/** Accepts Indian mobiles (with or without +91 or a leading 0) and full international numbers. */
export function isValidMobile(input: string) {
  if (!/^\+?[\d\s().-]+$/.test(input.trim())) return false;
  const digits = input.replace(/\D/g, "");
  if (input.trim().startsWith("+") && !digits.startsWith("91")) return digits.length >= 8 && digits.length <= 15;
  return /^(?:91|0)?[6-9]\d{9}$/.test(digits);
}

export function validateEnquiry(v: Enquiry, today: string): EnquiryErrors {
  const errors: EnquiryErrors = {};
  if (v.name.trim().length < 2) errors.name = "Please enter your full name.";
  if (!isValidMobile(v.mobile)) errors.mobile = "Please enter a valid mobile number, such as 98765 43210.";
  if (!v.treatment) errors.treatment = "Please choose a treatment, or select “Not sure yet”.";
  if (!/^\d{4}-\d{2}-\d{2}$/.test(v.date)) errors.date = "Please choose a date.";
  else if (v.date < today) errors.date = "Please choose today or a later date.";
  if (!v.time) errors.time = "Please choose a time of day.";
  return errors;
}

export function composeEnquiry(v: Enquiry) {
  const date = new Intl.DateTimeFormat("en-IN", { weekday: "long", day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(`${v.date}T00:00:00Z`));
  return [
    `Hello ${clinic.name}, I would like to request an appointment.`,
    "",
    `Name: ${v.name.trim()}`,
    `Mobile: ${v.mobile.trim()}`,
    `Treatment of interest: ${v.treatment}`,
    `Preferred date: ${date}`,
    `Preferred time: ${v.time}`,
    ...(v.message.trim() ? [`Message: ${v.message.trim()}`] : []),
    "",
    "I understand this is a request and the clinic will confirm the appointment.",
  ].join("\n");
}
