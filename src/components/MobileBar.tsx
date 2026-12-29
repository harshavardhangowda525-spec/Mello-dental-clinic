"use client";
import { useEffect, useState } from "react";
import { CalendarCheck, Phone } from "lucide-react";
import { clinic } from "@/config/clinic";
/** Steps aside while the visitor is typing or already at the appointment form. */
export function MobileBar() {
  const [hide, set] = useState(false);
  useEffect(() => { const el = document.getElementById("appointment"); if (!el) return; const io = new IntersectionObserver(([e]) => set(e.isIntersecting), { rootMargin: "-30% 0px -30% 0px" }); io.observe(el); return () => io.disconnect(); }, []);
  return <div inert={hide} className={`fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-2.5 border-t border-white/12 bg-navy/92 p-2.5 pb-[max(.625rem,env(safe-area-inset-bottom))] backdrop-blur-lg transition-transform duration-500 ease-lux lg:hidden ${hide ? "translate-y-full" : ""}`}><a href="/#appointment" className="btn btn-gold !px-3"><CalendarCheck size={18} />Appointment</a><a href={clinic.phone.href} className="btn btn-line !px-3"><Phone size={18} />Call</a></div>;
}
