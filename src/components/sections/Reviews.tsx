"use client";
import { AnimatePresence, m } from "framer-motion";
import { ArrowLeft, ArrowRight, Star } from "lucide-react";
import { useRef, useState } from "react";
import { clinic, links, reviews } from "@/config/clinic";
import { Words } from "@/components/ui/Words";

export function Reviews() {
  const [[index, direction], setState] = useState([0, 1]);
  const touch = useRef(0);
  const step = (by: number) => setState(([i]) => [(i + by + reviews.length) % reviews.length, by]);
  const review = reviews[index];

  return (
    <section id="reviews" className="grain overflow-x-clip bg-champagne py-24 lg:py-36">
      <div className="wrap grid gap-14 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-4">
          <h2 data-words className="title max-w-[10ch]"><Words text="In our patients’ words." /></h2>
          <div data-reveal="up" className="mt-10 flex items-end gap-5 lg:mt-20">
            <p className="font-serif lining-nums text-[7rem] font-medium leading-[0.75] tracking-[-0.05em] lg:text-[9rem]">{clinic.google.rating}</p>
            <div className="pb-1">
              <span aria-hidden className="flex gap-1">{Array.from({ length: 5 }, (_, i) => <Star key={i} size={16} className="fill-forest" />)}</span>
              <p className="mt-2 text-sm leading-snug">Google rating<br />{clinic.google.reviewCount} patient reviews</p>
            </div>
          </div>
          <a href={links.map} target="_blank" rel="noopener" className="link mt-9 inline-block font-medium">Find us on Google<span className="sr-only"> (opens in a new tab)</span></a>
        </div>

        <div
          role="group" aria-roledescription="carousel" aria-label="Patient reviews" className="lg:col-span-7 lg:col-start-6"
          onTouchStart={(e) => { touch.current = e.touches[0].clientX; }}
          onTouchEnd={(e) => { const d = e.changedTouches[0].clientX - touch.current; if (Math.abs(d) > 50) step(d < 0 ? 1 : -1); }}
        >
          <span aria-hidden className="block h-16 font-serif text-[9rem] leading-none text-forest/25 lg:h-24 lg:text-[13rem]">“</span>
          {/* Every quote occupies the same grid cell, so the height never jumps. */}
          <div aria-live="polite" className="grid">
            {reviews.map((r) => (
              <div key={r.name} aria-hidden className="invisible [grid-area:1/1]"><Quote {...r} /></div>
            ))}
            <AnimatePresence mode="wait" initial={false} custom={direction}>
              <m.figure
                key={index} className="[grid-area:1/1]"
                initial={{ opacity: 0, x: direction * 48 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: direction * -32, transition: { duration: 0.25 } }}
              >
                <Quote {...review} />
              </m.figure>
            </AnimatePresence>
          </div>
          <div className="mt-10 flex items-center gap-3">
            <button type="button" aria-label="Previous review" onClick={() => step(-1)} className="grid size-13 place-items-center rounded-full border border-forest/50 transition-colors duration-300 hover:bg-forest hover:text-ivory"><ArrowLeft strokeWidth={1.5} /></button>
            <button type="button" aria-label="Next review" onClick={() => step(1)} className="grid size-13 place-items-center rounded-full border border-forest/50 transition-colors duration-300 hover:bg-forest hover:text-ivory"><ArrowRight strokeWidth={1.5} /></button>
            <p className="ml-3 text-sm tabular-nums">{index + 1} of {reviews.length}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Stops the browser from breaking words such as "spa-like" at the hyphen. */
const keepHyphenated = (text: string) =>
  text.split(/(\S+-\S+)/).map((part, i) => (i % 2 ? <span key={i} className="whitespace-nowrap">{part}</span> : part));

function Quote({ name, quote }: { name: string; quote: string }) {
  return (
    <>
      <blockquote className="font-serif text-[clamp(2rem,4vw,3.9rem)] font-medium leading-[1.08] tracking-[-0.02em]">{keepHyphenated(quote)}</blockquote>
      <figcaption className="mt-7 font-semibold">{name}</figcaption>
    </>
  );
}
