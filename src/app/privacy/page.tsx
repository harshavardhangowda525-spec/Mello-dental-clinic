import type { Metadata } from "next";
import { clinic } from "@/config/clinic";
export const metadata: Metadata = { title: "Privacy", description: "How the Meenakshi Dental Care website handles the details you enter.", alternates: { canonical: "/privacy" } };

const parts = [
  ["What this website stores", "Nothing you type here is stored by this website. It has no patient database, no accounts and no advertising or analytics trackers."],
  ["The appointment form", "Your name, phone number, preferred date and time, and reason for visiting stay in your browser. When you press Request appointment, they are placed in a WhatsApp message to the clinic. Nothing reaches the clinic until you press send in WhatsApp. Please keep the reason short, and save medical details for your visit."],
  ["Services run by others", "WhatsApp, HealthPlix and Google Maps are separate services with their own privacy policies. Opening one of those links, or the map on our contact section, shares information such as your IP address with that service."],
  ["Hosting", "The site is hosted on Cloudflare, which processes standard technical data, such as IP addresses, to deliver pages and protect them from abuse."],
];
export default function Privacy() {
  return (
    <main id="main">
      <div className="on-navy grain relative bg-navy pb-20 pt-44 text-white"><div className="wrap relative z-10"><h1 className="h-sec">Privacy</h1><p className="mt-5 max-w-xl text-lg text-white/75">A short, plain account of what happens to the details you enter.</p></div></div>
      <div className="wrap grid gap-12 py-24 md:max-w-4xl">
        {parts.map(([h, p]) => <section key={h}><h2 className="text-3xl text-navy">{h}</h2><p className="mt-4 max-w-[65ch] text-muted">{p}</p></section>)}
        <section><h2 className="text-3xl text-navy">Questions</h2><p className="mt-4 text-muted">Call the clinic on <a className="link font-semibold text-blue-deep" href={clinic.phone.href}>{clinic.phone.display}</a>.</p></section>
      </div>
    </main>
  );
}
