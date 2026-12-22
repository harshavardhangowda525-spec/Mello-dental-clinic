"use client";
import Image from "next/image";
import { ArrowRight, Plus } from "lucide-react";
import { useState } from "react";
import { hasProvisional, treatments, type Treatment } from "@/config/treatments";
import { Words } from "@/components/ui/Words";

export const TREATMENT_EVENT = "mello:treatment";

export function Treatments() {
  const rows: Treatment[][] = [];
  for (let i = 0; i < treatments.length; i += 4) rows.push(treatments.slice(i, i + 4));

  return (
    <section id="treatments" className="grain py-24 lg:py-36">
      <div className="wrap">
        <div className="mb-12 grid gap-6 lg:mb-16 lg:grid-cols-12 lg:items-end">
          <h2 data-words className="title lg:col-span-7"><Words text="Care for every stage of your smile." /></h2>
          <div data-reveal="up" className="lg:col-span-4 lg:col-start-9">
            <p className="leading-relaxed text-forest/85">Open a treatment to read what it involves. If you are unsure what you need, ask, and the clinic will guide you.</p>
            {hasProvisional && <p className="mt-3 text-sm text-forest/75">Preview: this list is provisional until the clinic confirms its treatments.</p>}
          </div>
        </div>
        <div className="grid gap-3">
          {rows.map((row, i) => <PanelRow key={i} row={row} initial={i % 2 ? Math.min(2, row.length - 1) : 0} />)}
        </div>
      </div>
    </section>
  );
}

function PanelRow({ row, initial }: { row: Treatment[]; initial: number }) {
  const [active, setActive] = useState(initial);
  return (
    <ul className="flex flex-col gap-3 lg:flex-row">
      {row.map((t, i) => {
        const open = i === active;
        return (
          <li
            key={t.id} data-open={open}
            onPointerEnter={(e) => e.pointerType === "mouse" && matchMedia("(min-width: 1024px)").matches && setActive(i)}
            className="panel relative isolate overflow-hidden rounded-[1.75rem] bg-forest text-ivory"
          >
            <Image
              src={t.image.src} alt={t.image.alt} fill sizes="(min-width: 1024px) 46vw, 92vw"
              className={`-z-20 object-cover transition-transform duration-[1200ms] ease-soft ${open ? "scale-100" : "scale-110"}`}
            />
            <div className={`absolute inset-0 -z-10 transition-opacity duration-700 bg-[linear-gradient(to_top,rgb(24_36_31/0.96),rgb(24_36_31/0.78)_50%,rgb(24_36_31/0.05)_82%)] ${open ? "opacity-100" : "opacity-0"}`} />
            <div className={`absolute inset-0 -z-10 bg-[#18241f]/50 transition-opacity duration-700 ${open ? "opacity-0" : "opacity-100"}`} />
            <svg aria-hidden className="pointer-events-none absolute inset-2.5 h-[calc(100%-1.25rem)] w-[calc(100%-1.25rem)] text-champagne">
              <rect className="panel-border" pathLength={1} x="0.5" y="0.5" rx="19" fill="none" stroke="currentColor" strokeOpacity=".75" style={{ width: "calc(100% - 1px)", height: "calc(100% - 1px)" }} />
            </svg>

            <h3>
              <button
                type="button" aria-expanded={open} aria-controls={`treatment-${t.id}`} onClick={() => setActive(i)}
                className={`absolute inset-0 flex items-end p-7 text-left lg:p-6 xl:p-7 outline-offset-[-8px] ${open ? "pointer-events-none" : ""}`}
              >
                <span className={`flex w-full items-end justify-between gap-2 transition-opacity duration-500 ${open ? "opacity-0" : "opacity-100 delay-200"}`}>
                  <span className="min-w-0 text-[1.7rem] leading-[1.02] lg:text-[1.45rem] xl:text-[1.55rem]">{t.name}</span>
                  <Plus aria-hidden strokeWidth={1.25} size={22} className="shrink-0" />
                </span>
              </button>
            </h3>

            <div
              id={`treatment-${t.id}`} inert={!open}
              className={`absolute bottom-0 left-0 w-[min(100%,30rem)] p-7 transition-[opacity,transform] duration-600 ease-soft lg:w-[30rem] lg:p-9 ${open ? "opacity-100 delay-250" : "translate-y-5 opacity-0"}`}
            >
              <p aria-hidden className="font-serif text-[2.2rem] font-medium leading-none tracking-[-0.02em] lg:text-[2.75rem]">{t.name}</p>
              <p className="mt-4 leading-relaxed">{t.summary}</p>
              <p className="mt-2 text-[0.94rem] leading-relaxed text-ivory/85">{t.detail}</p>
              <a
                href="#appointment" onClick={() => dispatchEvent(new CustomEvent(TREATMENT_EVENT, { detail: t.name }))}
                className="group mt-5 inline-flex min-h-11 items-center gap-3 font-semibold"
              >
                <span className="link">Enquire<span className="sr-only"> about {t.name}</span></span>
                <ArrowRight aria-hidden size={18} strokeWidth={1.5} className="transition-transform duration-500 ease-soft group-hover:translate-x-1.5" />
              </a>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
