import Link from "next/link";
import { clinic, nav } from "@/config/clinic";
import { Logo } from "./Header";
export function Footer() {
  const out = { target: "_blank", rel: "noopener" };
  return (
    <footer className="on-navy grain relative overflow-hidden bg-navy-3 pb-28 pt-20 text-white lg:pb-10 lg:pt-28">
      <svg aria-hidden viewBox="0 0 1200 400" className="absolute inset-x-0 top-0 w-full min-w-[60rem] text-gold/25" fill="none" stroke="currentColor">{[0, 1, 2, 3, 4].map((i) => <path key={i} data-draw pathLength={1} d={`M${-40 + i * 60} -10 C ${180 + i * 50} ${330 - i * 52}, ${1020 - i * 50} ${330 - i * 52}, ${1240 - i * 60} -10`} />)}</svg>
      <div className="wrap relative z-10">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.5fr_0.7fr_1.1fr_1fr]">
          <div><Logo /><p lang="kn" className="mt-6 font-kn text-lg text-gold">{clinic.nameKn}</p><p className="mt-4 max-w-xs text-white/70">A neighbourhood dental clinic in Laggere, Bengaluru, with patient-friendly care from Dr. Raghavendra.</p></div>
          <nav aria-label="Footer"><ul className="grid grid-cols-2 gap-x-6 gap-y-1 lg:grid-cols-1">{nav.map((n) => <li key={n.id}><a href={`/#${n.id}`} className="inline-block py-1 text-white/80 transition-colors hover:text-gold">{n.label}</a></li>)}</ul></nav>
          <address className="not-italic text-white/80">{clinic.addressLines.map((l) => <span key={l} className="block">{l}</span>)}<a href={clinic.phone.href} className="mt-5 inline-block font-serif text-2xl text-white hover:text-gold">{clinic.phone.display}</a></address>
          <ul className="grid content-start gap-1">{([["Request an appointment", "/#appointment", {}], ["Book on HealthPlix", clinic.healthplix, out], ["WhatsApp", clinic.whatsapp, out], ["Google Maps", clinic.mapsPage, out]] as const).map(([t, h, p]) => <li key={t}><a href={h} {...p} className="inline-block py-1 text-white/80 transition-colors hover:text-gold">{t}</a></li>)}</ul>
        </div>
        <div className="mt-16 flex flex-wrap justify-between gap-x-8 gap-y-2 border-t border-white/12 pt-6 text-sm text-white/65"><p>© {new Date().getFullYear()} {clinic.name}</p><p>Website by Infinity Web &amp; Apps</p><Link href="/privacy" className="hover:text-gold">Privacy policy</Link></div>
      </div>
    </footer>
  );
}
