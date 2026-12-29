"use client";
import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import * as m from "framer-motion/m";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { clinic, reviews } from "@/config/clinic";
import { Stars } from "./Pic";
export function Reviews() {
  const [[i, dir], set] = useState([0, 1]), go = (d: number) => set(([k]) => [(k + d + reviews.length) % reviews.length, d]), r = reviews[i];
  return (
    <section id="reviews" className="on-navy grain relative overflow-hidden bg-navy py-24 text-white lg:py-36">
      <div aria-hidden data-drift="18" className="absolute -left-40 top-0 size-[52rem] bg-[radial-gradient(closest-side,rgb(36_118_199/.3),transparent)]" />
      <div className="wrap relative z-10 grid gap-12 lg:grid-cols-[1fr_19rem] lg:gap-20">
        <div role="region" aria-roledescription="carousel" aria-label="Patient reviews">
          <h2 className="text-lg font-sans font-semibold !tracking-normal text-gold">In our patients’ words</h2>
          <m.div drag="x" dragConstraints={{ left: 0, right: 0 }} dragElastic={0.15} dragSnapToOrigin onDragEnd={(_, p) => { if (Math.abs(p.offset.x) > 60) go(p.offset.x < 0 ? 1 : -1); }} className="mt-8 grid min-h-[19rem] cursor-grab touch-pan-y items-start active:cursor-grabbing sm:min-h-[17rem] lg:min-h-[23rem]" aria-live="polite">
            <AnimatePresence mode="popLayout" custom={dir} initial={false}>
              <m.figure key={i} custom={dir} variants={{ in: (d: number) => ({ opacity: 0, x: d * 90, filter: "blur(6px)" }), on: { opacity: 1, x: 0, filter: "blur(0px)" }, out: (d: number) => ({ opacity: 0, x: d * -90, filter: "blur(6px)" }) }} initial="in" animate="on" exit="out" className="select-none">
                <blockquote className="relative font-serif text-[clamp(2rem,1.1rem+3.4vw,4.3rem)] leading-[1.08] tracking-[-0.02em]"><span aria-hidden className="absolute -left-[0.44em] text-gold max-sm:static">“</span>{r.text}<span aria-hidden className="text-gold">”</span></blockquote>
                <figcaption className="mt-8 text-white/70">{r.theme}. From a Google review.</figcaption>
              </m.figure>
            </AnimatePresence>
          </m.div>
          <div className="mt-8 flex items-center gap-3">
            <button type="button" onClick={() => go(-1)} aria-label="Previous review" className="btn btn-line !size-13 !p-0"><ArrowLeft size={20} /></button>
            <button type="button" onClick={() => go(1)} aria-label="Next review" className="btn btn-line !size-13 !p-0"><ArrowRight size={20} /></button>
            <span className="ml-3 tabular-nums text-white/70">{i + 1} of {reviews.length}</span>
          </div>
        </div>
        <aside className="glass-navy self-end rounded-md p-7" data-up>
          <p className="font-serif text-[5rem] leading-none">{clinic.rating.score}</p>
          <Stars score={clinic.rating.score} className="mt-3 text-xl" />
          <p className="mt-4 text-white/80">Average of {clinic.rating.count} Google reviews. Not every one gives five stars, and we would rather you read them all.</p>
          <a href={clinic.mapsPage} target="_blank" rel="noopener" className="link mt-6 inline-flex items-center gap-1.5 font-semibold text-gold">All reviews on Google<ArrowUpRight size={17} /></a>
        </aside>
      </div>
    </section>
  );
}
