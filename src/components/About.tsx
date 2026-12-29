import { clinic } from "@/config/clinic";
import { Pic } from "./Pic";
import { Words } from "./Words";
export const Stand = ({ children }: { children: React.ReactNode }) => <figcaption className="absolute bottom-0 left-0 z-10 bg-ivory/92 px-4 py-2 text-[0.82rem] font-medium text-ink">{children}</figcaption>;
export function About() {
  const { doctor } = clinic;
  return (
    <section id="about" className="overflow-x-clip pb-24 pt-24 lg:pb-36 lg:pt-40">
      <div className="grid items-center gap-y-12 lg:grid-cols-[1.08fr_0.92fr] lg:gap-x-20">
        <figure data-mask className="relative aspect-[3/2] overflow-hidden lg:aspect-[11/10]"><Pic name="g_reception" alt="Illustration of a dental reception desk under three pendant lamps" sizes="(min-width: 64rem) 55vw, 100vw" className="size-full scale-110 object-cover" /><Stand>Illustration. Clinic photograph to follow.</Stand></figure>
        <div className="wrap lg:!mx-0 lg:!w-auto lg:pr-[max(3rem,calc((100vw-82rem)/2))]">
          <h2 className="h-sec text-navy" data-words><Words text="Care That Goes Beyond Your Smile." em={["Beyond"]} /></h2>
          <div data-up className="mt-8 grid max-w-[34rem] gap-5 text-[1.08rem] text-muted">
            <p>Meenakshi Dental Care is a neighbourhood dental clinic at the Parvathinagar bus stop in Laggere, close to home for the families who live around it.</p>
            <p>The approach is simple: a friendly conversation, a clear explanation of what is going on, and treatment that stays affordable.</p>
          </div>
        </div>
      </div>
      <div className="wrap mt-20 grid items-end gap-10 lg:mt-28 lg:grid-cols-[1fr_1.35fr] lg:gap-20">
        <figure data-mask className="relative aspect-[4/5] w-full max-w-[27rem] overflow-hidden lg:order-2 lg:ml-auto lg:max-w-[33rem]"><Pic name="g_portrait" alt="Empty gold picture frame, holding the place of the doctor's portrait" sizes="(min-width: 64rem) 33rem, 90vw" className="size-full scale-110 object-cover" /><Stand>Dr. Raghavendra’s portrait will hang here.</Stand></figure>
        <div data-up className="lg:pb-10">
          <p lang="kn" className="font-kn text-xl text-gold-deep">{clinic.nameKn}</p>
          <h3 className="mt-4 text-[clamp(2.1rem,1.4rem+2vw,3.3rem)] text-navy">{doctor.name}</h3>
          {doctor.qualifications && <p className="mt-2 font-semibold">{doctor.qualifications}{doctor.registration && `, Reg. ${doctor.registration}`}</p>}
          <p className="mt-6 max-w-[34rem] text-[1.08rem] text-muted">Dr. Raghavendra is the dentist you will meet at the clinic. In their Google reviews, patients describe someone soft-spoken and friendly who explains the treatment and keeps it affordable.</p>
          <a href="#reviews" className="link mt-7 inline-block font-semibold text-blue-deep">Read what patients wrote</a>
        </div>
      </div>
    </section>
  );
}
