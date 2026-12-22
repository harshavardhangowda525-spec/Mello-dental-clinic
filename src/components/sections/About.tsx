import Image from "next/image";
import { clinic } from "@/config/clinic";
import { images } from "@/config/images";
import { CurveLine } from "@/components/ui/Curve";
import { Words } from "@/components/ui/Words";

const promises = [
  ["Your comfort, first", "Small considerations throughout your visit, so you can settle in and stay at ease."],
  ["Nothing left unexplained", "What was found, what it means and what you could do next, in everyday language."],
  ["Attention that is yours", "Care planned around your needs and your concerns, never a standard script."],
];

export function About() {
  return (
    <section id="about" className="grain overflow-x-clip pb-28 pt-20 lg:pb-44 lg:pt-32">
      <div className="wrap grid gap-y-14 lg:grid-cols-12 lg:gap-x-8">
        <h2 data-words className="display lg:col-span-9"><Words text="More than dentistry. A better experience." /></h2>

        <div className="relative lg:col-span-7 lg:row-span-2 lg:-ml-14">
          <div data-reveal="clip" className="relative aspect-[4/5] overflow-hidden max-lg:mr-[14%] lg:aspect-[5/6] lg:rounded-r-[12rem] max-lg:rounded-tr-[7rem]">
            <div data-parallax="6" className="absolute -inset-y-[8%] inset-x-0">
              <Image src={images.aboutMain.src} alt={images.aboutMain.alt} fill sizes="(min-width: 1024px) 58vw, 86vw" className="object-cover" />
            </div>
          </div>
          <div className="absolute -bottom-12 right-0 w-[46%] lg:-bottom-20 lg:-right-[12%] lg:w-[44%]">
            <div data-reveal="clip" data-delay="0.25" className="relative aspect-[4/5] overflow-hidden rounded-bl-[5rem] border-[6px] border-ivory lg:rounded-bl-[8rem] lg:border-[10px]">
              <div data-parallax="9" className="absolute -inset-y-[11%] inset-x-0">
                <Image src={images.aboutDetail.src} alt={images.aboutDetail.alt} fill sizes="(min-width: 1024px) 26vw, 46vw" className="object-cover" />
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 lg:col-span-4 lg:col-start-9 lg:mt-0 lg:pt-10">
          <p data-reveal="up" className="text-lg leading-relaxed lg:text-xl lg:leading-relaxed">{clinic.supporting}</p>
        </div>
        <ul className="lg:col-span-4 lg:col-start-9 lg:self-end lg:pl-[12%] lg:pt-6 xl:pl-[18%]">
          {promises.map(([title, text]) => (
            <li key={title} data-reveal="up" className="border-t border-forest/20 py-6">
              <h3 className="text-[1.7rem] leading-tight">{title}</h3>
              <p className="mt-2 leading-relaxed text-forest/80">{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Statement() {
  return (
    <section aria-label="Our approach" className="grain bg-champagne py-24 lg:py-40">
      <div className="wrap">
        <p data-scrub className="mx-auto max-w-[14ch] text-center font-serif text-[clamp(3rem,8.4vw,8.5rem)] font-medium leading-[0.95] tracking-[-0.03em]">
          <Words text={clinic.statement} />
        </p>
        <CurveLine className="mx-auto mt-10 max-w-2xl text-forest/60" />
      </div>
    </section>
  );
}
