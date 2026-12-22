"use client";
import Image from "next/image";
import { AnimatePresence, m } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { clinic, links, whatsappLink } from "@/config/clinic";
import { images } from "@/config/images";
import { treatments } from "@/config/treatments";
import { composeEnquiry, todayInIndia, validateEnquiry, type Enquiry, type EnquiryErrors } from "@/lib/enquiry";
import { Words } from "@/components/ui/Words";
import { TREATMENT_EVENT } from "./Treatments";

const UNSURE = "Not sure yet, please advise";
const times = ["Morning", "Afternoon", "Evening", "Any time"];
const empty: Enquiry = { name: "", mobile: "", treatment: "", date: "", time: "", message: "" };

export function Appointment() {
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [ready, setReady] = useState<string | null>(null);
  const [today, setToday] = useState<string>();
  const form = useRef<HTMLFormElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    setToday(todayInIndia());
    const pick = (e: Event) => {
      setReady(null);
      setValues((v) => ({ ...v, treatment: (e as CustomEvent<string>).detail }));
      setErrors((x) => ({ ...x, treatment: undefined }));
    };
    addEventListener(TREATMENT_EVENT, pick);
    return () => removeEventListener(TREATMENT_EVENT, pick);
  }, []);

  const set = (key: keyof Enquiry) => (e: { target: { value: string } }) => {
    setValues((v) => ({ ...v, [key]: e.target.value }));
    if (errors[key]) setErrors((x) => ({ ...x, [key]: undefined }));
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const found = validateEnquiry(values, todayInIndia());
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) form.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
    else setReady(composeEnquiry(values));
  };

  const props = (key: keyof Enquiry) => ({
    id: `enquiry-${key}`, name: key, value: values[key], onChange: set(key), className: "field",
    "aria-invalid": Boolean(errors[key]), "aria-describedby": errors[key] ? `enquiry-${key}-error` : undefined,
  });

  return (
    <section id="appointment" className="relative isolate overflow-hidden bg-forest py-20 lg:py-32">
      <div data-parallax="6" className="absolute -inset-y-[8%] inset-x-0 -z-10">
        <Image src={images.appointment.src} alt="" fill sizes="100vw" quality={60} className="object-cover" />
      </div>
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(100deg,rgb(24_36_31/0.93)_20%,rgb(24_36_31/0.62)_70%)]" />
      <div className="wrap grid gap-12 lg:grid-cols-12 lg:gap-8">
        <div className="text-ivory lg:col-span-5">
          <h2 data-words className="title max-w-[14ch]"><Words text="Your journey to a healthier smile begins here." /></h2>
          <p data-reveal="up" className="mt-7 max-w-[40ch] text-lg leading-relaxed text-ivory/90">
            Tell us when you would like to come in. We will turn it into a WhatsApp message for you to review and send.
          </p>
          <p data-reveal="up" className="mt-4 max-w-[40ch] leading-relaxed text-ivory/85">
            This is a request, not a booking. Your appointment is set only when the clinic confirms it.
          </p>
          <p data-reveal="up" className="mt-9">Prefer to talk? <a href={links.call} className="link ml-1 whitespace-nowrap font-semibold">{clinic.phone.display}</a></p>
        </div>

        <div className="rounded-[2rem] bg-ivory p-6 sm:p-10 lg:col-span-6 lg:col-start-7 lg:rounded-[2.5rem] lg:p-12">
          <AnimatePresence mode="wait" initial={false} onExitComplete={() => heading.current?.focus({ preventScroll: true })}>
            {ready === null ? (
              <m.form key="form" ref={form} noValidate onSubmit={submit} exit={{ opacity: 0, y: -16, transition: { duration: 0.25 } }} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="grid gap-x-8 gap-y-6 sm:grid-cols-2">
                <Field label="Full name" name="name" error={errors.name}><input {...props("name")} autoComplete="name" maxLength={80} required /></Field>
                <Field label="Mobile number" name="mobile" error={errors.mobile}><input {...props("mobile")} type="tel" inputMode="tel" autoComplete="tel" maxLength={20} required /></Field>
                <Field label="Treatment of interest" name="treatment" error={errors.treatment} wide>
                  <Select {...props("treatment")} options={[...treatments.map((t) => t.name), UNSURE]} />
                </Field>
                <Field label="Preferred date" name="date" error={errors.date}><input {...props("date")} type="date" min={today} required /></Field>
                <Field label="Preferred time" name="time" error={errors.time}><Select {...props("time")} options={times} /></Field>
                <Field label="Message (optional)" name="message" error={errors.message} wide>
                  <textarea {...props("message")} rows={2} maxLength={400} aria-describedby="enquiry-note" />
                </Field>
                <p id="enquiry-note" className="text-sm leading-relaxed text-forest/80 sm:col-span-2">Please leave out medical records and health details. This website does not store what you enter.</p>
                <button type="submit" className="btn btn-dark sm:col-span-2">Prepare my enquiry</button>
              </m.form>
            ) : (
              <m.div key="ready" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, transition: { duration: 0.2 } }}>
                <h3 ref={heading} tabIndex={-1} className="text-4xl leading-none outline-none lg:text-5xl">Your message is ready.</h3>
                <p className="mt-4 leading-relaxed text-forest/85">Nothing has been sent yet. Open WhatsApp, check the message and press send. The clinic will reply to confirm a time.</p>
                <p className="mt-7 whitespace-pre-line rounded-2xl rounded-bl-none bg-sage/35 p-6 text-[0.95rem] leading-relaxed [overflow-wrap:anywhere]">{ready}</p>
                <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
                  <a href={whatsappLink(ready)} target="_blank" rel="noopener" className="btn btn-dark">Open WhatsApp<ArrowUpRight aria-hidden size={18} strokeWidth={1.75} /><span className="sr-only">(opens in a new tab)</span></a>
                  <button type="button" onClick={() => setReady(null)} className="link font-medium">Edit details</button>
                </div>
              </m.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

function Field({ label, name, error, wide, children }: { label: string; name: string; error?: string; wide?: boolean; children: ReactNode }) {
  return (
    <div className={`min-w-0 ${wide ? "sm:col-span-2" : ""}`}>
      <label htmlFor={`enquiry-${name}`} className="text-sm font-semibold">{label}</label>
      {children}
      {error && <p id={`enquiry-${name}-error`} className="mt-2 text-sm font-medium text-[#96331f]">{error}</p>}
    </div>
  );
}

function Select({ options, ...props }: { options: string[] } & React.SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <div className="relative">
      <select {...props} required className="field pr-8">
        <option value="" disabled>Please choose</option>
        {options.map((o) => <option key={o}>{o}</option>)}
      </select>
      <svg aria-hidden viewBox="0 0 16 8" fill="none" className="pointer-events-none absolute right-1 top-1/2 w-4"><path d="M1 1 Q8 11 15 1" stroke="currentColor" strokeWidth="1.4" /></svg>
    </div>
  );
}
