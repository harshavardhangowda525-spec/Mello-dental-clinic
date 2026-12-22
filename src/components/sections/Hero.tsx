import Image from "next/image";
import { Star } from "lucide-react";
import { clinic } from "@/config/clinic";
import { images } from "@/config/images";
import { Magnetic } from "@/components/motion/Magnetic";
import { CurveEdge } from "@/components/ui/Curve";
import { Words } from "@/components/ui/Words";

export function Hero() {
  return (
    <section id="home" className="relative isolate flex min-h-[max(100svh,40rem)] flex-col justify-end overflow-hidden bg-forest text-ivory">
      <div className="hero-open absolute inset-0 -z-10 overflow-hidden">
        <div className="hero-settle absolute inset-0">
          <div data-parallax="12" data-parallax-from="top" className="absolute inset-0">
            <Image src={images.hero.src} alt={images.hero.alt} fill preload fetchPriority="high" sizes="100vw" quality={75} className="object-cover max-lg:object-[24%_50%]" />
          </div>
        </div>
        <div className="absolute inset-0 bg-[linear-gradient(to_top,rgb(24_36_31/0.92)_0%,rgb(24_36_31/0.66)_36%,rgb(24_36_31/0.06)_74%,rgb(24_36_31/0.2)_100%)]" />
        <svg aria-hidden viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" fill="none" className="drift absolute inset-0 size-full text-champagne">
          <path className="draw" pathLength={1} d="M-60 250 Q720 900 1500 170" stroke="currentColor" strokeOpacity=".55" />
          <path className="draw" style={{ animationDelay: ".8s" }} pathLength={1} d="M-60 310 Q760 1010 1500 270" stroke="currentColor" strokeOpacity=".25" />
        </svg>
      </div>

      <div className="wrap grid gap-8 pb-[calc(5vw+4.5rem)] pt-32 lg:grid-cols-12 lg:items-end lg:pb-[calc(5vw+3.5rem)]">
        <h1 className="text-[clamp(3.1rem,8.6vw,8.75rem)] leading-[0.9] tracking-[-0.035em] lg:col-span-8">
          <span className="block"><Words text="A softer approach." riseFrom={0.35} /></span>
          <span className="block"><Words text="A healthier smile." riseFrom={0.6} /></span>
        </h1>
        <div className="max-w-md lg:col-span-4 lg:pb-3">
          <p className="lift text-[1.05rem] leading-relaxed text-ivory/90" style={{ animationDelay: "0.95s" }}>
            Discover a more comfortable dental experience, combining personalized care, modern dentistry and a calming environment.
          </p>
          <div className="lift mt-7 flex flex-wrap items-center gap-x-7 gap-y-4" style={{ animationDelay: "1.1s" }}>
            <Magnetic><a href="#appointment" className="btn btn-light">Book Your Appointment</a></Magnetic>
            <a href="#about" className="link font-medium">Discover Mello</a>
          </div>
          <a href="#reviews" className="lift mt-8 inline-flex items-center gap-3 text-sm text-ivory/90" style={{ animationDelay: "1.25s" }}>
            <Star aria-hidden size={16} className="fill-champagne text-champagne" />
            {clinic.google.rating} Google Rating · {clinic.google.reviewCount} Patient Reviews
          </a>
        </div>
      </div>
      <CurveEdge className="-bottom-px text-ivory" />
    </section>
  );
}
