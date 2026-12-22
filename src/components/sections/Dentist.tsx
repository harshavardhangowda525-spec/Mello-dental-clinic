import Image from "next/image";
import { dentist, previewMode } from "@/config/clinic";
import { images } from "@/config/images";
import { Words } from "@/components/ui/Words";

export function Dentist() {
  const known = Boolean(dentist.name);
  const facts = [
    ["Qualifications", dentist.qualifications],
    ["Specializations", dentist.specializations.join(", ")],
    ["Philosophy", dentist.philosophy],
  ].filter(([, value]) => value);

  return (
    <section id="dentist" className="grain overflow-x-clip py-24 lg:py-40">
      <div className="wrap grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-8">
        <div className="lg:order-2 lg:col-span-5 lg:col-start-8">
          <div data-reveal="clip" className="relative aspect-[4/5] overflow-hidden rounded-t-full">
            <div data-parallax="5" className="absolute -inset-y-[7%] inset-x-0">
              <Image
                src={dentist.photo ?? images.dentistDetail.src}
                alt={dentist.photo ? `Portrait of ${dentist.name ?? "the dentist"}` : images.dentistDetail.alt}
                fill sizes="(min-width: 1024px) 40vw, 92vw" className="object-cover"
              />
            </div>
          </div>
        </div>
        <div className="lg:col-span-6">
          <h2 data-words className="display"><Words text="Meet your dentist." /></h2>
          {known && <p data-reveal="up" className="mt-6 font-serif text-3xl">{dentist.name}</p>}
          <p data-reveal="up" className="mt-8 max-w-[46ch] text-lg leading-relaxed">
            {dentist.biography ??
              "The best introduction happens in person. Come in, sit down, and talk through whatever is on your mind. There is time for questions before anything else."}
          </p>
          {facts.length > 0 && (
            <dl className="mt-10">
              {facts.map(([label, value]) => (
                <div key={label} data-reveal="up" className="grid gap-1 border-t border-forest/20 py-5 sm:grid-cols-[11rem_1fr]">
                  <dt className="font-semibold">{label}</dt><dd className="leading-relaxed text-forest/85">{value}</dd>
                </div>
              ))}
            </dl>
          )}
          <a data-reveal="up" href="#appointment" className="btn btn-dark mt-10">Arrange a visit</a>
          {!known && previewMode && (
            <p className="mt-6 max-w-[46ch] text-sm text-forest/75">Preview: the dentist’s portrait, name and qualifications will appear here once the clinic supplies them.</p>
          )}
        </div>
      </div>
    </section>
  );
}
