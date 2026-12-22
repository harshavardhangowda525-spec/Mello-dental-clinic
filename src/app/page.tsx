import { Suspense } from "react";
import { clinic, links, navigation, siteUrl } from "@/config/clinic";
import { treatments } from "@/config/treatments";
import { MotionProvider } from "@/components/motion/MotionProvider";
import { ScrollMotion } from "@/components/motion/ScrollMotion";
import { About, Statement } from "@/components/sections/About";
import { Appointment } from "@/components/sections/Appointment";
import { Contact, Footer, MobileActionBar } from "@/components/sections/Contact";
import { Dentist } from "@/components/sections/Dentist";
import { Experience } from "@/components/sections/Experience";
import { Gallery } from "@/components/sections/Gallery";
import { Header } from "@/components/sections/Header";
import { Hero } from "@/components/sections/Hero";
import { Reviews } from "@/components/sections/Reviews";
import { Treatments } from "@/components/sections/Treatments";

/* Google's guidelines rule out marking up ratings copied from Google itself, and the weekly hours are unverified, so neither is included. */
const structuredData = {
  "@context": "https://schema.org",
  "@type": "Dentist",
  "@id": `${siteUrl}/#clinic`,
  name: clinic.name,
  url: siteUrl,
  telephone: clinic.phone.e164,
  image: `${siteUrl}/opengraph-image.jpg`,
  hasMap: links.map,
  address: {
    "@type": "PostalAddress",
    streetAddress: clinic.address.street,
    addressLocality: clinic.address.locality,
    addressRegion: clinic.address.region,
    postalCode: clinic.address.postalCode,
    addressCountry: clinic.address.country,
  },
};

export default function Page() {
  const items = navigation.filter((i) => i.href !== "#treatments" || treatments.length > 0);
  return (
    <MotionProvider>
      <a href="#main" className="fixed left-4 top-4 z-[60] -translate-y-24 rounded-full bg-ivory px-5 py-3 font-semibold focus:translate-y-0">Skip to content</a>
      <Header items={items} />
      <div id="page">
        <main id="main" tabIndex={-1} className="outline-none">
          <Hero />
          <About />
          <Statement />
          {/* Suspense lets React bring each interactive section to life separately. */}
          {treatments.length > 0 && <Suspense><Treatments /></Suspense>}
          <Experience />
          <Dentist />
          <Suspense><Gallery /></Suspense>
          <Suspense><Reviews /></Suspense>
          <Suspense><Appointment /></Suspense>
          <Contact />
        </main>
        <Footer items={items} />
        <MobileActionBar />
      </div>
      <ScrollMotion />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
    </MotionProvider>
  );
}
