/**
 * The site's one recurring shape: a shallow smile. It closes the hero, divides
 * sections and underlines the wordmark.
 */
export function CurveEdge({ className, flip }: { className: string; flip?: boolean }) {
  return (
    <svg aria-hidden viewBox="0 0 1440 90" preserveAspectRatio="none" className={`pointer-events-none absolute inset-x-0 block h-[5vw] w-full ${className}`}>
      <path fill="currentColor" d={flip ? "M0 0 Q720 178 1440 0Z" : "M0 0 Q720 178 1440 0 V91 H0Z"} />
    </svg>
  );
}

export function CurveLine({ className }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 600 40" fill="none" className={`block w-full overflow-visible ${className ?? ""}`}>
      <path data-draw pathLength={1} d="M2 3 Q300 73 598 3" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  );
}

export function Wordmark() {
  return (
    <span className="inline-flex items-baseline gap-2 leading-none">
      <span className="relative font-serif text-[1.8rem] font-semibold tracking-[-0.03em]">
        Mello
        <svg aria-hidden viewBox="0 0 60 8" fill="none" className="absolute -bottom-1.5 left-[8%] w-[84%]">
          <path d="M1 1 Q30 12 59 1" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
        </svg>
      </span>
      <span className="text-[0.82rem] font-medium">Dentistry</span>
    </span>
  );
}
