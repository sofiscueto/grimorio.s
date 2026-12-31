"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode, type SyntheticEvent, type TouchEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import type { Figura, Universo } from "@/lib/inicio";
import { emLinhas, tamanhoGigante } from "@/lib/linhas";

/** Quanto o dedo precisa andar (px) para trocar de universo. */
const DESLIZE = 50;

/**
 * O palco é o catálogo: o nome do universo gigante atrás, os personagens numa fileira em profundidade (o escolhido na
 * frente, os vizinhos menores e apagados) e, embaixo, todos os universos em fatias. Nada passa sozinho nem segue o mouse.
 */
export default function Palco({ universos, inicio }: { universos: Universo[]; inicio: number }) {
  const [atual, setAtual] = useState(inicio);
  const [quem, setQuem] = useState(0);
  const [aba, setAba] = useState(0);
  const toque = useRef<{ x: number; y: number } | null>(null);
  const u = universos[atual];
  const figuras = u.abas?.[aba]?.figuras ?? u.figuras;
  const figura = figuras[quem] ?? figuras[0];
  const n = figuras.length;
  const linhas = emLinhas(u.titulo);

  const escolher = (i: number) => {
    setAtual((i + universos.length) % universos.length);
    setQuem(0);
    setAba(0);
  };
  const passar = (i: number) => setQuem((i + n) % n);
  // o dedo passa de um personagem para outro; de universo, pelas fatias
  const solta = (e: TouchEvent) => {
    const ini = toque.current;
    toque.current = null;
    if (!ini) return;
    const dx = e.changedTouches[0].clientX - ini.x;
    const dy = e.changedTouches[0].clientY - ini.y;
    if (Math.abs(dx) > DESLIZE && Math.abs(dx) > Math.abs(dy) * 1.5) passar(quem + (dx < 0 ? 1 : -1));
  };

  // saindo pela rolagem, o palco fica para trás: anda mais devagar que a página, encolhe um pouco, desfoca e apaga,
  // enquanto os outros testes sobem por cima do tom que se desfaz. Voltando, ele se refaz no mesmo ritmo.
  const parado = useReducedMotion();
  const secao = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: secao, offset: ["end end", "end 0.15"] });
  const sai = useSpring(scrollYProgress, { stiffness: 220, damping: 38, restDelta: 0.0005 });
  const ficaY = useTransform(sai, [0, 1], [0, 160]);
  const ficaEscala = useTransform(sai, [0, 1], [1, 0.94]);
  const ficaLuz = useTransform(sai, [0, 0.35, 1], [1, 1, 0]);
  // o desfoque só começa quando as fatias já estão saindo da tela, para elas continuarem fáceis de usar
  const ficaFoco = useTransform(sai, (v) => (v > 0.3 ? `blur(${Math.min(10, (v - 0.3) * 14)}px)` : "none"));

  return (
    <section
      ref={secao}
      id="catalogo"
      aria-label="Universos"
      className="vitrine tom-do-universo relative scroll-mt-20 overflow-x-clip pb-[calc(1rem+var(--esvai))] pt-20 [--esvai:16rem] md:pt-24 md:[--esvai:20rem]"
      style={{ "--vitrine-cor": u.cor } as CSSProperties}
    >
      <motion.div className="origin-top" style={parado ? undefined : { y: ficaY, scale: ficaEscala, opacity: ficaLuz, filter: ficaFoco }}>
      <div
        className="relative h-[25rem] sm:h-[30rem] lg:h-[clamp(26rem,calc(100svh-24rem),42rem)]"
        onTouchStart={(e) => (toque.current = { x: e.touches[0].clientX, y: e.touches[0].clientY })}
        onTouchEnd={solta}
      >
        {/* o nome, gigante, atrás dos personagens */}
        <div className="absolute inset-x-5 top-0 mx-auto max-w-7xl text-center [container-type:inline-size]">
          <h2 key={u.id} className="nome-gigante surge-suave font-serif font-semibold uppercase leading-[0.86]" style={{ fontSize: tamanhoGigante(linhas) }}>
            {linhas.map((l) => (
              <span key={l} className="block whitespace-nowrap">
                {l}
              </span>
            ))}
          </h2>
        </div>
        <Fileira key={`${u.id}-${aba}`} u={u} figuras={figuras} quem={quem} passar={passar} />
      </div>

      {u.abas && u.abas.length > 1 && (
        <div role="tablist" aria-label={`O que ver em ${u.titulo}`} className="relative flex flex-wrap justify-center gap-2 px-4 pt-4">
          {u.abas.map((a, i) => (
            <button
              key={a.nome}
              type="button"
              role="tab"
              aria-selected={i === aba}
              onClick={() => {
                setAba(i);
                setQuem(0);
              }}
              className={`h-9 cursor-pointer rounded-full px-4 text-sm font-semibold transition-colors ${i === aba ? "bg-ink text-bg" : "text-ink/70 ring-1 ring-ink/20 hover:text-ink hover:ring-ink"}`}
            >
              {a.nome}
            </button>
          ))}
        </div>
      )}

      <div className="relative mx-auto flex max-w-6xl flex-col items-center gap-4 px-5 pt-5 text-center lg:grid lg:grid-cols-[1fr_auto_1fr] lg:gap-8">
        <p className="order-2 font-serif text-2xl leading-tight text-ink text-balance lg:order-none lg:text-left">{u.pergunta}</p>

        <div className="order-1 flex items-center gap-4 lg:order-none">
          {n > 1 && (
            <Seta rotulo="Personagem anterior" onClick={() => passar(quem - 1)}>
              <ChevronLeft className="h-5 w-5" />
            </Seta>
          )}
          <p aria-live="polite" className="w-40 text-center sm:w-52">
            <span key={figura.src} className="nome-sobe block font-serif text-2xl font-semibold leading-tight text-ink">
              {figura.nome}
            </span>
            {n > 1 && (
              <span className="text-xs tabular-nums tracking-[0.2em] text-mute">
                {quem + 1} / {n}
              </span>
            )}
          </p>
          {n > 1 && (
            <Seta rotulo="Próximo personagem" onClick={() => passar(quem + 1)}>
              <ChevronRight className="h-5 w-5" />
            </Seta>
          )}
        </div>

        <div className="order-3 flex flex-wrap items-center justify-center gap-4 lg:order-none lg:justify-end">
          {!u.mundo && (
            <Link href={`${u.href}/${figura.src.split("/").pop()!.split(".")[0]}`} className="py-1 text-sm font-semibold text-ink underline decoration-ink/35 underline-offset-4 hover:decoration-ink">
              Conhecer
            </Link>
          )}
          <Link href={u.href} className="group inline-flex h-12 items-center gap-2 rounded-full bg-ink px-7 text-[0.9375rem] font-semibold text-bg transition-transform hover:-translate-y-0.5">
            {u.mundo ? "Entrar" : "Fazer o teste"}
            <ArrowRight aria-hidden className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>

      <div className="mx-auto mt-6 flex max-w-7xl items-center gap-1 px-2 md:px-4">
        <Seta rotulo="Universo anterior" onClick={() => escolher(atual - 1)} className="max-md:hidden">
          <ChevronLeft className="h-5 w-5" />
        </Seta>
        <Fatias universos={universos} atual={atual} escolher={escolher} />
        <Seta rotulo="Próximo universo" onClick={() => escolher(atual + 1)} className="max-md:hidden">
          <ChevronRight className="h-5 w-5" />
        </Seta>
      </div>
      </motion.div>
    </section>
  );
}

/**
 * Os personagens em profundidade: ao passar, cada um desliza até o lugar do vizinho com um balanço de mola; os de trás
 * ficam menores e desfocados. Medalhões viram de lado como moedas. d = distância até o escolhido, pelo caminho mais curto.
 */
function Fileira({ u, figuras, quem, passar }: { u: Universo; figuras: Figura[]; quem: number; passar: (i: number) => void }) {
  const parado = useReducedMotion();
  const n = figuras.length;
  // recorte mais largo que alto (carros, dragões): ocupa menos, senão fica gigante perto das pessoas
  const [largos, setLargos] = useState<Record<string, true>>({});
  const mede = (src: string) => (e: SyntheticEvent<HTMLImageElement>) => {
    const img = e.currentTarget;
    if (img.naturalWidth > img.naturalHeight * 1.1) setLargos((l) => (l[src] ? l : { ...l, [src]: true }));
  };

  return (
    <div className="surge-suave absolute inset-x-0 bottom-0 top-[14%] [perspective:1200px]">
      {figuras.map((f, i) => {
        let d = (i - quem + n) % n;
        if (d > n / 2) d -= n;
        if (Math.abs(d) > 2) return null;
        const longe = Math.abs(d);
        const lugar = {
          x: `${d * (f.recorte ? (longe === 2 ? 57 : 66) : longe === 2 ? 46 : 54)}%`,
          scale: (f.recorte ? [1, 0.64, 0.44] : [1, 0.62, 0.42])[longe],
          opacity: [1, 0.6, 0.25][longe],
          filter: ["blur(0px) brightness(1)", "blur(2px) brightness(0.75)", "blur(5px) brightness(0.55)"][longe],
          rotateY: f.recorte ? 0 : -d * 38,
        };
        return (
          <motion.div
            key={f.src}
            initial={{ ...lugar, opacity: 0 }}
            animate={lugar}
            transition={parado ? { duration: 0 } : { type: "spring", stiffness: 85, damping: 17, mass: 1, filter: { type: "tween", duration: 0.5 }, opacity: { type: "tween", duration: 0.4 } }}
            className="pointer-events-none absolute inset-y-0 left-[14%] w-[72%] origin-bottom md:left-1/4 md:w-1/2 lg:left-[31%] lg:w-[38%]"
            style={{ zIndex: 10 - longe }}
          >
            {f.recorte ? (
              <span
                className={`absolute ${f.escala ? "inset-y-0" : largos[f.src] ? "inset-x-[14%] bottom-[3%] top-[34%]" : "inset-0"}`}
                style={f.escala ? { width: `${f.escala * 100}%`, left: `${((1 - f.escala) / 2) * 100}%` } : undefined}
              >
                {d === 0 && (
                  <span aria-hidden className="sombra-longa surge-suave absolute inset-0">
                    <Image src={f.src} alt="" fill sizes="(min-width: 1024px) 560px, 80vw" className="object-contain object-bottom" />
                  </span>
                )}
                <Image src={f.src} alt={d === 0 ? f.nome : ""} fill sizes="(min-width: 1024px) 560px, 80vw" quality={85} className="object-contain object-bottom" onLoad={mede(f.src)} />
              </span>
            ) : f.solto ? (
              <span className="relative block h-full">
                <span aria-hidden className={`absolute inset-0 transition-opacity duration-700 ${d === 0 ? "opacity-100" : "opacity-0"}`} style={{ background: `radial-gradient(closest-side, color-mix(in srgb, ${f.luz ? "#7fa8ff" : u.cor} ${f.luz ? 30 : 55}%, transparent), transparent)` }} />
                <span className={`absolute inset-x-0 ${f.luz ? "inset-y-[4%] patrono-vivo" : "inset-y-[12%]"}`}>
                  {/* no tema claro, a luz vira um azul mais fundo para aparecer no fundo claro, sem mancha escura atrás */}
                  <Image src={f.src} alt={d === 0 ? f.nome : ""} fill sizes="400px" quality={85} className={`object-contain ${f.luz ? "patrono-luz" : "drop-shadow-[0_25px_30px_rgb(0_0_0/0.55)]"}`} />
                </span>
              </span>
            ) : (
              <span className="flex h-full flex-col items-center justify-center">
                <span className="relative aspect-square h-[58%] max-h-[17rem] max-w-full">
                  {/* a luz da cor do universo em volta do medalhão da frente */}
                  <span aria-hidden className={`absolute -inset-[22%] rounded-full transition-opacity duration-700 ${d === 0 ? "opacity-100" : "opacity-0"}`} style={{ background: `radial-gradient(closest-side, color-mix(in srgb, ${u.cor} 65%, transparent), transparent)` }} />
                  <span className="absolute inset-0 overflow-hidden rounded-full shadow-[0_35px_50px_-25px_rgb(0_0_0/0.8)]">
                    <Image src={f.src} alt={d === 0 ? f.nome : ""} fill sizes="400px" quality={85} className="scale-[1.03] object-cover" />
                  </span>
                </span>
                {/* sombra no chão */}
                <span aria-hidden className="mt-[4%] h-3 w-[38%] rounded-[50%] bg-black/35 blur-md" />
              </span>
            )}
            {/* tocar num vizinho traz ele para a frente */}
            {d !== 0 && (
              <button type="button" tabIndex={-1} aria-label={`Ver ${f.nome}`} onClick={() => passar(i)} className="pointer-events-auto absolute inset-x-[20%] bottom-0 top-[18%] cursor-pointer" />
            )}
          </motion.div>
        );
      })}
    </div>
  );
}

/** Todos os universos lado a lado, em fatias em pé; a escolhida se abre. Rola de lado, e a escolhida fica no meio. */
function Fatias({ universos, atual, escolher }: { universos: Universo[]; atual: number; escolher: (i: number) => void }) {
  const caixa = useRef<HTMLDivElement>(null);
  const primeira = useRef(true);
  useEffect(() => {
    const el = caixa.current;
    const item = el?.children[atual] as HTMLElement | undefined;
    if (!el || !item) return;
    const centrar = () => el.scrollTo({ left: item.offsetLeft - (el.clientWidth - item.offsetWidth) / 2, behavior: primeira.current ? "instant" : "smooth" });
    // espera a fatia terminar de abrir para medir a largura certa
    const espera = setTimeout(
      () => {
        centrar();
        primeira.current = false;
      },
      primeira.current ? 0 : 320
    );
    return () => clearTimeout(espera);
  }, [atual]);
  // rolar as fatias com o dedo não troca de universo
  const segura = (e: TouchEvent) => e.stopPropagation();

  return (
    <div
      ref={caixa}
      onTouchStart={segura}
      onTouchEnd={segura}
      className="relative flex min-w-0 flex-1 gap-1.5 overflow-x-auto overscroll-x-contain px-2 pb-4 pt-1 [mask-image:linear-gradient(to_right,transparent,black_2rem,black_calc(100%-2rem),transparent)] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
    >
      {universos.map((u, i) => {
        const aberta = i === atual;
        const f = u.figuras[0];
        return (
          <button
            key={u.id}
            type="button"
            aria-pressed={aberta}
            aria-label={u.titulo}
            title={u.titulo}
            onClick={() => escolher(i)}
            className={`group relative h-44 flex-none cursor-pointer overflow-hidden rounded-xl transition-all duration-300 ease-out motion-reduce:transition-none ${
              aberta ? "w-36 md:w-48" : `w-16 opacity-70 hover:opacity-100 md:w-[4.5rem] ${i % 2 ? "translate-y-3" : ""}`
            }`}
            style={{ background: `linear-gradient(to top, color-mix(in srgb, ${u.cor} 60%, #05030a), color-mix(in srgb, ${u.cor} 18%, #05030a))` }}
          >
            {f.recorte ? (
              <Rosto src={f.src} moldura="fatia" />
            ) : (
              <Image src={u.capa ?? f.src} alt="" fill sizes="320px" className="object-cover transition-transform duration-500 group-hover:scale-105" />
            )}
            <span aria-hidden className="absolute inset-x-0 bottom-0 h-2/3 bg-linear-to-t from-black/85 to-transparent" />
            {aberta ? (
              <span className="absolute inset-x-2 bottom-3 text-center font-serif text-lg font-semibold leading-tight text-white">{u.titulo}</span>
            ) : (
              <span className="absolute bottom-3 left-1/2 max-h-[80%] -translate-x-1/2 rotate-180 truncate font-serif text-base text-white [writing-mode:vertical-rl]">{u.titulo}</span>
            )}
          </button>
        );
      })}
    </div>
  );
}

/** Onde está o rosto, de 0 (esquerda) a 1 (direita): o meio do que há de desenho no alto do recorte. */
function ondeOlha(img: HTMLImageElement): number {
  const tela = document.createElement("canvas");
  const w = (tela.width = 80);
  const h = (tela.height = Math.round((80 * img.naturalHeight) / img.naturalWidth));
  const ctx = tela.getContext("2d", { willReadFrequently: true });
  if (!ctx) return 0.5;
  ctx.drawImage(img, 0, 0, w, h);
  const px = ctx.getImageData(0, 0, w, h).data;
  let topo = -1;
  let soma = 0;
  let pontos = 0;
  for (let y = 0; y < h && (topo < 0 || y < topo + h * 0.14); y++) {
    for (let x = 0; x < w; x++) {
      if (px[(y * w + x) * 4 + 3] < 128) continue;
      if (topo < 0) topo = y;
      soma += x + 0.5;
      pontos++;
    }
  }
  return pontos ? soma / pontos / w : 0.5;
}

/**
 * O recorte dentro de uma moldura pequena: quem é alto aparece a partir da cabeça, com o rosto no meio mesmo quando ele
 * está num canto da imagem; quem é largo (carros, dragões) aparece inteiro.
 */
function Rosto({ src, moldura }: { src: string; moldura: "circulo" | "fatia" }) {
  const [jeito, setJeito] = useState<{ largo: boolean; meio: number; alto: number } | null>(null);
  return (
    <Image
      src={src}
      alt=""
      width={320}
      height={480}
      onLoad={(e) => {
        const img = e.currentTarget;
        const proporcao = img.naturalWidth / img.naturalHeight;
        const meio = ondeOlha(img);
        // quanto ampliar para não sobrar vazio de um lado quando o rosto está fora do meio
        const zoom = Math.min(1.8, Math.max(1, 0.5 / meio, 0.5 / (1 - meio)));
        setJeito({ largo: proporcao > 0.9, meio, alto: moldura === "circulo" ? (zoom / proporcao) * 100 : zoom > 1.2 ? 145 : 108 });
      }}
      className={
        jeito?.largo
          ? "absolute inset-0 h-full w-full object-contain p-1"
          : `absolute left-1/2 top-2 max-w-none transition-opacity duration-300 ${jeito ? "opacity-100" : "opacity-0"}`
      }
      style={jeito && !jeito.largo ? { height: `${jeito.alto}%`, width: "auto", transform: `translateX(-${jeito.meio * 100}%)` } : undefined}
    />
  );
}

function Seta({ rotulo, onClick, className = "", children }: { rotulo: string; onClick: () => void; className?: string; children: ReactNode }) {
  return (
    <button type="button" aria-label={rotulo} title={rotulo} onClick={onClick} className={`flex h-10 w-10 flex-none cursor-pointer items-center justify-center rounded-full text-ink ring-1 ring-ink/20 transition hover:ring-ink ${className}`}>
      {children}
    </button>
  );
}
