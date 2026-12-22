"use client";
import Image from "next/image";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import { useRef, useState } from "react";
import { clinicPhotosSupplied, gallery } from "@/config/images";
import { Words } from "@/components/ui/Words";

const layout = [
  "col-span-2 aspect-[4/3] lg:col-span-7 lg:row-span-2 lg:aspect-auto",
  "aspect-[4/5] lg:col-span-5 lg:aspect-[16/11]",
  "aspect-[4/5] lg:col-span-5 lg:aspect-[16/11]",
  "aspect-[4/5] lg:col-span-3 lg:aspect-[3/4]",
  "aspect-[4/5] lg:col-span-3 lg:aspect-[3/4]",
  "col-span-2 aspect-[4/3] lg:col-span-6 lg:aspect-auto",
];

export function Gallery() {
  const dialog = useRef<HTMLDialogElement>(null);
  const touch = useRef(0);
  const [index, setIndex] = useState<number | null>(null);
  const item = index === null ? null : gallery[index];
  const step = (by: number) => setIndex((i) => ((i ?? 0) + by + gallery.length) % gallery.length);
  const open = (i: number) => {
    setIndex(i);
    document.documentElement.style.overflow = "hidden";
    dialog.current?.showModal();
  };

  return (
    <section id="gallery" className="grain pb-24 lg:pb-40">
      <div className="wrap">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-6 lg:mb-14">
          <h2 data-words className="title max-w-[14ch]"><Words text="A place to exhale." /></h2>
          {!clinicPhotosSupplied && (
            <p data-reveal="up" className="max-w-[38ch] text-sm leading-relaxed text-forest/80">
              These photographs are illustrative. Pictures of the clinic itself will take their place.
            </p>
          )}
        </div>
        <ul className="grid grid-cols-2 gap-3 lg:grid-cols-12 lg:gap-4">
          {gallery.map((g, i) => (
            <li key={g.caption} className={`relative ${layout[i]}`}>
              <div data-reveal="clip" data-delay={(i % 3) * 0.1} className="size-full">
                <button type="button" onClick={() => open(i)} className="group relative block size-full overflow-hidden rounded-2xl outline-offset-[-6px]">
                  <Image src={g.src} alt={g.alt} fill sizes={i === 0 ? "(min-width: 1024px) 56vw, 92vw" : "(min-width: 1024px) 42vw, 60vw"} className="object-cover transition-transform duration-[1400ms] ease-soft group-hover:scale-[1.05]" />
                  <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#18241f]/80 to-transparent p-4 pt-14 text-left text-sm font-medium text-ivory lg:p-6 lg:pt-20 lg:text-base">
                    {g.caption}<span className="sr-only">, view larger</span>
                  </span>
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <dialog
        ref={dialog} aria-label="Gallery"
        onClose={() => { document.documentElement.style.overflow = ""; setIndex(null); }}
        onClick={(e) => e.target === e.currentTarget && dialog.current?.close()}
        onKeyDown={(e) => { if (e.key === "ArrowRight") step(1); if (e.key === "ArrowLeft") step(-1); }}
        onTouchStart={(e) => { touch.current = e.touches[0].clientX; }}
        onTouchEnd={(e) => { const d = e.changedTouches[0].clientX - touch.current; if (Math.abs(d) > 50) step(d < 0 ? 1 : -1); }}
        className="m-auto h-dvh max-h-none w-screen max-w-none bg-transparent p-4 text-ivory lg:p-8"
      >
        {item && (
          <div className="flex h-full flex-col gap-4">
            <button type="button" aria-label="Close gallery" onClick={() => dialog.current?.close()} className="grid size-12 shrink-0 place-items-center self-end rounded-full border border-ivory/40"><X strokeWidth={1.5} /></button>
            <div key={index} className="lift relative min-h-0 flex-1">
              <Image src={item.src} alt={item.alt} fill sizes="100vw" className="object-contain" />
            </div>
            <div className="flex items-center justify-between gap-4">
              <p aria-live="polite">
                <span className="font-serif text-2xl">{item.caption}</span>
                <span className="block text-sm text-ivory/80">{(index ?? 0) + 1} of {gallery.length}{!clinicPhotosSupplied && ", illustrative photograph"}</span>
              </p>
              <div className="flex gap-2">
                <button type="button" aria-label="Previous image" onClick={() => step(-1)} className="grid size-12 place-items-center rounded-full border border-ivory/40"><ArrowLeft strokeWidth={1.5} /></button>
                <button type="button" aria-label="Next image" onClick={() => step(1)} className="grid size-12 place-items-center rounded-full border border-ivory/40"><ArrowRight strokeWidth={1.5} /></button>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
