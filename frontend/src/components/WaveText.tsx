"use client";

import { useRef } from "react";
import { useOndaDoMouse } from "@/hooks/useOndaDoMouse";

export interface Trecho {
  texto: string;
  /** Classe só deste trecho (ex.: a palavra em itálico e colorida). */
  className?: string;
}

/**
 * Texto em que as letras perto do mouse crescem e balançam, como uma onda que acompanha o cursor.
 * Cada letra vira um <span>; a onda está em hooks/useOndaDoMouse. Leitores de tela leem o texto inteiro (aria-label).
 */
export default function WaveText({ trechos }: { trechos: Trecho[] }) {
  const raiz = useRef<HTMLSpanElement>(null);

  useOndaDoMouse(raiz);

  const completo = trechos.map((t) => t.texto).join(" ");
  return (
    <span ref={raiz} aria-label={completo} role="text" className="cursor-pointer select-none">
      {trechos.map((t, ti) => (
        <span key={ti} aria-hidden className={t.className}>
          {t.texto.split(" ").map((palavra, pi, palavras) => (
            <span key={pi}>
              {/* a palavra não quebra no meio */}
              <span className="inline-block whitespace-nowrap">
                {Array.from(palavra).map((c, ci) => (
                  <span key={ci} data-letra className="inline-block origin-bottom will-change-transform">
                    {c}
                  </span>
                ))}
              </span>
              {pi < palavras.length - 1 || ti < trechos.length - 1 ? " " : null}
            </span>
          ))}
        </span>
      ))}
    </span>
  );
}
