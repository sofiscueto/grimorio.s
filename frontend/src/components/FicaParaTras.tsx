"use client";

import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { useRef, type ReactNode } from "react";

/**
 * Ao rolar para baixo, o bloco fica para trás: anda mais devagar que a página, encolhe um pouco, desfoca e apaga, e o
 * que vem depois sobe por cima. Voltando, ele se refaz no mesmo ritmo. Com "reduzir movimento", fica parado.
 * O mesmo movimento do palco da página inicial.
 */
export default function FicaParaTras({ children, className = "" }: { children: ReactNode; className?: string }) {
  const parado = useReducedMotion();
  const caixa = useRef<HTMLDivElement>(null);
  // 0 quando o pé do bloco chega ao pé da tela; 1 quando ele chega perto do topo
  const { scrollYProgress } = useScroll({
    target: caixa,
    offset: ["end end", "end 0.1"],
  });
  const t = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 38,
    restDelta: 0.0005,
  });
  const y = useTransform(t, [0, 1], [0, 140]);
  const scale = useTransform(t, [0, 1], [1, 0.95]);
  const opacity = useTransform(t, [0, 0.45, 1], [1, 1, 0]);
  const filter = useTransform(t, (v) => (v > 0.45 ? `blur(${Math.min(10, (v - 0.45) * 18)}px)` : "none"));

  return (
    <div ref={caixa} className={className}>
      <motion.div className="origin-top" style={parado ? undefined : { y, scale, opacity, filter }}>
        {children}
      </motion.div>
    </div>
  );
}
