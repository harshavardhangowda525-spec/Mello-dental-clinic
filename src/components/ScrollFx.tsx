"use client";
import { useEffect } from "react";
/**
 * Every scroll effect, driven by data attributes. Start states are set here in script,
 * so without JavaScript or with reduced motion the page is simply fully visible.
 */
export function ScrollFx() {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let undo = () => {}, dead = false;
    const run = async () => {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([import("gsap"), import("gsap/ScrollTrigger")]);
      if (dead) return;
      gsap.registerPlugin(ScrollTrigger);
      const q = (s: string) => [...document.querySelectorAll<HTMLElement>(s)], below = (el: Element) => el.getBoundingClientRect().top > innerHeight * 0.92;
      const jobs: (() => void)[] = [];
      const ctx = gsap.context(() => {});
      const add = (f: () => void) => jobs.push(() => ctx.add(f));
      q("[data-words]").forEach((el) => add(() => { if (below(el)) gsap.from(el.querySelectorAll("[data-word]"), { yPercent: 112, rotate: 2, duration: 1.15, ease: "power4.out", stagger: 0.06, scrollTrigger: { trigger: el, start: "top 86%" } }); }));
      q("[data-up]").forEach((el) => add(() => { if (below(el)) gsap.from(el, { y: 36, opacity: 0, duration: 1.1, ease: "power3.out", clearProps: "all", scrollTrigger: { trigger: el, start: "top 88%" } }); }));
      q("[data-card]").forEach((el, i) => add(() => { if (below(el)) gsap.from(el.firstElementChild, { y: 70, opacity: 0, duration: 1.1, delay: (i % 4) * 0.09, ease: "power3.out", clearProps: "all", scrollTrigger: { trigger: el, start: "top 90%" } }); }));
      q("[data-mask]").forEach((el) => add(() => {
        if (below(el)) gsap.fromTo(el, { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.4, ease: "power4.inOut", clearProps: "clipPath", scrollTrigger: { trigger: el, start: "top 84%" } });
        const img = el.querySelector("img"); if (img) gsap.fromTo(img, { yPercent: -4.2 }, { yPercent: 4.2, ease: "none", scrollTrigger: { trigger: el, scrub: true } });
      }));
      q("[data-drift]").forEach((el) => add(() => { gsap.to(el, { yPercent: +el.dataset.drift!, ease: "none", scrollTrigger: { trigger: el.closest("section"), start: el.closest("#home") ? 0 : "top bottom", end: "bottom top", scrub: true } }); }));
      q("[data-count]").forEach((el) => add(() => { if (!below(el)) return; const o = { v: 0 }, to = +el.dataset.count!, dp = +el.dataset.dp!; gsap.to(o, { v: to, duration: 1.8, ease: "power2.out", scrollTrigger: { trigger: el, start: "top 94%" }, onUpdate: () => { el.textContent = o.v.toFixed(dp); } }); }));
      document.querySelectorAll("[data-draw]").forEach((el, i) => add(() => { gsap.fromTo(el, { strokeDasharray: 1, strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 2.4, delay: i * 0.14, ease: "power2.inOut", scrollTrigger: { trigger: "footer", start: "top 78%" } }); }));
      // Spread the set-up over several frames so it never blocks a tap.
      const step = () => { if (dead) return; const t = performance.now(); while (jobs.length && performance.now() - t < 7) jobs.shift()!(); if (jobs.length) setTimeout(step, 16); };
      step();
      undo = () => ctx.revert();
    };
    const t = setTimeout(run, 250);
    return () => { dead = true; clearTimeout(t); undo(); };
  }, []);
  return null;
}
