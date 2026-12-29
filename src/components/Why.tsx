import { Bus, HandCoins, MessageCircleHeart, MessagesSquare, UserRoundCheck } from "lucide-react";
import { Pic } from "./Pic";
import { Words } from "./Words";
const rows = [
  [MessageCircleHeart, "Friendly with patients", "Reviewers describe a soft-spoken, friendly doctor who is easy to talk to."],
  [MessagesSquare, "Clear explanations", "Patients mention being told, briefly and plainly, what their treatment is about."],
  [HandCoins, "An affordable approach", "“Affordable” and “cost-effective” are words our reviewers use. Do ask for the cost of your treatment first."],
  [UserRoundCheck, "Focused on you", "Bring your questions. Understanding your own treatment is part of good care."],
  [Bus, "Easy to reach", "Ground floor, at the Parvathinagar bus stop, beside Malleshwara Medicals."],
] as const;
export function Why() {
  return (
    <section className="relative overflow-hidden py-24 lg:py-40">
      <div className="wrap grid gap-y-14 lg:grid-cols-[0.95fr_1.05fr] lg:gap-x-24">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <h2 className="h-sec text-navy" data-words><Words text="Your Comfort. Our Priority." em={["Comfort."]} /></h2>
          <div className="relative mt-12 lg:-ml-[max(0px,calc((100vw-82rem)/4))]">
            <div data-mask className="aspect-[5/4] overflow-hidden"><Pic name="g_consult" alt="Illustration of two chairs at a round table with a tooth model between them" sizes="(min-width: 64rem) 46vw, 92vw" className="size-full scale-110 object-cover" /></div>
            <p data-up className="glass absolute -bottom-8 right-4 max-w-[17rem] rounded-md p-5 font-serif text-[1.35rem] leading-snug text-navy lg:-right-10">A conversation comes first. The chair can wait.</p>
          </div>
        </div>
        <ul className="lg:pt-24">
          {rows.map(([I, t, d]) => <li key={t} data-up className="group grid grid-cols-[3.25rem_1fr] gap-x-5 border-t border-navy/14 py-8 last:border-b lg:py-10"><I aria-hidden size={32} strokeWidth={1.2} className="mt-1 text-blue transition-transform duration-500 ease-lux group-hover:-translate-y-1" /><div><h3 className="text-[1.85rem] text-navy">{t}</h3><p className="mt-3 max-w-[30rem] text-muted">{d}</p></div></li>)}
        </ul>
      </div>
    </section>
  );
}
