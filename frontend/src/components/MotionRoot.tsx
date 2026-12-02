"use client";

import { MotionConfig } from "framer-motion";

/** Respeita quem pediu menos animação no sistema, em todas as páginas. */
export default function MotionRoot({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
