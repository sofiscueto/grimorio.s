import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, LogIn } from "lucide-react";
import type { CSSProperties, ReactNode } from "react";
import FicaParaTras from "@/components/FicaParaTras";
import Reveal from "@/components/Reveal";
import Simbolo, { VERSAO_RECORTES } from "@/components/testes/Simbolo";
import { loginHref } from "@/lib/constants";
import { emLinhas, tamanhoGigante } from "@/lib/linhas";
import type { Categoria } from "@/lib/testes";

type Pessoa = { nome: string; detalhe?: string };

export interface FichaProps {
  /** O teste: nome, para onde voltar e o endereço de cada resultado. */
  teste: { titulo: string; href: string; hrefDe: (key: string) => string };
  c: Categoria;
  /** Todos os resultados do teste, na ordem: viram a fileira de baixo do topo e o anterior/próximo. */
  lista: Categoria[];
  /** Os textos já com o gênero ajustado. */
  sub?: string;
  descricao: string;
  fortes: string[];
  desafios: string[];
  diaADia: string;
  historia?: string;
  /** As letras ou eixos do resultado (MBTI, DISC…). */
  eixos?: { titulo: string; itens: string[] };
  /** null = a pessoa não entrou na conta. */
  tiraram: Pessoa[] | null;
  perto: Pessoa[];
}

/**
 * Página de um resultado, no padrão da página inicial: a página toda na cor do resultado, o nome gigante atrás, o
 * personagem grande na frente com a sombra longa no chão (ou o medalhão, quando não há recorte), o que ele tem de
 * forte e de difícil ao lado e, embaixo, todos os resultados do teste para pular de um a outro. Rolando, o topo fica
 * para trás e o resto entra em seções, sem caixas.
 */
export default function FichaResultado(p: FichaProps) {
  const { teste, c, lista } = p;
  const i = lista.findIndex((r) => r.key === c.key);
  const anterior = lista[(i - 1 + lista.length) % lista.length];
  const proximo = lista[(i + 1) % lista.length];
  const linhas = emLinhas(c.name);
  const voltarPara = teste.hrefDe(c.key);
  let n = 0;
  const numero = () => String(++n).padStart(2, "0");

  return (
    <main
      className="tom-do-universo vitrine relative flex-grow overflow-x-clip pb-[var(--esvai)] text-ink [--esvai:10rem]"
      style={{ "--vitrine-cor": c.color } as CSSProperties}
    >
      <FicaParaTras>
        <section className="relative mx-auto max-w-7xl px-5 pt-24 md:px-8 md:pt-28">
          <div className="flex items-center justify-between gap-4 text-sm">
            <Link href={teste.href} className="inline-flex items-center gap-2 text-mute transition-colors hover:text-ink">
              <ArrowLeft className="h-4 w-4" />
              {teste.titulo}
            </Link>
            <span className="tabular-nums tracking-[0.2em] text-mute">
              {String(i + 1).padStart(2, "0")} / {String(lista.length).padStart(2, "0")}
            </span>
          </div>

          <div className="relative mt-4 [container-type:inline-size]">
            {/* o nome, gigante, atrás do personagem; a figura sempre cobre o pé dele na mesma medida */}
            <div className="relative text-center">
              <h1
                className="nome-gigante ficha-nome font-serif font-semibold uppercase leading-[0.86]"
                style={{ fontSize: tamanhoGigante(linhas, "14rem", 150) }}
              >
                {linhas.map((l) => (
                  <span key={l} className="block whitespace-nowrap">
                    {l}
                  </span>
                ))}
              </h1>
            </div>

            <div
              className="relative -mt-[0.45em] grid items-end gap-8 text-[length:var(--nome)] lg:grid-cols-[1fr_minmax(0,1.15fr)_1fr] lg:gap-10"
              style={
                {
                  "--nome": tamanhoGigante(linhas, "14rem", 150),
                } as CSSProperties
              }
            >
              {/* presa ao alto: listas compridas ao lado não empurram a figura para longe do nome */}
              <div className="ficha-surge self-start text-base lg:order-2">
                <Retrato c={c} />
              </div>

              <div className="ficha-lado text-center text-base lg:order-1 lg:pb-10 lg:text-left">
                <p className="cor-do-tom text-xs font-semibold uppercase tracking-[0.28em]">{teste.titulo}</p>
                {p.sub && <p className="mt-3 font-serif text-3xl leading-tight text-ink text-balance sm:text-4xl">{p.sub}</p>}
                <div className="mt-6 flex flex-wrap items-center justify-center gap-4 lg:justify-start">
                  <Link
                    href={teste.href}
                    className="group inline-flex h-12 items-center gap-2 rounded-full bg-ink px-7 text-[0.9375rem] font-semibold text-bg transition-transform hover:-translate-y-0.5"
                  >
                    Fazer o teste
                    <ArrowRight aria-hidden className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>

              <div className="ficha-lado grid gap-7 text-base sm:grid-cols-2 lg:order-3 lg:grid-cols-1 lg:pb-10" style={{ animationDelay: "0.35s" }}>
                <Traços titulo="Pontos fortes" itens={p.fortes} />
                <Traços titulo="Desafios" itens={p.desafios} />
              </div>
            </div>
          </div>
        </section>
      </FicaParaTras>
      {/* fora do que fica para trás: os medalhões continuam nítidos para pular de um resultado a outro */}
      <div className="relative mx-auto max-w-7xl px-5 md:px-8">
        <Fileira lista={lista} atual={c.key} hrefDe={teste.hrefDe} />
      </div>

      <div className="relative mx-auto grid max-w-5xl gap-16 px-5 pt-16 md:gap-20 md:px-8 md:pt-24">
        <Secao numero={numero()} titulo="O que esse resultado quer dizer">
          <p className="font-serif text-2xl leading-snug text-ink text-pretty sm:text-3xl">{p.descricao}</p>
        </Secao>
        <Secao numero={numero()} titulo="No dia a dia">
          <p className="text-lg leading-relaxed text-ink/85">{p.diaADia}</p>
        </Secao>
        {p.historia && (
          <Secao numero={numero()} titulo="Na história">
            <p className="text-lg leading-relaxed text-ink/85">{p.historia}</p>
          </Secao>
        )}
        {p.eixos && (
          <Secao numero={numero()} titulo={p.eixos.titulo}>
            <Traços itens={p.eixos.itens} />
          </Secao>
        )}
        <Secao numero={numero()} titulo="Entre você e seus amigos">
          <Amigos pessoas={p.tiraram} vazio="Ninguém entre você e seus amigos tirou esse resultado ainda." voltarPara={voltarPara} />
          {p.perto.length > 0 && (
            <div className="mt-6">
              <p className="cor-do-tom text-xs font-semibold uppercase tracking-[0.22em]">Ficaram perto</p>
              <div className="mt-3">
                <Amigos pessoas={p.perto} vazio="" voltarPara={voltarPara} />
              </div>
            </div>
          )}
        </Secao>

        {lista.length > 1 && (
          <Reveal>
            <nav aria-label="Outros resultados" className="grid grid-cols-2 gap-4 border-t border-ink/15 pt-8">
              <Vizinho c={anterior} href={teste.hrefDe(anterior.key)} lado="Anterior" />
              <Vizinho c={proximo} href={teste.hrefDe(proximo.key)} lado="Próximo" />
            </nav>
          </Reveal>
        )}
      </div>
    </main>
  );
}

/** O personagem de corpo inteiro com a sombra longa; sem recorte, o medalhão grande sobre a luz da cor; sem imagem, a sigla. */
function Retrato({ c }: { c: Categoria }) {
  if (c.personagem && !c.imagemDepois) {
    const src = c.personagem + VERSAO_RECORTES;
    // quem está deitado ou de lado ganha mais largura, para não ficar menor que os outros
    const escala = c.personagemEscala ?? 1;
    return (
      <div className="relative mx-auto h-[min(58svh,34rem)] w-full max-w-[32rem]">
        <span className="absolute inset-y-0" style={{ width: `${escala * 100}%`, left: `${((1 - escala) / 2) * 100}%` }}>
          <span aria-hidden className="sombra-longa absolute inset-0">
            <Image src={src} alt="" fill sizes="(min-width: 1024px) 680px, 90vw" className="object-contain object-bottom" />
          </span>
          <Image src={src} alt={c.name} fill priority sizes="(min-width: 1024px) 680px, 90vw" quality={90} className="object-contain object-bottom" />
        </span>
      </div>
    );
  }
  if (c.imagemDepois) {
    return (
      <div className="flex justify-center pb-6">
        <Simbolo c={c} px={240} />
      </div>
    );
  }
  if (c.imagem) {
    return (
      <div className="flex flex-col items-center pb-4">
        <span className="relative aspect-square w-[min(70vw,21rem)]">
          <span
            aria-hidden
            className="absolute -inset-[24%] rounded-full"
            style={{
              background: `radial-gradient(closest-side, color-mix(in srgb, ${c.color} 55%, transparent), transparent)`,
            }}
          />
          {c.brasao ? (
            <Image src={c.imagem} alt={c.name} fill priority sizes="336px" className="object-contain drop-shadow-[0_30px_35px_rgb(0_0_0/0.45)]" />
          ) : (
            <span className="absolute inset-0 overflow-hidden rounded-full shadow-[0_40px_60px_-30px_rgb(0_0_0/0.8)]">
              <Image src={c.imagem} alt={c.name} fill priority sizes="336px" quality={90} className="scale-[1.03] object-cover" />
            </span>
          )}
        </span>
        <span aria-hidden className="mt-[6%] h-3 w-[40%] max-w-40 rounded-[50%] bg-black/30 blur-md" />
      </div>
    );
  }
  return (
    <div className="flex justify-center pb-6">
      <span aria-hidden className="font-serif text-[9rem] font-semibold leading-none sm:text-[12rem]" style={{ color: c.color }}>
        {c.sigla ?? c.name.charAt(0)}
      </span>
    </div>
  );
}

/** Lista em linhas finas, sem caixa: cada item separado do outro por um fio. */
function Traços({ titulo, itens }: { titulo?: string; itens: string[] }) {
  return (
    <div>
      {titulo && <p className="cor-do-tom text-xs font-semibold uppercase tracking-[0.24em]">{titulo}</p>}
      <ul className={titulo ? "mt-3" : ""}>
        {itens.map((t) => (
          <li key={t} className="border-t border-ink/12 py-2.5 text-[0.9375rem] leading-snug text-ink/90 first:border-t-0 lg:first:border-t">
            {t}
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Todos os resultados do teste em medalhões pequenos; o atual maior, com o anel na cor dele. Rola de lado. */
function Fileira({ lista, atual, hrefDe }: { lista: Categoria[]; atual: string; hrefDe: (key: string) => string }) {
  if (lista.length < 2) return null;
  return (
    <nav aria-label="Todos os resultados" className="ficha-lado mt-6" style={{ animationDelay: "0.5s" }}>
      <ul className="-mx-5 flex items-end gap-3 overflow-x-auto px-5 pb-3 pt-2 [mask-image:linear-gradient(to_right,transparent,black_1.5rem,black_calc(100%-1.5rem),transparent)] [scrollbar-width:none] sm:justify-center md:-mx-8 md:px-8 [&::-webkit-scrollbar]:hidden">
        {lista.map((r) => {
          const eu = r.key === atual;
          return (
            <li key={r.key} className="flex-none">
              <Link
                href={hrefDe(r.key)}
                aria-current={eu ? "page" : undefined}
                title={r.name}
                className={`group flex flex-col items-center gap-2 transition-opacity ${eu ? "" : "opacity-55 hover:opacity-100"}`}
              >
                <span
                  className={`flex items-center justify-center overflow-hidden rounded-full transition-transform duration-300 group-hover:-translate-y-1 ${eu ? "h-16 w-16" : "h-12 w-12"}`}
                  style={{
                    boxShadow: eu ? `0 0 0 2px var(--bg), 0 0 0 4px ${r.color}` : undefined,
                    background: r.imagem ? undefined : `color-mix(in srgb, ${r.color} 22%, transparent)`,
                  }}
                >
                  {r.imagem ? <Simbolo c={{ ...r, personagem: undefined }} px={eu ? 64 : 48} /> : <Simbolo c={r} px={eu ? 40 : 30} />}
                </span>
                <span className={`max-w-24 truncate text-xs ${eu ? "font-semibold text-ink" : "text-mute"}`}>{r.name}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

/** Uma seção do texto: o número e o título à esquerda, o conteúdo à direita, separados da anterior por um fio. */
function Secao({ numero, titulo, children }: { numero: string; titulo: string; children: ReactNode }) {
  return (
    <Reveal>
      <section className="grid gap-4 border-t border-ink/15 pt-6 md:grid-cols-[13rem_1fr] md:gap-10">
        <header>
          <span className="cor-do-tom font-serif text-5xl font-light leading-none">{numero}</span>
          <h2 className="mt-3 text-xs font-semibold uppercase tracking-[0.24em] text-mute">{titulo}</h2>
        </header>
        <div>{children}</div>
      </section>
    </Reveal>
  );
}

function Amigos({ pessoas, vazio, voltarPara }: { pessoas: Pessoa[] | null; vazio: string; voltarPara: string }) {
  if (pessoas === null) {
    return (
      <div className="flex flex-wrap items-center gap-4">
        <p className="text-lg text-ink/85">Entre na sua conta para ver quem, entre você e seus amigos, tirou esse resultado.</p>
        <Link
          href={loginHref(voltarPara)}
          className="inline-flex h-11 items-center gap-2 rounded-full px-6 text-sm font-semibold text-ink ring-1 ring-ink/25 transition-colors hover:ring-ink"
        >
          <LogIn className="h-4 w-4" />
          Entrar
        </Link>
      </div>
    );
  }
  if (pessoas.length === 0) return <p className="text-lg text-mute">{vazio}</p>;
  return (
    <ul className="flex flex-wrap gap-x-8 gap-y-4">
      {pessoas.map((a, k) => (
        <li key={`${a.nome}-${k}`} className="flex items-center gap-3">
          <span aria-hidden className="cor-do-fundo flex h-11 w-11 items-center justify-center rounded-full font-serif text-lg font-semibold">
            {a.nome.charAt(0).toUpperCase()}
          </span>
          <span>
            <span className="block font-semibold text-ink">{a.nome}</span>
            {a.detalhe && <span className="block text-sm text-mute">{a.detalhe}</span>}
          </span>
        </li>
      ))}
    </ul>
  );
}

function Vizinho({ c, href, lado }: { c: Categoria; href: string; lado: "Anterior" | "Próximo" }) {
  const depois = lado === "Próximo";
  return (
    <Link href={href} className={`group flex items-center gap-4 ${depois ? "flex-row-reverse text-right" : ""}`}>
      <span
        className="flex h-16 w-16 flex-none items-center justify-center overflow-hidden rounded-full transition-transform duration-300 group-hover:scale-105 sm:h-20 sm:w-20"
        style={{
          background: c.imagem ? undefined : `color-mix(in srgb, ${c.color} 22%, transparent)`,
        }}
      >
        {c.imagem ? <Simbolo c={{ ...c, personagem: undefined }} px={80} /> : <Simbolo c={c} px={44} />}
      </span>
      <span className="min-w-0">
        <span className={`flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.22em] text-mute ${depois ? "justify-end" : ""}`}>
          {!depois && <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-1" />}
          {lado}
          {depois && <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />}
        </span>
        <span className="mt-1 block truncate font-serif text-2xl text-ink sm:text-3xl">{c.name}</span>
      </span>
    </Link>
  );
}
