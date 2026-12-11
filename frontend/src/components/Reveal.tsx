"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * Faz o conteúdo surgir suavemente quando entra na tela e sumir quando sai, descendo ou subindo a página.
 * Saindo por cima, ele sobe e some; saindo por baixo, desce e some (classe .reveal em globals.css).
 * `atraso` (ms) escalona itens lado a lado, como os cartões de uma linha.
 */
export default function Reveal({ children, atraso = 0, className = "" }: { children: ReactNode; atraso?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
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
    <div ref={ref} data-estado="abaixo" className={`reveal ${className}`} style={{ transitionDelay: `${atraso}ms` }}>
      {children}
    </div>
  );
}
