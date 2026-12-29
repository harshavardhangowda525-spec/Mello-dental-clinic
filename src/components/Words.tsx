/** Splits a heading into masked words. Hero words rise with CSS; others wait for ScrollFx. */
export function Words({ text, hero, em = [] }: { text: string; hero?: boolean; em?: string[] }) {
  return <>{text.split(" ").map((w, i, a) => (
    <span key={i}><span className="rise-box"><span data-word={hero ? undefined : ""} className={`inline-block ${hero ? "rise" : ""} ${em.includes(w) ? "italic" : ""}`} style={{ "--i": i } as React.CSSProperties}>{w}</span></span>{i < a.length - 1 && " "}</span>
  ))}</>;
}
