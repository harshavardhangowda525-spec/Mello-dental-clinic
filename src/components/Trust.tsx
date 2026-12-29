import { IndianRupee, MapPin, Smile } from "lucide-react";
import { clinic } from "@/config/clinic";
const soft = [
  [Smile, "Friendly doctor", "Mentioned in patient reviews"],
  [IndianRupee, "Affordable treatment", "Reviewers call it cost-effective"],
  [MapPin, "Laggere, Bengaluru", "At Parvathinagar bus stop"],
] as const;
export function Trust() {
  return (
    <section aria-label="At a glance" className="relative z-20 lg:-mt-12">
      <div className="wrap !w-full max-lg:!max-w-none lg:!w-[min(100%-6rem,82rem)]">
        <dl className="grid grid-cols-2 bg-white shadow-[0_30px_70px_-40px_rgb(16_29_54/.5)] lg:grid-cols-[1fr_1fr_1.25fr_1.25fr_1.25fr] lg:rounded-md" data-group>
          <div className="border-navy/10 px-6 py-7 max-lg:border-r lg:border-r lg:py-9"><dt className="text-sm text-muted">Google rating</dt><dd className="mt-1 font-serif text-[2.9rem] leading-none text-navy"><span data-count={clinic.rating.score} data-dp="1">{clinic.rating.score}</span><span className="text-2xl text-muted">/5</span></dd></div>
          <div className="border-navy/10 px-6 py-7 lg:border-r lg:py-9"><dt className="text-sm text-muted">Patient reviews</dt><dd className="mt-1 font-serif text-[2.9rem] leading-none text-navy" data-count={clinic.rating.count} data-dp="0">{clinic.rating.count}</dd></div>
          {soft.map(([I, a, b]) => <div key={a} className="relative flex flex-col justify-center border-navy/10 py-5 pl-[4.25rem] pr-5 max-lg:col-span-2 max-lg:border-t lg:border-r lg:last:border-0"><dt className="font-semibold leading-snug text-navy"><I aria-hidden size={26} strokeWidth={1.35} className="absolute left-6 top-1/2 -translate-y-1/2 text-blue" />{a}</dt><dd className="text-sm text-muted">{b}</dd></div>)}
        </dl>
      </div>
    </section>
  );
}
