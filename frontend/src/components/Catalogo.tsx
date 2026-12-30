import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CATALOGO, GRUPOS, type ItemCatalogo } from "@/lib/catalogo";
import { SectionTitle } from "./Ornament";
import Reveal from "./Reveal";
import BrilhoDoMouse from "./BrilhoDoMouse";

/**
 * Cartões de tamanhos diferentes no computador (3 colunas): a cada 10, dois ocupam o dobro, um de cada lado.
 * O último cresce para a última linha terminar cheia.
 */
function colunas(i: number, total: number): string {
  const largo = (k: number) => k % 10 === 0 || k % 10 === 6;
  if (i < total - 1) return largo(i) ? "lg:col-span-2" : "";
  let ocupadas = 0;
  for (let k = 0; k < i; k++) ocupadas += largo(k) ? 2 : 1;
  return ["lg:col-span-3", "lg:col-span-2", ""][ocupadas % 3];
}

/**
 * Tudo o que tem no Grimório num lugar só, separado nos grupos do catálogo (os grupos ainda sem nada não aparecem).
 * Os mundos principais aparecem com a imagem do cenário; os testes, com a cor de cada um.
 * `rodape` troca o texto de baixo de cada cartão (ex.: "2 de 5 já fizeram").
 */
export default function Catalogo({ rodape, semUniversos }: { rodape?: (item: ItemCatalogo) => string | undefined; semUniversos?: boolean }) {
  // na página inicial os universos já estão no palco
  const grupos = GRUPOS.filter((g) => !(semUniversos && g.key === "universo") && CATALOGO.some((item) => item.grupo === g.key));
  return (
    <BrilhoDoMouse className="grid grid-cols-1 gap-16">
      <nav aria-label="Grupos de testes" className="-mb-4 flex flex-wrap justify-center gap-x-7 gap-y-2">
        {grupos.map((g) => (
          <a key={g.key} href={`#${g.key}`} className="py-1.5 font-serif text-xl text-ink/70 underline decoration-transparent underline-offset-8 transition-colors hover:text-ink hover:decoration-violet">
            {g.titulo}
          </a>
        ))}
      </nav>
      {grupos.map((g) => (
        <section key={g.key} id={g.key}>
          <Reveal>
            <SectionTitle title={g.titulo} subtitle={g.subtitulo} />
          </Reveal>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:gap-4 lg:grid-cols-3">
            {/* cada cartão surge ao entrar na tela; os de uma mesma linha, um pouquinho depois do outro */}
            {CATALOGO.filter((item) => item.grupo === g.key).map((item, i, itens) => (
              <Reveal key={item.key} coluna={i % 3} className={`grid min-w-0 grid-cols-1 ${colunas(i, itens.length)}`}>
                <CatalogoCard item={item} rodape={rodape?.(item)} />
              </Reveal>
            ))}
          </div>
        </section>
      ))}
    </BrilhoDoMouse>
  );
}

/** Cartão que leva ao teste, ou, se ele ainda não está pronto, um bloco parado e apagado. */
function Cartao({ item, className, style, children }: { item: ItemCatalogo; className: string; style?: React.CSSProperties; children: React.ReactNode }) {
  if (item.indisponivel) {
    return (
      <div aria-disabled className={`${className} cursor-not-allowed opacity-45 grayscale-[70%] select-none`} style={style}>
        <span className="absolute right-4 top-4 z-10 rounded-full bg-black/55 px-3 py-1 text-[0.6875rem] font-semibold uppercase tracking-[0.18em] text-white ring-1 ring-white/20 backdrop-blur">
          Em breve
        </span>
        {children}
      </div>
    );
  }
  return (
    <Link href={item.href} className={`cartao-brilho ${className}`} style={{ ...style, "--brilho": item.cor } as React.CSSProperties}>
      {children}
    </Link>
  );
}

export function CatalogoCard({ item, rodape }: { item: ItemCatalogo; rodape?: string }) {
  const footer = (
    <p className="relative mt-5 flex items-center justify-between gap-3 text-sm">
      <span className={item.imagem ? "text-white/70" : "text-mute"}>
        {item.indisponivel ? "Indisponível no momento" : (rodape ?? item.acao ?? (item.href.startsWith("/testes/") ? "Fazer o teste" : `Entrar em ${item.titulo}`))}
      </span>
      {!item.indisponivel && <ArrowRight className="h-4 w-4 flex-none transition-transform group-hover:translate-x-1" style={{ color: item.cor }} />}
    </p>
  );

  // Mundo principal ou teste com capa: cartão com o cenário ao fundo
  if (item.imagem) {
    return (
      <Cartao
        item={item}
        className="dark group relative flex min-h-[17rem] flex-col justify-end overflow-hidden rounded-2xl p-6 text-white"
      >
        {/* sobra em cima e embaixo para a imagem poder andar com a rolagem */}
        <span aria-hidden className="imagem-funda absolute -inset-y-[6%] inset-x-0">
          <Image src={item.imagem} alt="" fill sizes="(min-width: 1024px) 50vw, (min-width: 640px) 50vw, 100vw" className={`object-cover transition-transform duration-700 ${item.indisponivel ? "" : "group-hover:scale-105"}`} />
        </span>
        <div aria-hidden className="absolute inset-0 bg-linear-to-t from-black/90 via-black/40 to-transparent" />
        <p className="relative text-xs font-semibold uppercase tracking-[0.22em]" style={{ color: `color-mix(in srgb, ${item.cor} 55%, white)` }}>
          {item.titulo}
        </p>
        <h3 className="relative mt-1 font-serif text-2xl font-semibold leading-tight">{item.pergunta}</h3>
        {/* no computador, a descrição só abre com o mouse em cima ou com o foco do teclado */}
        <div className="relative grid transition-[grid-template-rows,opacity] duration-500 lg:grid-rows-[0fr] lg:opacity-0 lg:group-hover:grid-rows-[1fr] lg:group-hover:opacity-100 lg:group-focus-visible:grid-rows-[1fr] lg:group-focus-visible:opacity-100">
          <p className="line-clamp-3 min-h-0 overflow-hidden text-sm text-white/80"><span className="block pt-2">{item.descricao}</span></p>
        </div>
        {footer}
      </Cartao>
    );
  }

  return (
    <Cartao
      item={item}
      className={`group relative flex min-h-[17rem] flex-col overflow-hidden rounded-2xl bg-ink/[0.045] p-6 transition-all ${item.indisponivel ? "" : "hover:-translate-y-1"}`}
    >
      <span aria-hidden className="absolute inset-x-0 top-0 h-28 opacity-30 transition-opacity group-hover:opacity-50" style={{ background: `radial-gradient(circle at 25% 0%, ${item.cor}, transparent 70%)` }} />
      <p className="relative mt-4 text-xs font-semibold uppercase tracking-[0.22em]" style={{ color: item.cor }}>
        {item.titulo}
      </p>
      <h3 className="relative mt-1 font-serif text-2xl font-semibold leading-tight text-ink">{item.pergunta}</h3>
      <p className="relative mt-2 flex-1 text-sm text-mute">{item.descricao}</p>
      {footer}
    </Cartao>
  );
}
