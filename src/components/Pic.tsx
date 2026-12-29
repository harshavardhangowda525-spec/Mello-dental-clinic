/** Pre-sized WebP renders; see tools/images.mjs. */
export function Pic({ name, alt, sizes, className = "", eager = false }: { name: string; alt: string; sizes: string; className?: string; eager?: boolean }) {
  const wide = name.startsWith("g_") && name !== "g_portrait", max = wide ? 1200 : 0;
  return <img src={`/img/${name}-800.webp`} srcSet={[480, 800, ...(max ? [max] : [])].map((w) => `/img/${name}-${w}.webp ${w}w`).join(", ")} sizes={sizes} width={wide ? 1200 : 800} height={wide ? 800 : 1000} alt={alt} loading={eager ? "eager" : "lazy"} decoding="async" className={className} />;
}
export const Stars = ({ score, className = "" }: { score: number; className?: string }) => (
  <span role="img" aria-label={`${score} out of 5 stars`} className={`relative inline-block font-sans text-[1.05em] leading-none tracking-[0.12em] ${className}`}>
    <span aria-hidden className="opacity-25">★★★★★</span>
    <span aria-hidden className="absolute inset-0 overflow-hidden whitespace-nowrap text-gold" style={{ width: `${score * 20}%` }}>★★★★★</span>
  </span>
);
