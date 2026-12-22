"use client";
import { AnimatePresence, m } from "framer-motion";
import { Menu, Phone, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { clinic, links, navigation } from "@/config/clinic";
import { Wordmark } from "@/components/ui/Curve";

export function Header({ items }: { items: typeof navigation }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState("#home");
  const toggle = useRef<HTMLButtonElement>(null);
  const menu = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(scrollY > 60);
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    const seen = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setCurrent(`#${e.target.id}`)),
      { rootMargin: "-45% 0px -54% 0px" },
    );
    items.forEach((i) => { const el = document.querySelector(i.href); if (el) seen.observe(el); });
    return () => { removeEventListener("scroll", onScroll); seen.disconnect(); };
  }, [items]);

  useEffect(() => {
    if (!open) return;
    const main = document.querySelector<HTMLElement>("#page");
    document.documentElement.style.overflow = "hidden";
    if (main) main.inert = true;
    menu.current?.querySelector("a")?.focus({ preventScroll: true });
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") { setOpen(false); toggle.current?.focus(); } };
    const desktop = matchMedia("(min-width: 1024px)");
    const onDesktop = () => desktop.matches && setOpen(false);
    addEventListener("keydown", onKey);
    desktop.addEventListener("change", onDesktop);
    return () => {
      document.documentElement.style.overflow = "";
      if (main) main.inert = false;
      removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", onDesktop);
    };
  }, [open]);

  const solid = scrolled && !open;

  return (
    <>
      <header className="drop fixed inset-x-3 top-3 z-50 sm:inset-x-5 lg:top-5">
        <div
          className={`mx-auto flex items-center justify-between rounded-full border pl-6 pr-2 backdrop-blur-xl transition-[max-width,background-color,color,border-color,height,box-shadow] duration-700 ease-soft ${
            solid
              ? "h-15 max-w-[68rem] border-white/70 bg-ivory/85 text-forest shadow-[0_12px_40px_-18px_rgb(38_56_48/0.45)]"
              : "h-17 max-w-[88rem] border-white/20 bg-forest/25 text-ivory"
          }`}
        >
          <a href="#home" aria-label={`${clinic.name}, home`} onClick={() => setOpen(false)}><Wordmark /></a>
          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex gap-7 text-[0.9rem] font-medium xl:gap-9">
              {items.map((i) => (
                <li key={i.href}>
                  <a href={i.href} aria-current={current === i.href ? "true" : undefined} className="group relative block py-3">
                    {i.label}
                    <svg aria-hidden viewBox="0 0 60 8" preserveAspectRatio="none" fill="none" className={`absolute inset-x-0 bottom-1.5 h-1.5 w-full transition-[clip-path] duration-500 ease-soft group-hover:[clip-path:inset(-2px)] ${current === i.href ? "[clip-path:inset(-2px)]" : "[clip-path:inset(-2px_100%_-2px_-2px)]"}`}>
                      <path d="M1 1 Q30 12 59 1" stroke="currentColor" vectorEffect="non-scaling-stroke" />
                    </svg>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="flex items-center gap-1.5">
            <a href="#appointment" onClick={() => setOpen(false)} className={`btn min-h-11 px-5 text-sm max-sm:hidden ${solid ? "btn-dark" : "btn-light"}`}>
              Book Appointment
            </a>
            <button
              ref={toggle} type="button" aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen(!open)} className="grid size-12 place-items-center rounded-full lg:hidden"
            >
              {open ? <X strokeWidth={1.5} /> : <Menu strokeWidth={1.5} />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <m.div
            ref={menu} id="mobile-menu" key="menu"
            initial={{ clipPath: "circle(0% at calc(100% - 2.8rem) 2.8rem)" }}
            animate={{ clipPath: "circle(150% at calc(100% - 2.8rem) 2.8rem)" }}
            exit={{ clipPath: "circle(0% at calc(100% - 2.8rem) 2.8rem)" }}
            transition={{ duration: 0.75, ease: [0.65, 0, 0.35, 1] }}
            className="fixed inset-0 z-40 flex flex-col justify-between gap-8 overflow-y-auto bg-forest px-7 pb-10 pt-28 text-ivory lg:hidden"
          >
            <nav aria-label="Mobile">
              <ul>
                {items.map((i, n) => (
                  <li key={i.href} className="overflow-hidden border-b border-ivory/15">
                    <m.a
                      href={i.href} onClick={() => setOpen(false)}
                      initial={{ y: "105%" }} animate={{ y: 0 }} transition={{ delay: 0.22 + n * 0.06, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                      className="block py-3 font-serif text-[2.5rem] leading-tight tracking-tight"
                    >
                      {i.label}
                    </m.a>
                  </li>
                ))}
              </ul>
            </nav>
            <m.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.65 }} className="grid gap-5">
              <a href="#appointment" onClick={() => setOpen(false)} className="btn btn-light">Book Your Appointment</a>
              <a href={links.call} className="flex items-center justify-center gap-3 py-2"><Phone size={18} strokeWidth={1.5} />{clinic.phone.display}</a>
            </m.div>
          </m.div>
        )}
      </AnimatePresence>
    </>
  );
}
