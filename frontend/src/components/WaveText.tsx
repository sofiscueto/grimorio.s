"use client";

import { useEffect, useRef } from "react";

export interface Trecho {
  texto: string;
  /** Classe só deste trecho (ex.: a palavra em itálico e colorida). */
  className?: string;
}

/** Até onde o mouse alcança (em px), o quanto a letra mais perto cresce e sobe, e a onda que balança. */
const ALCANCE = 190;
const ESCALA = 0.16;
const SUBIDA = 0.08; // fração da altura da letra
const ONDA = 0.06; // balanço da onda, também em fração da altura
const VELOCIDADE_ONDA = 0.004; // quanto maior, mais rápido a onda corre
/** Suavidade: quanto do caminho até o alvo cada letra anda por quadro (menor = mais lento e macio). */
const SUAVIDADE = 0.14;
/** Quanto a onda acompanha o mouse por quadro (menor = vem mais atrás). */
const SEGUE_MOUSE = 0.2;

/**
 * Texto em que as letras perto do mouse crescem e balançam, como uma onda que acompanha o cursor.
 * Cada letra vira um <span>; a animação roda num requestAnimationFrame (sem re-renderizar o React):
 * o mouse e cada letra seguem o alvo aos poucos, então nada pula. Para quando tudo volta ao lugar.
 * Leitores de tela leem o texto inteiro (aria-label); com "reduzir movimento" ligado, fica parado.
 */
export default function WaveText({ trechos }: { trechos: Trecho[] }) {
  const raiz = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = raiz.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const letras = Array.from(el.querySelectorAll<HTMLSpanElement>("[data-letra]"));
    const forca = letras.map(() => 0); // quanto cada letra está "acesa" agora (0 a 1)
    let quadro = 0;
    let alvo: { x: number; y: number } | null = null; // onde o mouse está
    let suave: { x: number; y: number } | null = null; // onde a onda acha que o mouse está (vai atrás)

    // centro de cada letra no lugar original: offsetLeft/offsetTop ignoram a transformação
    // (medir a letra já aumentada faria a onda "puxar" a própria medida e tremer)
    const centro = (l: HTMLSpanElement) => {
      const pai = (l.offsetParent as HTMLElement | null)?.getBoundingClientRect() ?? { left: 0, top: 0 };
      return { x: pai.left + l.offsetLeft + l.offsetWidth / 2, y: pai.top + l.offsetTop + l.offsetHeight / 2 };
    };

    const desenhar = (t: number) => {
      quadro = 0;
      if (alvo) {
        suave = suave ?? { ...alvo };
        suave.x += (alvo.x - suave.x) * SEGUE_MOUSE;
        suave.y += (alvo.y - suave.y) * SEGUE_MOUSE;
      }
      let mexendo = !!alvo;
      letras.forEach((l, i) => {
        let meta = 0;
        if (alvo && suave) {
          const c = centro(l);
          const f = Math.max(0, 1 - Math.hypot(c.x - suave.x, c.y - suave.y) / ALCANCE);
          meta = f * f * (3 - 2 * f); // borda suave
        }
        forca[i] += (meta - forca[i]) * SUAVIDADE;
        if (Math.abs(meta - forca[i]) > 0.001) mexendo = true;
        const f = forca[i];
        if (f < 0.002) {
          l.style.transform = "";
          return;
        }
        const balanco = Math.sin(t * VELOCIDADE_ONDA - i * 0.55) * ONDA * f;
        l.style.transform = `translateY(${(-f * SUBIDA + balanco).toFixed(4)}em) scale(${(1 + f * ESCALA).toFixed(4)})`;
      });
      if (mexendo) quadro = requestAnimationFrame(desenhar);
    };
    const pedir = () => {
      if (!quadro) quadro = requestAnimationFrame(desenhar);
    };
    const mover = (e: PointerEvent) => {
      alvo = { x: e.clientX, y: e.clientY };
      pedir();
    };
    const sair = () => {
      alvo = null;
      suave = null;
      pedir();
    };

    // escuta numa área um pouco maior que o texto, para a onda começar antes de encostar
    const area = el.parentElement ?? el;
    area.addEventListener("pointermove", mover);
    area.addEventListener("pointerleave", sair);
    return () => {
      area.removeEventListener("pointermove", mover);
      area.removeEventListener("pointerleave", sair);
      cancelAnimationFrame(quadro);
    };
  }, []);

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
