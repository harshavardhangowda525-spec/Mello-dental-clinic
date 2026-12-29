"use client";
import { useEffect, useRef, useState } from "react";
import { useScroll, useSpring } from "framer-motion";
import * as m from "framer-motion/m";
import { Menu, Phone, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { clinic, nav } from "@/config/clinic";
import { Magnetic } from "./Magnetic";

export const Logo = () => <span className="block leading-none"><span className="block font-serif text-[1.45rem] tracking-[0.045em]">MEENAKSHI</span><span className="mt-1 flex items-center gap-2 text-[0.62rem] font-semibold tracking-[0.265em]"><i aria-hidden className="h-px w-3.5 bg-gold" />DENTAL CARE</span></span>;

export function Header() {
  const { scrollYProgress } = useScroll(), scaleX = useSpring(scrollYProgress, { stiffness: 160, damping: 30 });
  const [solid, setSolid] = useState(false), [active, setActive] = useState(""), menu = useRef<HTMLDialogElement>(null), path = usePathname();
  useEffect(() => { const f = () => setSolid(scrollY > 60); f(); addEventListener("scroll", f, { passive: true }); return () => removeEventListener("scroll", f); }, []);
  useEffect(() => {
    if (path !== "/") { setActive(""); return; }
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)), { rootMargin: "-45% 0px -50% 0px" });
    ["appointment", ...nav.map((n) => n.id)].forEach((id) => { const el = document.getElementById(id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, [path]);
  const close = () => menu.current?.close();
  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-[padding] duration-700 ease-lux ${solid ? "pt-0 lg:pt-3" : "on-navy pt-2 lg:pt-6"}`}>
      <m.div aria-hidden className="absolute inset-x-0 top-0 z-10 h-[3px] origin-left bg-gold" style={{ scaleX }} />
      <div className={`mx-auto flex items-center justify-between transition-all duration-700 ease-lux ${solid ? "glass-nav w-full px-5 py-2.5 text-navy lg:w-[min(100%-6rem,72rem)] lg:rounded-md lg:pl-7 lg:pr-3" : "wrap border border-transparent py-3 text-white"}`}>
        <a href="/#home"><Logo /></a>
        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex">
            {nav.map((n) => (
              <li key={n.id} className="relative"><a href={`/#${n.id}`} aria-current={active === n.id ? "location" : undefined} className="block px-4 py-2.5 text-[0.93rem] font-medium opacity-80 transition-opacity hover:opacity-100 aria-[current]:opacity-100">{n.label}</a>
                {active === n.id && <m.i layoutId="nav" aria-hidden className="absolute inset-x-4 bottom-1 h-[2px] bg-gold" />}</li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-1">
          <Magnetic className="hidden sm:inline-block"><a href="/#appointment" className={`btn !min-h-11 ${solid ? "btn-navy" : "btn-gold"}`}>Book appointment</a></Magnetic>
          <button type="button" className="-mr-2 grid size-12 place-items-center lg:hidden" aria-label="Open menu" onClick={() => menu.current?.showModal()}><Menu strokeWidth={1.6} /></button>
        </div>
      </div>
      <dialog ref={menu} aria-label="Menu" onClick={(e) => e.target === e.currentTarget && close()} className="on-navy !animate-none ml-auto mr-0 h-dvh max-h-none w-[min(24rem,88vw)] max-w-none translate-x-0 bg-navy text-white transition-transform duration-500 ease-lux starting:open:translate-x-full">
        <div className="flex h-full flex-col px-7 pb-8 pt-4">
          <div className="flex items-center justify-between"><Logo /><button type="button" autoFocus onClick={close} aria-label="Close menu" className="-mr-3 grid size-12 place-items-center"><X strokeWidth={1.6} /></button></div>
          <ul className="mt-10 grid">{nav.map((n, i) => <li key={n.id} className="fade border-b border-white/12" style={{ "--d": `${0.1 + i * 0.05}s` } as React.CSSProperties}><a onClick={close} href={`/#${n.id}`} className="block py-3.5 font-serif text-[1.85rem] leading-tight">{n.label}</a></li>)}</ul>
          <div className="mt-auto grid gap-3 pt-8"><a onClick={close} href="/#appointment" className="btn btn-gold">Book appointment</a><a href={clinic.phone.href} className="btn btn-line"><Phone size={17} />{clinic.phone.display}</a></div>
        </div>
      </dialog>
    </header>
  );
}
