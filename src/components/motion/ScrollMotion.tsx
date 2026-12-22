"use client";
import { useEffect } from "react";

/**
 * All scroll-driven motion, declared in markup through data attributes:
 *   data-words      headline words rise in sequence
 *   data-reveal     fade and lift ("up") or a clipping-mask opening ("clip")
 *   data-parallax   vertical drift, as a percentage of the element's height
 *   data-draw       SVG path (pathLength=1) drawn as it scrolls through
 *   data-scrub      words brighten with scroll position
 *   data-story      the pillar storytelling section
 * GSAP loads once the page is idle and sets up one element per task, so it never blocks input. Without it, or with reduced motion, everything is simply visible.
 */
export function ScrollMotion() {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let cancelled = false;
    let revert = () => {};

    (async () => {
      await new Promise<void>((done) => ("requestIdleCallback" in window ? requestIdleCallback(() => done(), { timeout: 1500 }) : setTimeout(done, 300)));
      if (cancelled) return;
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([import("gsap"), import("gsap/ScrollTrigger")]);
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger);
      const mm = gsap.matchMedia();
      const ctx = gsap.context(() => {});
      revert = () => { ctx.revert(); mm.revert(); };
      const setUp = async (selector: string, animate: (el: HTMLElement) => void) => {
        for (const el of document.querySelectorAll<HTMLElement>(selector)) {
          await new Promise((next) => setTimeout(next));
          if (cancelled) return;
          ctx.add(() => animate(el));
        }
      };
      // Never hide something the visitor is already looking at.
      const below = (el: Element) => el.getBoundingClientRect().top > innerHeight * 0.92;

      await setUp("[data-words]", (el) => {
        if (!below(el)) return;
        gsap.from(el.querySelectorAll(".word > span"), {
          yPercent: 115, duration: 1.1, ease: "expo.out", stagger: 0.06,
          scrollTrigger: { trigger: el, start: "top 86%", once: true },
        });
      });
      await setUp("[data-reveal]", (el) => {
        if (!below(el)) return;
        const delay = Number(el.dataset.delay ?? 0);
        if (el.dataset.reveal === "clip") {
          gsap.fromTo(el, { clipPath: "inset(100% 0% 0% 0%)" }, {
            clipPath: "inset(0% 0% 0% 0%)", duration: 1.4, ease: "expo.out", delay, clearProps: "clipPath",
            scrollTrigger: { trigger: el.parentElement, start: "top 82%", once: true },
          });
        } else {
          gsap.from(el, {
            autoAlpha: 0, y: 34, duration: 1, ease: "power3.out", delay, clearProps: "all",
            scrollTrigger: { trigger: el, start: "top 90%", once: true },
          });
        }
      });
      await setUp("[data-parallax]", (el) => {
        const amount = Number(el.dataset.parallax);
        const hero = el.dataset.parallaxFrom === "top";
        gsap.fromTo(el, { yPercent: hero ? 0 : -amount }, {
          yPercent: amount, ease: "none",
          scrollTrigger: hero
            ? { trigger: el.closest("section"), start: 0, end: "bottom top", scrub: true }
            : { trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: true },
        });
      });
      await setUp("[data-draw]", (el) => {
        gsap.fromTo(el, { strokeDasharray: 1, strokeDashoffset: 1 }, {
          strokeDashoffset: 0, ease: "none",
          scrollTrigger: { trigger: el.closest("svg"), start: "top 95%", end: "top 40%", scrub: 0.6 },
        });
      });
      await setUp("[data-scrub]", (el) => {
        gsap.fromTo(el.querySelectorAll(".word"), { opacity: 0.18 }, {
          opacity: 1, ease: "none", stagger: 0.12,
          scrollTrigger: { trigger: el, start: "top 80%", end: "bottom 52%", scrub: 0.4 },
        });
      });
      if (cancelled) return;

      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        const story = document.querySelector<HTMLElement>("[data-story]");
        if (!story) return;
        const frames = [...story.querySelectorAll<HTMLElement>("[data-story-frame]")];
        const steps = [...story.querySelectorAll<HTMLElement>("[data-story-step]")];
        steps.forEach((step, i) => {
          const inner = step.firstElementChild;
          if (i > 0) {
            // Each new picture opens upward over the last, which eases back beneath it.
            const wipe = { trigger: step, start: "top 85%", end: "top 25%", scrub: 0.5 };
            gsap.fromTo(frames[i], { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", ease: "none", scrollTrigger: wipe });
            gsap.fromTo(frames[i].firstElementChild, { yPercent: 14, scale: 1.12 }, { yPercent: 0, scale: 1, ease: "none", scrollTrigger: wipe });
            gsap.from(inner, { opacity: 0.08, y: 70, ease: "none", scrollTrigger: { trigger: step, start: "top 75%", end: "top 15%", scrub: true } });
          }
          if (i < steps.length - 1) {
            gsap.to(step.querySelector("[data-story-out]"), { opacity: 0.08, y: -70, ease: "none", scrollTrigger: { trigger: step, start: "bottom 80%", end: "bottom 30%", scrub: true } });
          }
        });
        gsap.fromTo(story.querySelector("[data-story-progress]"), { strokeDasharray: 1, strokeDashoffset: 1 }, {
          strokeDashoffset: 0, ease: "none", scrollTrigger: { trigger: story, start: "top top", end: "bottom bottom", scrub: 0.4 },
        });
      });

      document.fonts?.ready.then(() => !cancelled && ScrollTrigger.refresh());
    })();

    return () => { cancelled = true; revert(); };
  }, []);
  return null;
}
