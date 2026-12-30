"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * Acende a borda dos cartões (classe .cartao-brilho, em globals.css) perto do mouse, inclusive a dos vizinhos.
 * Guarda em cada cartão a posição do mouse (--mx, --my); no toque não faz nada.
 */
export default function BrilhoDoMouse({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let quadro = 0;
    const mover = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || quadro) return;
      quadro = requestAnimationFrame(() => {
        quadro = 0;
        // mede todos antes de escrever, para o navegador não recalcular a página a cada cartão
        const cartoes = Array.from(el.querySelectorAll<HTMLElement>(".cartao-brilho"), (c) => ({ c, r: c.getBoundingClientRect() }));
        for (const { c, r } of cartoes) {
          if (r.bottom < -300 || r.top > window.innerHeight + 300) continue;
          c.style.setProperty("--mx", `${e.clientX - r.left}px`);
          c.style.setProperty("--my", `${e.clientY - r.top}px`);
        }
      });
    };
    el.addEventListener("pointermove", mover);
    return () => {
      el.removeEventListener("pointermove", mover);
      cancelAnimationFrame(quadro);
    };
  }, []);

  return (
    <div ref={ref} className={`brilho-do-mouse ${className ?? ""}`}>
      {children}
    </div>
  );
}
