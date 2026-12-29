import { clinic } from "@/config/clinic";
export type Request = { name: string; phone: string; date: string; time: string; reason: string };
export const times = ["Before 2 PM", "After 6:30 PM", "Any time the clinic is open"];
/** Today in India, as YYYY-MM-DD. */
export const today = () => new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata" }).format(new Date());
export const tidyPhone = (v: string) => { const d = v.replace(/\D/g, ""); return d.length === 12 && d.startsWith("91") ? d.slice(2) : d.length === 11 && d.startsWith("0") ? d.slice(1) : d; };
export function check(r: Request) {
  const e: Partial<Record<keyof Request, string>> = {};
  if (r.name.trim().length < 2) e.name = "Please enter the patient’s name.";
  if (!/^[6-9]\d{9}$/.test(tidyPhone(r.phone))) e.phone = "Please enter a 10-digit Indian mobile number.";
  if (!r.date) e.date = "Please choose a date."; else if (r.date < today()) e.date = "Please choose today or a later date.";
  if (!r.time) e.time = "Please choose a time.";
  if (!r.reason) e.reason = "Please choose a reason.";
  return e;
}
export function whatsappLink(r: Request) {
  const [y, mo, d] = r.date.split("-").map(Number);
  const date = new Date(Date.UTC(y, mo - 1, d)).toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
  return `${clinic.whatsapp}?text=${encodeURIComponent([`Hello ${clinic.name}, I would like to request an appointment.`, "", `Patient: ${r.name.trim()}`, `Phone: +91 ${tidyPhone(r.phone)}`, `Preferred date: ${date}`, `Preferred time: ${r.time}`, `Reason: ${r.reason}`, "", "Please let me know if this time is available."].join("\n"))}`;
}
