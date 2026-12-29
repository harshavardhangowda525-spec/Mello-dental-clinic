"use client";
import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Maximize2, X } from "lucide-react";
import { gallery } from "@/config/services";
import { Pic } from "./Pic";
import { Words } from "./Words";
const span = ["lg:col-span-8 lg:row-span-2", "lg:col-span-4 lg:row-span-2", "lg:col-span-6 lg:row-span-2", "lg:col-span-6 lg:row-span-2", "lg:col-span-7 lg:row-span-2", "lg:col-span-5 lg:row-span-2"];
export function Gallery() {
  const dlg = useRef<HTMLDialogElement>(null), [i, set] = useState(0), go = (d: number) => set((k) => (k + d + gallery.length) % gallery.length), g = gallery[i];
  const tag = (x: (typeof gallery)[number]) => x.photo ? "" : "Illustration, photo to follow";
  return (
    <section id="gallery" className="py-24 lg:py-36">
      <div className="wrap">
        <div className="grid items-end gap-6 lg:grid-cols-[1.3fr_1fr] lg:gap-16">
          <h2 className="h-sec text-navy" data-words><Words text="A look around the clinic." em={["around"]} /></h2>
          {gallery.some((x) => !x.photo) && <p data-up className="max-w-md text-muted lg:justify-self-end"><strong className="font-semibold text-navy">These are illustrations, not photographs.</strong> They hold the place of real pictures of the clinic, and its rooms will look different.</p>}
        </div>
        <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:mt-20 lg:auto-rows-[15rem] lg:grid-cols-12 lg:gap-5">
          {gallery.map((x, k) => (
            <li key={x.img} data-mask className={`overflow-hidden max-lg:aspect-[4/3] ${span[k]}`}>
              <button type="button" aria-label={`Open ${x.title}`} onClick={() => { set(k); dlg.current?.showModal(); }} className="group relative block size-full overflow-hidden text-left">
                <Pic name={x.img} alt={x.alt} sizes="(min-width: 64rem) 55vw, (min-width: 40rem) 46vw, 92vw" className="size-full scale-110 object-cover transition-[scale] duration-[1.1s] ease-lux group-hover:scale-[1.17]" />
                <span aria-hidden className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-navy/75 to-transparent" />
                <span className="absolute inset-x-5 bottom-4 flex items-end justify-between text-white"><span><span className="block font-serif text-2xl">{x.title}</span><span className="text-sm text-white/85">{tag(x)}</span></span><Maximize2 aria-hidden size={19} strokeWidth={1.6} className="mb-1.5 transition-transform duration-500 group-hover:scale-125" /></span>
              </button>
            </li>
          ))}
        </ul>
      </div>
      <dialog ref={dlg} aria-label="Gallery" onClick={(e) => e.target === e.currentTarget && dlg.current?.close()} onKeyDown={(e) => { if (e.key === "ArrowRight") go(1); if (e.key === "ArrowLeft") go(-1); }} className="on-navy w-[min(76rem,96vw)] max-w-none bg-navy text-white">
        <Pic key={g.img} name={g.img} alt={g.alt} sizes="96vw" className="fade max-h-[78dvh] w-full object-contain [--d:0s]" />
        <div className="flex items-center justify-between gap-4 px-5 py-4"><p aria-live="polite"><span className="font-serif text-xl">{g.title}</span><span className="block text-sm text-white/75">{tag(g)}</span></p>
          <div className="flex gap-1">{([["Previous image", ArrowLeft, () => go(-1)], ["Next image", ArrowRight, () => go(1)], ["Close gallery", X, () => dlg.current?.close()]] as const).map(([l, I, f]) => <button key={l} type="button" aria-label={l} onClick={f} className="grid size-12 place-items-center rounded-full transition-colors hover:bg-white/12"><I size={21} strokeWidth={1.6} /></button>)}</div></div>
      </dialog>
    </section>
  );
}
