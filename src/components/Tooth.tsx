"use client";
import { useEffect, useRef, useState } from "react";

const N = 120, STEP = 360 / N;
/**
 * A ray-traced molar photographed from 120 angles. Frames load after the page has
 * settled; until then (and with reduced motion or data saver) the still is shown.
 */
export function Tooth() {
  const box = useRef<HTMLDivElement>(null), cv = useRef<HTMLCanvasElement>(null), [live, setLive] = useState(false);
  useEffect(() => {
    const el = box.current!, c = cv.current!, ctx = c.getContext("2d")!;
    const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || conn?.saveData) return;
    const small = innerWidth < 900, dir = small ? "turn-s" : "turn", n = N, deg = STEP;
    let frames: ImageBitmap[] = [], raf = 0, dead = false, seen = true, drag = 0, dragTo = 0, look = 0, lookTo = 0, tilt = 0, tiltTo = 0, held: number | null = null, spin = 0, t0 = 0;
    const dots = Array.from({ length: small ? 16 : 34 }, (_, i) => ({ x: (i * 0.618) % 1, y: (i * 0.377) % 1, r: 0.6 + ((i * 7) % 5) * 0.42, v: 0.006 + ((i * 3) % 7) * 0.0022, p: i }));

    const draw = (now: number) => {
      raf = seen && !dead ? requestAnimationFrame(draw) : 0;
      t0 ||= now; const t = (now - t0) / 1000;
      if (held === null) { dragTo += spin; spin *= 0.95; }
      drag += (dragTo - drag) * 0.14; look += (lookTo - look) * 0.05; tilt += (tiltTo - tilt) * 0.05;
      const ease = Math.min(1, t / 2.5), W = c.width, H = c.height;
      const a = (((drag + look * 22 + Math.min(scrollY / innerHeight, 1) * 70 + Math.sin(t * 0.42) * 11 * ease) / deg) % n + n) % n;
      const i = Math.floor(a), u = Math.min(1, Math.max(0, (a - i - 0.25) * 2)), f = u * u * (3 - 2 * u), bob = Math.sin(t * 0.9) * H * 0.011 * ease + tilt * H * 0.012;
      ctx.clearRect(0, 0, W, H);
      ctx.globalCompositeOperation = "lighter"; // additive, so the two alphas sum exactly to one
      ctx.globalAlpha = 1 - f; ctx.drawImage(frames[i % n], 0, bob, W, H);
      if (f > 0.002) { ctx.globalAlpha = f; ctx.drawImage(frames[(i + 1) % n], 0, bob, W, H); }
      ctx.globalCompositeOperation = "source-over";
      for (const d of dots) {
        const y = (d.y - t * d.v + 10) % 1, x = d.x + Math.sin(t * 0.3 + d.p) * 0.014 + look * d.r * 0.008;
        ctx.globalAlpha = Math.sin(y * Math.PI) * 0.6 * ease; ctx.fillStyle = d.p % 3 ? "#dcebff" : "#e3c68f";
        ctx.beginPath(); ctx.arc(x * W, y * H, d.r * (W / 620), 0, 7); ctx.fill();
      }
    };
    const start = async () => {
      try {
        // One file: N little-endian uint32 sizes, then the WebP frames back to back.
        const res = await fetch(`/img/${dir}.bin`); if (!res.ok) return;
        const buf = await res.arrayBuffer(), size = new DataView(buf);
        let at = n * 4;
        for (let k = 0; k < n && !dead; k++) { const len = size.getUint32(k * 4, true); frames.push(await createImageBitmap(new Blob([new Uint8Array(buf, at, len)], { type: "image/webp" }))); at += len; }
      } catch { return; }
      if (dead) return;
      c.width = frames[0].width; c.height = frames[0].height;
      setLive(true); raf = requestAnimationFrame(draw);
    };
    // Frames are fetched only once the tooth is properly in view and the page is quiet.
    let idle: ReturnType<typeof setTimeout> | undefined;
    const io = new IntersectionObserver(([e]) => {
      seen = e.isIntersecting;
      if (e.intersectionRatio > 0.45) idle ??= setTimeout(start, small ? 500 : 1600);
      if (seen && frames.length === n && !raf) raf = requestAnimationFrame(draw);
    }, { threshold: [0, 0.5] });
    io.observe(el);
    let px = 0;
    const move = (e: PointerEvent) => {
      if (held !== null) { const dx = e.clientX - px; px = e.clientX; dragTo += dx * 0.55; spin = dx * 0.55 * 0.6; }
      else if (e.pointerType === "mouse") { lookTo = (e.clientX / innerWidth) * 2 - 1; tiltTo = (e.clientY / innerHeight) * 2 - 1; }
    };
    const down = (e: PointerEvent) => { held = e.pointerId; px = e.clientX; spin = 0; el.setPointerCapture(e.pointerId); };
    const up = () => { held = null; };
    addEventListener("pointermove", move, { passive: true }); el.addEventListener("pointerdown", down); el.addEventListener("pointerup", up); el.addEventListener("pointercancel", up);
    return () => { dead = true; clearTimeout(idle); cancelAnimationFrame(raf); io.disconnect(); removeEventListener("pointermove", move); el.removeEventListener("pointerdown", down); el.removeEventListener("pointerup", up); el.removeEventListener("pointercancel", up); frames.forEach((b) => b.close()); frames = []; };
  }, []);
  return (
    <div ref={box} className="arrive relative aspect-[5/6] w-full touch-pan-y select-none" style={{ cursor: live ? "grab" : undefined }}>
      <img src="/img/tooth-1000.webp" srcSet="/img/tooth-480.webp 480w, /img/tooth-1000.webp 1000w" sizes="(min-width: 64rem) 42rem, 80vw" width={1000} height={1200} fetchPriority="high" draggable={false} alt="3D model of a lower molar, showing its cusps and two roots" className={`absolute inset-0 size-full transition-opacity duration-500 ${live ? "opacity-0" : ""}`} />
      <canvas ref={cv} aria-hidden className={`absolute inset-0 size-full transition-opacity duration-500 ${live ? "" : "opacity-0"}`} />
      <p aria-hidden className={`absolute bottom-[2%] left-1/2 -translate-x-1/2 whitespace-nowrap text-sm text-white/55 transition-opacity delay-700 duration-1000 ${live ? "" : "opacity-0"}`}>Drag to turn the tooth</p>
    </div>
  );
}
