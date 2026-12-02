"use client";

import { useId } from "react";
import { motion } from "framer-motion";

/** Varinha ilustrada: o tamanho acompanha as polegadas (9" a 14¾"). */
export default function WandArt({ length }: { length?: string }) {
  const id = useId().replace(/:/g, "");
  const inches = parseFloat((length ?? "").replace(",", ".")) || 11;
  const ratio = Math.max(0.62, Math.min(1, (inches - 6) / 9));
  const end = 30 + 330 * ratio;

  return (
    <svg viewBox="0 0 400 60" className="h-14 w-full" role="img" aria-label={`Varinha de ${length ?? "tamanho desconhecido"}`}>
      <defs>
        <linearGradient id={`w${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#a87a4c" />
          <stop offset="0.5" stopColor="#6b4527" />
          <stop offset="1" stopColor="#3d2614" />
        </linearGradient>
        <radialGradient id={`s${id}`}>
          <stop offset="0" stopColor="#fff6d6" />
          <stop offset="0.4" stopColor="var(--gold-soft)" stopOpacity="0.8" />
          <stop offset="1" stopColor="var(--gold-soft)" stopOpacity="0" />
        </radialGradient>
      </defs>
      {/* corpo afinando até a ponta */}
      <path d={`M30 24 L${end} 29 L${end} 31 L30 36 Z`} fill={`url(#w${id})`} />
      {/* cabo com anéis */}
      <rect x="18" y="22" width="70" height="16" rx="8" fill={`url(#w${id})`} />
      {[30, 46, 62, 78].map((x) => (
        <rect key={x} x={x} y="21" width="4" height="18" rx="2" fill="var(--gold)" opacity="0.85" />
      ))}
      <circle cx="16" cy="30" r="7" fill="var(--gold)" />
      {/* brilho na ponta */}
      <motion.circle
        cx={end + 4}
        cy="30"
        r="14"
        fill={`url(#s${id})`}
        animate={{ opacity: [0.5, 1, 0.5], scale: [0.9, 1.15, 0.9] }}
        transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
        style={{ transformOrigin: `${end + 4}px 30px` }}
      />
    </svg>
  );
}
