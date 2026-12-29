import { ArrowRight, HeartHandshake, MapPin } from "lucide-react";
import { clinic } from "@/config/clinic";
import { Magnetic } from "./Magnetic";
import { Stars } from "./Pic";
import { Tooth } from "./Tooth";
import { Words } from "./Words";

export function Hero() {
  const d = (s: number) => ({ "--d": `${s}s` }) as React.CSSProperties;
  return (
    <section id="home" className="on-navy grain relative overflow-hidden bg-navy text-white">
      <div aria-hidden className="absolute inset-0 bg-[linear-gradient(180deg,#0b1528,#101d36_45%,#15274a)]" />
      <div aria-hidden className="breathe absolute right-[-10%] top-[2%] aspect-square w-[70rem] max-w-[130vw] bg-[radial-gradient(closest-side,rgb(36_118_199/.42),rgb(36_118_199/.12)_55%,transparent)]" />
      <div className="wrap relative z-10 grid items-center gap-x-6 pb-28 pt-28 lg:min-h-[min(100svh,62rem)] lg:grid-cols-[1.12fr_0.88fr] lg:pb-24 lg:pt-32">
        <div className="relative z-10">
          <p className="fade text-[0.8rem] font-semibold tracking-[0.16em] text-gold" style={d(0.1)}>YOUR SMILE DESERVES EXPERT CARE</p>
          <h1 className="mt-6 text-[clamp(2.9rem,1.5rem+5.4vw,6.1rem)] leading-[0.98]"><Words hero text="Confidence Begins With a Healthy Smile." em={["Healthy", "Smile."]} /></h1>
          <p className="fade mt-7 max-w-[33rem] text-lg leading-relaxed text-white/78" style={d(0.75)}>Thoughtful dental care, patient-friendly guidance, and affordable treatment solutions at Meenakshi Dental Care, Laggere.</p>
          <div className="fade mt-9 flex flex-wrap gap-3" style={d(0.9)}>
            <Magnetic><a href="#appointment" className="btn btn-gold">Book an Appointment<ArrowRight size={18} /></a></Magnetic>
            <Magnetic><a href="#services" className="btn btn-line">Explore Our Services</a></Magnetic>
          </div>
          <ul className="fade mt-11 flex flex-wrap gap-x-7 gap-y-4 text-[0.95rem] text-white/80" style={d(1.05)}>
            <li className="flex items-center gap-2.5"><Stars score={clinic.rating.score} /><span><b className="text-white">{clinic.rating.score}/5</b> from {clinic.rating.count} Google reviews</span></li>
            <li className="flex items-center gap-2.5"><HeartHandshake size={18} strokeWidth={1.6} className="text-gold" />Patient-friendly dental care</li>
            <li className="flex items-center gap-2.5"><MapPin size={18} strokeWidth={1.6} className="text-gold" />Conveniently located in Laggere</li>
          </ul>
        </div>
        <div className="mx-auto mt-10 w-[min(84vw,24rem)] lg:mt-0 lg:w-[118%] lg:max-w-[43rem] lg:justify-self-center" data-drift="8"><Tooth /></div>
      </div>
    </section>
  );
}
