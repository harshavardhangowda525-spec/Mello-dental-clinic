"use client";
import { m, useMotionValue, useSpring } from "framer-motion";
import type { PointerEvent, ReactNode } from "react";

const spring = { stiffness: 180, damping: 16, mass: 0.4 };

/** Draws its child gently toward a mouse pointer. Touch and pen are ignored. */
export function Magnetic({ children, className }: { children: ReactNode; className?: string }) {
  const x = useSpring(useMotionValue(0), spring);
  const y = useSpring(useMotionValue(0), spring);
  const move = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const r = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - r.left - r.width / 2) * 0.22);
    y.set((e.clientY - r.top - r.height / 2) * 0.32);
  };
  const reset = () => { x.set(0); y.set(0); };
  return (
    <m.div style={{ x, y }} onPointerMove={move} onPointerLeave={reset} className={`inline-block ${className ?? ""}`}>
      {children}
    </m.div>
  );
}
