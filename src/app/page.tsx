import { Hero } from "@/components/Hero";
import { Trust } from "@/components/Trust";
import { About } from "@/components/About";
import { Services } from "@/components/Services";
import { Why } from "@/components/Why";
import { Reviews } from "@/components/Reviews";
import { Gallery } from "@/components/Gallery";
import { Booking } from "@/components/Booking";
import { Contact } from "@/components/Contact";
import { ScrollFx } from "@/components/ScrollFx";

export default function Home() {
  return (
    <main id="main">
      <Hero /><Trust /><About /><Services /><Why /><Reviews /><Gallery /><Booking /><Contact />
      <ScrollFx />
    </main>
  );
}
