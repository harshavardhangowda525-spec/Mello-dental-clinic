"use client";
import { LazyMotion, MotionConfig } from "framer-motion";
const load = () => import("@/lib/features").then((m) => m.default);
export function MotionRoot({ children }: { children: React.ReactNode }) {
  return <LazyMotion features={load} strict><MotionConfig reducedMotion="user" transition={{ duration: 0.6, ease: [0.2, 0.7, 0.1, 1] }}>{children}</MotionConfig></LazyMotion>;
}
