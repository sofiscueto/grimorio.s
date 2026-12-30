"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";

/**
 * Faz o conteúdo surgir quando entra na tela e sumir quando sai, acompanhando a rolagem para baixo e para cima.
 * O movimento é todo em CSS (classe .reveal em globals.css); o data-estado só serve aos navegadores sem animation-timeline.
 * `coluna` (0, 1, 2...) escalona itens lado a lado, como os cartões de uma linha.
 */
export default function Reveal({ children, coluna = 0, className = "" }: { children: ReactNode; coluna?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || CSS.supports("animation-timeline: view()")) return;
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) el.dataset.estado = "visivel";
        else el.dataset.estado = e.boundingClientRect.top < 0 ? "acima" : "abaixo";
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <div ref={ref} data-estado="abaixo" className={`reveal ${className}`} style={{ "--coluna": coluna } as CSSProperties}>
      {children}
    </div>
  );
}
