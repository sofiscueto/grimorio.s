"use client";

import Image from "next/image";
import { ChevronDown } from "lucide-react";
import { motion, useMotionValue, useMotionValueEvent, useReducedMotion, useScroll, useSpring, useTransform, type MotionValue } from "framer-motion";
import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import CeuAgua from "@/components/inicio/CeuAgua";
import Ornament from "@/components/Ornament";
import Starfield from "@/components/Starfield";
import { useOndaDoMouse } from "@/hooks/useOndaDoMouse";
import { SITE_NAME, SITE_TAGLINE } from "@/lib/brand";

const LETRAS = Array.from(SITE_NAME);

/**
 * Uma letra do nome: ao rolar, cada uma se solta um pouco depois da anterior, sobe, se desfaz e some, como poeira de
 * estrela. Rolando de volta, o nome se junta de novo.
 */
function Letra({ letra, i, avanco }: { letra: string; i: number; avanco: MotionValue<number> }) {
  const t = useTransform(avanco, [0.04 + i * 0.055, 0.44 + i * 0.055], [0, 1]);
  const y = useTransform(t, (v) => -v * (70 + (i % 3) * 30));
  const rotate = useTransform(t, (v) => v * (i % 2 ? 14 : -14));
  const scale = useTransform(t, [0, 1], [1, 0.7]);
  const opacity = useTransform(t, [0, 0.85], [1, 0]);
  const filter = useTransform(t, (v) => (v > 0.01 ? `blur(${v * 14}px)` : "none"));
  return (
    <motion.span aria-hidden className="inline-block" style={{ y, rotate, scale, opacity, filter }}>
      {/* perto do mouse a letra cresce em onda e ganha um tom, do roxo ao rosa */}
      <span data-letra className="letra-nome" style={{ "--matiz": 258 + i * 14 } as CSSProperties}>
        {letra}
      </span>
    </motion.span>
  );
}

/**
 * Topo da página inicial: uma capa da altura da tela, no céu de estrelas, com o nome no meio e,
 * no pé, as capas dos universos passando devagar e o convite para rolar.
 *
 * Rolando, a capa fica parada (as estrelas não saem do lugar): as letras do nome se soltam e somem, o nome aparece no
 * menu, e o resto sobe mais devagar, desfoca e some. Tudo segue a posição da rolagem, para os dois lados. Com "reduzir
 * movimento" ligado no aparelho, a página rola normalmente.
 */
export default function Capa({ capas, children }: { capas: string[]; children: ReactNode }) {
  const parado = useReducedMotion();
  const trilho = useRef<HTMLElement>(null);
  const palco = useRef<HTMLDivElement>(null);
  const nome = useRef<HTMLHeadingElement>(null);
  useOndaDoMouse(nome);

  // 0 = no alto; 1 = a capa se desfez
  const { scrollY } = useScroll();
  const avanco = useMotionValue(0);
  const suave = useSpring(avanco, { stiffness: 260, damping: 40, restDelta: 0.0005 });

  const medir = () => {
    const percurso = (trilho.current?.offsetHeight ?? 0) - (palco.current?.offsetHeight ?? 0);
    return percurso > 0 ? Math.min(1, Math.max(0, window.scrollY / percurso)) : 0;
  };

  /** O nome do menu aparece quando o grande já se desfez. */
  const noMenu = (p: number) => {
    const logo = document.querySelector<HTMLElement>("header [data-logo-nome]");
    if (!logo) return;
    const menos = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    logo.style.opacity = menos ? "1" : String(Math.min(1, Math.max(0, (p - 0.6) / 0.3)));
  };

  useMotionValueEvent(scrollY, "change", () => avanco.set(medir()));
  useMotionValueEvent(suave, "change", noMenu);

  useEffect(() => {
    const acertar = () => {
      const p = medir();
      avanco.jump(p);
      suave.jump(p);
      noMenu(p);
    };
    acertar();
    window.addEventListener("resize", acertar);
    return () => {
      window.removeEventListener("resize", acertar);
      const logo = document.querySelector<HTMLElement>("header [data-logo-nome]");
      if (logo) logo.style.opacity = "";
    };
  }, [avanco, suave]);

  const some = useTransform(suave, [0, 0.65], [1, 0]);
  const desfoque = useTransform(suave, (p) => (p > 0.01 ? `blur(${Math.min(12, p * 18)}px)` : "none"));
  const sobeMeio = useTransform(suave, [0, 1], [0, -110]);
  const sobePe = useTransform(suave, [0, 1], [0, -60]);
  const cliques = useTransform(suave, (p) => (p > 0.5 ? "none" : "auto"));
  const meio = parado ? undefined : { y: sobeMeio, opacity: some, filter: desfoque, pointerEvents: cliques };
  const pe = parado ? undefined : { y: sobePe, opacity: some, filter: desfoque, pointerEvents: cliques };

  return (
    <header ref={trilho} data-capa className="relative motion-safe:-mb-[35svh] motion-safe:h-[155svh]">
      <div ref={palco} className="sky relative flex min-h-svh flex-col overflow-hidden motion-safe:sticky motion-safe:top-0">
        <Starfield />
        <CeuAgua />

        <div className="relative flex flex-1 flex-col items-center justify-center px-5 pb-8 pt-24 text-center md:px-8">
          <motion.div style={meio}>
            <Ornament className="text-violet-soft" width={60} />
          </motion.div>
          {/* numa linha só; o padding da esquerda compensa o espaço que sobra depois do último O */}
          <h1 ref={nome} aria-label={SITE_NAME} className="mt-5 cursor-pointer select-none whitespace-nowrap pl-[0.2em] font-serif text-[clamp(2.25rem,min(11.5vw,17svh),8rem)] font-medium uppercase leading-none tracking-[0.2em] text-ink">
            {LETRAS.map((letra, i) =>
              parado ? (
                <span key={i} aria-hidden>
                  {letra}
                </span>
              ) : (
                <Letra key={i} letra={letra} i={i} avanco={suave} />
              )
            )}
          </h1>
          <motion.div style={meio} className="flex flex-col items-center">
            <p className="mt-4 font-serif text-2xl text-ink sm:text-3xl">{SITE_TAGLINE}</p>
            <p className="mx-auto mt-3 max-w-xl text-base text-mute sm:text-lg">
              Signo, casa de Hogwarts, parente divino, elemento, tipo de personalidade e muito mais. Descubra quem você e seus amigos são em cada universo e compare tudo
              num lugar só.
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">{children}</div>
          </motion.div>
        </div>

        <motion.div style={pe} className="relative">
          {/* as capas, duas vezes seguidas, para a fileira dar a volta sem emenda */}
          <div aria-hidden className="relative overflow-hidden opacity-40 [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
            <div className="capas-passando flex w-max">
              {[...capas, ...capas].map((src, i) => (
                <span key={i} className="relative mr-3 h-[clamp(4rem,11svh,7rem)] w-[clamp(7rem,19.5svh,12.5rem)] flex-none overflow-hidden rounded-xl">
                  <Image src={src} alt="" fill sizes="200px" className="object-cover" />
                </span>
              ))}
            </div>
          </div>

          <a href="#catalogo" className="mx-auto flex w-max flex-col items-center gap-1 py-4 text-xs font-semibold uppercase tracking-[0.24em] text-mute transition-colors hover:text-ink">
            role para explorar
            <ChevronDown aria-hidden className="h-5 w-5 animate-bounce motion-reduce:animate-none" />
          </a>
        </motion.div>
      </div>
    </header>
  );
}
