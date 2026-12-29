"use client";
import { useRef, useState } from "react";
import { ArrowRight, Plus, X } from "lucide-react";
import { services, type Service } from "@/config/services";
import { clinic } from "@/config/clinic";
import { Pic } from "./Pic";
import { Words } from "./Words";

export const chooseService = (name: string) => dispatchEvent(new CustomEvent("choose-service", { detail: name }));

function tilt(e: React.PointerEvent<HTMLElement>) {
  if (e.pointerType !== "mouse" || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const r = e.currentTarget.getBoundingClientRect(), s = e.currentTarget.style;
  s.setProperty("--x", String((e.clientX - r.left) / r.width - 0.5)); s.setProperty("--y", String((e.clientY - r.top) / r.height - 0.5));
}
const untilt = (e: React.PointerEvent<HTMLElement>) => { e.currentTarget.style.setProperty("--x", "0"); e.currentTarget.style.setProperty("--y", "0"); };

export function Services() {
  const dlg = useRef<HTMLDialogElement>(null), [s, setS] = useState<Service>(services[0]);
  const provisional = services.some((x) => !x.confirmed);
  return (
    <section id="services" className="bg-ice py-24 lg:py-36">
      <div className="wrap">
        <div className="grid items-end gap-6 lg:grid-cols-[1.3fr_1fr] lg:gap-16">
          <h2 className="h-sec text-navy" data-words><Words text="Treatment, explained before it starts." em={["explained"]} /></h2>
          <p data-up className="max-w-md text-muted lg:justify-self-end">{provisional ? <>These are treatments people often ask a dental clinic about. <strong className="font-semibold text-navy">The clinic has not yet confirmed this list,</strong> so please check by phone or WhatsApp that yours is offered.</> : "Choose a treatment to see what it involves."}</p>
        </div>
        <ul className="mt-12 grid gap-x-5 gap-y-12 max-sm:-mx-5 max-sm:auto-cols-[78vw] max-sm:grid-flow-col max-sm:snap-x max-sm:snap-mandatory max-sm:scroll-px-5 max-sm:gap-x-4 max-sm:overflow-x-auto max-sm:px-5 max-sm:pb-6 max-sm:[scrollbar-width:none] sm:mt-14 sm:grid-cols-2 lg:mt-20 lg:grid-cols-4">
          {services.map((x, i) => (
            <li key={x.id} data-card className={`snap-start ${i % 2 ? "lg:translate-y-14" : ""}`}>
              <article onPointerMove={tilt} onPointerLeave={untilt} className="group flex h-full flex-col [perspective:1000px]">
                <button type="button" aria-label={`Learn more about ${x.name}`} onClick={() => { setS(x); dlg.current?.showModal(); }} className="relative block aspect-[4/5] w-full overflow-hidden rounded-[3px] shadow-[0_30px_50px_-36px_rgb(16_29_54/.55)] transition-[transform,box-shadow] duration-500 ease-lux [transform:rotateY(calc(var(--x,0)*9deg))_rotateX(calc(var(--y,0)*-9deg))] group-hover:shadow-[0_44px_60px_-34px_rgb(16_29_54/.6)]">
                  <Pic name={x.img} alt={x.alt} sizes="(min-width: 64rem) 21rem, (min-width: 40rem) 46vw, 92vw" className="size-full object-cover transition-transform duration-700 ease-lux [transform:scale(1.04)_translate(calc(var(--x,0)*-14px),calc(var(--y,0)*-14px))] group-hover:[transform:scale(1.11)_translate(calc(var(--x,0)*-22px),calc(var(--y,0)*-22px))]" />
                  <span aria-hidden className={`absolute bottom-4 right-4 grid size-11 place-items-center rounded-full transition-transform duration-500 ease-lux group-hover:rotate-90 ${x.dark ? "bg-gold text-navy" : "bg-navy text-white"}`}><Plus size={20} strokeWidth={1.6} /></span>
                </button>
                <h3 className="mt-5 text-[1.6rem] leading-[1.12] text-navy">{x.name}</h3>
                <p className="mt-2.5 text-[0.97rem] text-muted">{x.short}</p>
                <div className="mt-auto flex gap-6 pt-4 text-[0.94rem] font-semibold text-blue-deep">
                  <button type="button" className="link" onClick={() => { setS(x); dlg.current?.showModal(); }}>Learn more<span className="sr-only"> about {x.name}</span></button>
                  <a href="#appointment" className="link" onClick={() => chooseService(x.name)}>Book<span className="sr-only"> for {x.name}</span></a>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </div>
      <dialog ref={dlg} aria-labelledby="svc-t" onClick={(e) => e.target === e.currentTarget && dlg.current?.close()} className="max-h-[92dvh] w-[min(62rem,94vw)] overflow-y-auto rounded-md bg-ivory text-ink">
        <div className="grid md:grid-cols-[0.8fr_1fr]">
          <Pic key={s.img} name={s.img} alt={s.alt} sizes="(min-width: 48rem) 28rem, 94vw" className="h-full max-h-[38vh] w-full object-cover md:max-h-none" />
          <div className="p-7 md:p-11">
            <button type="button" onClick={() => dlg.current?.close()} aria-label="Close" className="glass absolute right-3 top-3 grid size-11 place-items-center rounded-full"><X size={20} /></button>
            <h3 id="svc-t" className="pr-8 text-[2.3rem] text-navy">{s.name}</h3>
            <p className="mt-5 text-muted">{s.about}</p>
            <p className="mt-7 font-semibold text-navy">Worth asking the dentist</p>
            <ul className="mt-3 grid gap-2.5">{s.ask.map((q) => <li key={q} className="border-l-2 border-gold pl-4">{q}</li>)}</ul>
            <div className="mt-9 flex flex-wrap gap-3">
              <a href="#appointment" className="btn btn-navy" onClick={() => { dlg.current?.close(); chooseService(s.name); }}>Book for this<ArrowRight size={17} /></a>
              <a href={clinic.phone.href} className="btn btn-line-ink">Call the clinic</a>
            </div>
            <p className="mt-6 text-sm text-muted">General information, not medical advice.{!s.confirmed && " Please confirm with the clinic that this treatment is offered."}</p>
          </div>
        </div>
      </dialog>
    </section>
  );
}
