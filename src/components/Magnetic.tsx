"use client";
import { useMotionValue, useSpring } from "framer-motion";
import * as m from "framer-motion/m";
/** Pulls its child a few pixels toward a mouse pointer. Touch and reduced motion are left alone. */
export function Magnetic({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const s = { stiffness: 220, damping: 18, mass: 0.4 }, mx = useMotionValue(0), my = useMotionValue(0), x = useSpring(mx, s), y = useSpring(my, s);
  return (
    <m.span className={`${className || "inline-block"}`} style={{ x, y }}
      onPointerMove={(e) => { if (e.pointerType !== "mouse" || matchMedia("(prefers-reduced-motion: reduce)").matches) return; const r = e.currentTarget.getBoundingClientRect(); mx.set((e.clientX - r.left - r.width / 2) * 0.22); my.set((e.clientY - r.top - r.height / 2) * 0.3); }}
      onPointerLeave={() => { mx.set(0); my.set(0); }}>{children}</m.span>
  );
}
