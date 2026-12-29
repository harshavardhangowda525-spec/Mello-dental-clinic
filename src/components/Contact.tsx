import { Navigation, Phone } from "lucide-react";
import { clinic } from "@/config/clinic";
import { Words } from "./Words";
export function Contact() {
  const { weeklyHours: w, knownHours: k } = clinic;
  return (
    <section id="contact" className="py-24 lg:py-36">
      <div className="wrap grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <div>
          <h2 className="h-sec text-navy" data-words><Words text="Find us at the Parvathinagar bus stop." em={["Parvathinagar"]} /></h2>
          <address data-up className="mt-9 text-[1.12rem] not-italic leading-relaxed">{clinic.addressLines.map((l) => <span key={l} className="block">{l}</span>)}</address>
          <div data-up className="mt-8 flex flex-wrap gap-3"><a href={clinic.directions} target="_blank" rel="noopener" className="btn btn-navy"><Navigation size={17} />Get Directions</a><a href={clinic.phone.href} className="btn btn-line-ink"><Phone size={17} />{clinic.phone.display}</a></div>
          <p className="mt-6"><a href="#appointment" className="link font-semibold text-blue-deep">Request an appointment</a></p>
          <div data-up className="mt-12 border-t border-navy/14 pt-8">
            <h3 className="text-[1.75rem] text-navy">Opening hours</h3>
            {w ? <dl className="mt-4 grid gap-2">{w.map((r) => <div key={r.days} className="flex justify-between gap-6"><dt>{r.days}</dt><dd className="font-semibold">{r.hours}</dd></div>)}</dl> : <>
              <div className="mt-6 grid grid-cols-[1fr_auto_1fr] items-center gap-4 text-sm font-medium text-navy" role="img" aria-label={`The clinic closes for the afternoon at ${k.closes} and reopens at ${k.reopens}`}>
                <span className="h-2.5 rounded-full bg-gradient-to-r from-blue/10 to-blue" /><span className="text-center text-muted">Afternoon<br />break</span><span className="h-2.5 rounded-full bg-gradient-to-r from-blue to-blue/10" />
                <span className="text-right">Closes {k.closes}</span><span /><span>Reopens {k.reopens}</span>
              </div>
              <p className="mt-5 max-w-md text-muted">Timings can differ from day to day, so please call before you set out.</p></>}
          </div>
        </div>
        <div data-mask className="relative min-h-[26rem] overflow-hidden bg-ice lg:min-h-full"><iframe title="Map showing Meenakshi Dental Care in Laggere, Bengaluru" src={clinic.mapEmbed} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="absolute inset-0 size-full border-0 [filter:saturate(.7)_contrast(1.02)]" /></div>
      </div>
    </section>
  );
}
