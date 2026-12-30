"use client";

import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { useRef, type ReactNode } from "react";

/**
 * A passagem entre os blocos da página inicial: conforme a rolagem traz o bloco, ele sobe, cresce até o tamanho certo
 * e clareia; os cantos de cima começam redondos e se abrem. Voltando, faz o caminho contrário. Com "reduzir
 * movimento", o bloco fica parado.
 */
export default function Surge({ children }: { children: ReactNode }) {
  const parado = useReducedMotion();
  const alvo = useRef<HTMLDivElement>(null);
  // o lugar é medido por fora, num elemento que não se mexe
  const { scrollYProgress } = useScroll({ target: alvo, offset: ["start end", "start 0.2"] });
  const t = useSpring(scrollYProgress, { stiffness: 220, damping: 38, restDelta: 0.0005 });
  const y = useTransform(t, [0, 1], [110, 0]);
  const scale = useTransform(t, [0, 1], [0.92, 1]);
  const opacity = useTransform(t, [0, 0.6], [0.15, 1]);
  const raio = useTransform(t, [0, 1], [48, 0]);

  return (
    <div ref={alvo} className="relative">
      <motion.div
        className="origin-top overflow-clip"
        style={parado ? undefined : { y, scale, opacity, borderTopLeftRadius: raio, borderTopRightRadius: raio }}
      >
        {children}
      </motion.div>
    </div>
  );
}
