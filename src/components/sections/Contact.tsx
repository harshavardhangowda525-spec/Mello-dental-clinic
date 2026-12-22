import { CalendarDays, MapPin, MessageCircle, Phone } from "lucide-react";
import { clinic, links, navigation } from "@/config/clinic";
import { clinicPhotosSupplied } from "@/config/images";
import { CurveEdge, Wordmark } from "@/components/ui/Curve";
import { Words } from "@/components/ui/Words";

const external = { target: "_blank", rel: "noopener" };

export function Contact() {
  return (
    <section id="contact" className="grain pt-24 lg:pt-36">
      <div className="wrap grid gap-12 pb-20 lg:grid-cols-12 lg:gap-8 lg:pb-28">
        <div className="lg:col-span-5">
          <h2 data-words className="title"><Words text="Find us in BTM Layout." /></h2>
          <p data-reveal="up" className="mt-7 max-w-[44ch] leading-relaxed text-forest/85">
            {clinic.name} is a dental clinic in BTM Layout 2nd Stage, Bengaluru, on 6th Main in Mico Layout.
          </p>
          <address data-reveal="up" className="mt-8 font-serif text-[1.65rem] lining-nums font-medium not-italic leading-snug">
            {clinic.address.lines.map((l) => <span key={l} className="block">{l}</span>)}
          </address>
          <dl data-reveal="up" className="mt-8 grid gap-5 border-t border-forest/20 pt-7 text-[0.95rem] sm:grid-cols-2">
            <div><dt className="font-semibold">Plus Code</dt><dd className="mt-1 text-forest/85">{clinic.address.plusCode}</dd></div>
            <div>
              <dt className="font-semibold">Hours</dt>
              <dd className="mt-1 text-forest/85">
                {clinic.openingHours
                  ? clinic.openingHours.map((h) => <span key={h.days} className="block">{h.days}: {h.opens} to {h.closes}</span>)
                  : <>{clinic.reportedClosing && <>Reported closing time {clinic.reportedClosing}. </>}Please call to check today’s hours.</>}
              </dd>
            </div>
          </dl>
          <div data-reveal="up" className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-5">
            <a href="#appointment" className="btn btn-dark">Book Your Appointment</a>
            <a href={links.call} className="link font-semibold">{clinic.phone.display}</a>
            <a href={links.whatsapp} {...external} className="link font-semibold">WhatsApp</a>
          </div>
        </div>
        <div className="relative lg:col-span-7 lg:-mr-14">
          <div data-reveal="up" className="relative h-[26rem] overflow-hidden rounded-[2rem] bg-sage/40 lg:h-full lg:min-h-[38rem] lg:rounded-r-none lg:rounded-l-[2.5rem]">
            <div className="absolute inset-0 grid place-items-center p-8 text-center"><p>{clinic.address.street}, Bengaluru</p></div>
            <iframe title={`Map showing ${clinic.name}`} src={links.mapEmbed} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen className="absolute inset-0 size-full border-0 [filter:sepia(.25)_saturate(.7)]" />
            <a href={links.directions} {...external} className="btn btn-dark absolute bottom-6 left-6">Get directions<span className="sr-only">(opens in a new tab)</span></a>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Footer({ items }: { items: typeof navigation }) {
  return (
    <footer className="relative bg-forest text-ivory">
      <CurveEdge flip className="-top-px text-ivory" />
      <div className="wrap pb-32 pt-[calc(5vw+5rem)] lg:pb-12">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5"><Wordmark /><p className="mt-7 max-w-[18ch] font-serif text-4xl leading-[1.05] lg:text-5xl">{clinic.statement}</p></div>
          <nav aria-label="Footer" className="lg:col-span-3"><ul className="grid grid-cols-2 gap-x-6 gap-y-1">{items.map((i) => <li key={i.href}><a href={i.href} className="inline-block py-2"><span className="link [background-size:0_1px] hover:![background-size:100%_1px]">{i.label}</span></a></li>)}</ul></nav>
          <address className="not-italic leading-relaxed lg:col-span-4">
            {clinic.name}<br />{clinic.address.lines.map((l) => <span key={l} className="block">{l}</span>)}
            <a href={links.call} className="link mt-4 inline-block">{clinic.phone.display}</a>
          </address>
        </div>
        <div className="mt-16 flex flex-wrap justify-between gap-x-10 gap-y-3 border-t border-ivory/20 pt-6 text-sm text-ivory/80">
          <p>© {new Date().getFullYear()} {clinic.name}. Website by Infinity Web &amp; Apps.</p>
          {!clinicPhotosSupplied && <p>Photography is illustrative and does not show the clinic, its team or its patients.</p>}
        </div>
      </div>
    </footer>
  );
}

export function MobileActionBar() {
  const actions = [
    { label: "Call", href: links.call, Icon: Phone },
    { label: "WhatsApp", href: links.whatsapp, Icon: MessageCircle, ...external },
    { label: "Directions", href: links.directions, Icon: MapPin, ...external },
  ];
  return (
    <nav aria-label="Quick actions" className="action-bar fixed inset-x-0 bottom-0 z-30 border-t border-forest/10 bg-ivory/95 pb-[env(safe-area-inset-bottom)] text-forest backdrop-blur-lg lg:hidden">
      <ul className="grid grid-cols-[1fr_1fr_1fr_1.35fr] items-stretch gap-1 p-2">
        {actions.map(({ label, Icon, ...a }) => (
          <li key={label}><a {...a} className="flex h-13 flex-col items-center justify-center gap-1 text-xs font-medium"><Icon aria-hidden size={19} strokeWidth={1.6} />{label}</a></li>
        ))}
        <li><a href="#appointment" aria-label="Book Appointment" className="flex h-13 flex-col items-center justify-center gap-1 rounded-2xl bg-forest text-xs font-semibold text-ivory"><CalendarDays aria-hidden size={19} strokeWidth={1.6} />Book</a></li>
      </ul>
    </nav>
  );
}
