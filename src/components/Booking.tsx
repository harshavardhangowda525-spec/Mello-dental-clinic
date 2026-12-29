"use client";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, CalendarCheck, MessageCircle, Phone } from "lucide-react";
import { clinic } from "@/config/clinic";
import { services } from "@/config/services";
import { check, times, today, whatsappLink, type Request } from "@/lib/request";
import { Words } from "./Words";
const blank: Request = { name: "", phone: "", date: "", time: "", reason: "" };
const ways = [
  [CalendarCheck, "Book through HealthPlix", "Opens the online booking service", clinic.healthplix],
  [Phone, `Call ${clinic.phone.display}`, "Quickest if you are in pain", clinic.phone.href],
  [MessageCircle, "Message on WhatsApp", "Ask a question first", clinic.whatsapp],
] as const;

export function Booking() {
  const [v, setV] = useState(blank), [err, setErr] = useState<ReturnType<typeof check>>({}), [link, setLink] = useState(""), [min, setMin] = useState("");
  const form = useRef<HTMLFormElement>(null), done = useRef<HTMLHeadingElement>(null);
  useEffect(() => { setMin(today()); const f = (e: Event) => { setLink(""); setV((o) => ({ ...o, reason: (e as CustomEvent<string>).detail })); }; addEventListener("choose-service", f); return () => removeEventListener("choose-service", f); }, []);
  useEffect(() => { if (link) done.current?.focus(); }, [link]);
  const bind = (k: keyof Request) => ({ id: `f-${k}`, name: k, value: v[k], "aria-invalid": !!err[k], "aria-describedby": err[k] ? `e-${k}` : undefined, className: "field", onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => { setV({ ...v, [k]: e.target.value }); if (err[k]) setErr({ ...err, [k]: undefined }); } });
  const row = (k: keyof Request, label: string, el: React.ReactNode, cls = "") => <div className={cls}><label htmlFor={`f-${k}`} className="text-sm font-medium text-white/80">{label}</label>{el}{err[k] && <p id={`e-${k}`} className="mt-2 text-sm text-[#ffc4bb]">{err[k]}</p>}</div>;
  const submit = (e: React.FormEvent) => {
    e.preventDefault(); const x = check(v); setErr(x);
    const first = (Object.keys(blank) as (keyof Request)[]).find((k) => x[k]);
    if (first) { form.current?.querySelector<HTMLElement>(`#f-${first}`)?.focus(); return; }
    const url = whatsappLink(v); setLink(url); window.open(url, "_blank", "noopener");
  };
  return (
    <section id="appointment" className="on-navy grain relative overflow-hidden bg-navy py-24 text-white lg:py-36">
      <img src="/img/pain-800.webp" alt="" loading="lazy" width={800} height={1000} data-drift="10" className="absolute -left-[14%] top-0 hidden h-[118%] w-[62%] object-cover opacity-20 [mask-image:linear-gradient(90deg,#000_35%,transparent_92%)] lg:block" />
      <div className="wrap relative z-10 grid gap-14 lg:grid-cols-[0.85fr_1fr] lg:gap-24">
        <div className="flex flex-col">
          <h2 className="h-sec" data-words><Words text="Let’s Take Care of Your Smile." em={["Smile."]} /></h2>
          <p data-up className="mt-6 max-w-md text-lg text-white/78">Send a request with a time that suits you, or pick whichever way of booking you prefer.</p>
          <ul className="mt-10 lg:mt-auto lg:pt-16" data-up>
            {ways.map(([I, t, d, href]) => <li key={t} className="border-t border-white/16 last:border-b"><a href={href} {...(href.startsWith("http") && { target: "_blank", rel: "noopener" })} className="group flex items-center gap-5 py-5 transition-[padding] duration-500 ease-lux hover:pl-3"><I aria-hidden strokeWidth={1.4} className="shrink-0 text-gold" /><span className="flex-1"><span className="block font-semibold">{t}</span><span className="text-[0.94rem] text-white/70">{d}</span></span><ArrowUpRight aria-hidden size={19} className="text-white/60 transition-transform duration-500 group-hover:-translate-y-1 group-hover:translate-x-1" /></a></li>)}
          </ul>
        </div>
        <div className="glass-navy rounded-md p-6 sm:p-10" data-up>
          {link ? (
            <div role="status">
              <h3 ref={done} tabIndex={-1} className="text-[2.4rem] outline-none">One step left: press send in WhatsApp.</h3>
              <p className="mt-5 text-white/80">Your request is written out as a message, ready to go. The clinic sees it only after you send it, and <strong className="text-white">nothing is booked until they reply to confirm.</strong></p>
              <div className="mt-8 flex flex-wrap gap-3"><a href={link} target="_blank" rel="noopener" className="btn btn-gold">Open WhatsApp<ArrowUpRight size={18} /></a><button type="button" className="btn btn-line" onClick={() => setLink("")}>Edit my details</button></div>
              <p className="mt-8 text-white/75">No WhatsApp? Call <a className="link font-semibold text-white" href={clinic.phone.href}>{clinic.phone.display}</a>.</p>
            </div>
          ) : (
            <form ref={form} noValidate onSubmit={submit} className="grid gap-x-8 gap-y-7 sm:grid-cols-2">
              {row("name", "Patient name", <input {...bind("name")} autoComplete="name" />, "sm:col-span-2")}
              {row("phone", "Phone number", <input {...bind("phone")} type="tel" inputMode="tel" autoComplete="tel-national" />, "sm:col-span-2")}
              {row("date", "Preferred date", <input {...bind("date")} type="date" min={min} />)}
              {row("time", "Preferred time", <select {...bind("time")}><option value="">Choose a time</option>{times.map((t) => <option key={t}>{t}</option>)}</select>)}
              {row("reason", "Treatment or reason for visiting", <select {...bind("reason")}><option value="">Choose a reason</option>{services.map((s) => <option key={s.id}>{s.name}</option>)}<option>Something else</option></select>, "sm:col-span-2")}
              <div className="sm:col-span-2"><button className="btn btn-gold w-full">Request Appointment</button><p className="mt-4 text-sm text-white/70">Opens WhatsApp with your details filled in. This website does not store them.</p></div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
