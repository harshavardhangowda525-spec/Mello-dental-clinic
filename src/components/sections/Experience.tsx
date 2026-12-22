import Image from "next/image";
import { pillars } from "@/config/clinic";
import { images } from "@/config/images";
import { CurveEdge } from "@/components/ui/Curve";
import { Words } from "@/components/ui/Words";

export function Experience() {
  return (
    <section id="experience" className="relative bg-forest text-ivory">
      <CurveEdge flip className="-top-px text-ivory" />
      <div className="wrap pb-16 pt-32 lg:pb-32 lg:pt-52">
        <h2 data-words className="display max-w-[15ch]"><Words text="Feel the difference, before your treatment begins." /></h2>
      </div>

      {/* The picture stays put with position: sticky, so scrolling is never taken over. */}
      <div data-story className="relative lg:grid lg:grid-cols-[56fr_44fr]">
        <div aria-hidden className="sticky top-0 hidden h-screen overflow-hidden lg:block lg:rounded-tr-[16rem]">
          {images.story.map((img, i) => (
            <div key={i} data-story-frame className="absolute inset-0 overflow-hidden motion-reduce:first:z-10">
              <div className="absolute inset-0">
                <Image src={img.src} alt="" fill sizes="(min-width: 1024px) 56vw, 1px" className="object-cover" />
              </div>
            </div>
          ))}
          <div className="absolute inset-0 z-20 bg-forest/10" />
          <svg viewBox="0 0 800 120" fill="none" className="absolute inset-x-[8%] bottom-12 z-20 w-[84%] overflow-visible text-ivory">
            <path d="M4 4 Q400 200 796 4" stroke="currentColor" strokeOpacity=".35" />
            <path data-story-progress pathLength={1} d="M4 4 Q400 200 796 4" stroke="currentColor" strokeWidth="2.5" />
          </svg>
        </div>

        <ol>
          {pillars.map((p, i) => (
            <li key={p.title} data-story-step className="max-lg:mb-20 lg:flex lg:min-h-screen lg:items-center">
              <div className="w-full">
                <div data-story-out>
                  <div className="relative lg:hidden">
                    <div data-reveal="clip" className={`relative aspect-[4/5] overflow-hidden ${i % 2 ? "ml-[12%] rounded-tl-[7rem]" : "mr-[12%] rounded-tr-[7rem]"}`}>
                      <Image src={images.story[i].src} alt={images.story[i].alt} fill sizes="(min-width: 1024px) 1px, 88vw" className="object-cover" />
                    </div>
                  </div>
                  <div className="px-5 pt-8 sm:px-8 lg:px-[12%] lg:pt-0">
                    <p aria-hidden className="font-serif lining-nums text-[clamp(5rem,11vw,11rem)] font-light leading-[0.8] tracking-[-0.05em] text-champagne">0{i + 1}</p>
                    <h3 className="title mt-6 max-w-[11ch] lg:mt-10">{p.title}</h3>
                    <p className="mt-5 max-w-[38ch] text-lg leading-relaxed text-ivory/85">{p.text}</p>
                  </div>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
