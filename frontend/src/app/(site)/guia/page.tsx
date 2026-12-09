import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { POINTS } from "@/lib/astro";
import { CORES, HOUSES, HOUSE_ORDER, WOODS, slug } from "@/lib/hogwarts";
import { PATRONO_FORMAS } from "@/lib/patronos";
import { GODS } from "@/lib/semideuses";
import { SIGNOS } from "@/lib/signos";
import { TESTES_LISTA, resultadosDe } from "@/lib/testes";

export const metadata: Metadata = { title: "Guia" };

/** O guia inteiro numa página: cada mundo com os links para todas as explicações. Aberto a todos. */
export default function GuiaPage() {
  return (
    <main className="sky relative flex-grow overflow-hidden px-5 pb-20 pt-28 text-ink md:px-8 md:pt-32">
      <div className="relative mx-auto max-w-6xl">
        <p className="text-center text-xs font-semibold uppercase tracking-[0.32em] text-violet">Guia do Grimório</p>
        <h1 className="mt-3 text-center font-serif text-5xl font-medium sm:text-6xl">Tudo explicado</h1>
        <p className="mx-auto mt-4 max-w-2xl text-center text-lg text-mute">
          O que é cada signo e posição do mapa, cada casa, varinha e patrono, cada deus e cada resultado de teste. Quem entrou vê também quem da turma tem
          cada coisa.
        </p>

        <div className="mt-12 grid gap-5">
          <Mundo titulo="Astros" cor="#a68cff" href="/astros">
            <Grupo titulo="Signos" href="/astros/signos">
              {SIGNOS.map((s) => (
                <Chip key={s.key} href={`/astros/signos/${s.key}`}>
                  {s.nome}
                </Chip>
              ))}
            </Grupo>
            <Grupo titulo="Posições do mapa" href="/astros/posicoes">
              {POINTS.map((p) => (
                <Chip key={p.key} href={`/astros/posicoes/${p.key}`}>
                  {p.label}
                </Chip>
              ))}
            </Grupo>
          </Mundo>

          <Mundo titulo="Hogwarts" cor="#d9b24a" href="/hogwarts">
            <Grupo titulo="Casas" href="/hogwarts/casas">
              {HOUSE_ORDER.map((h) => (
                <Chip key={h} href={`/hogwarts/casas/${h}`} cor={HOUSES[h].light}>
                  {HOUSES[h].name}
                </Chip>
              ))}
            </Grupo>
            <Grupo titulo="Núcleos" href="/hogwarts/varinhas">
              {CORES.map((c) => (
                <Chip key={c.name} href={`/hogwarts/nucleos/${slug(c.name)}`}>
                  {c.name}
                </Chip>
              ))}
            </Grupo>
            <Grupo titulo="Madeiras" href="/hogwarts/varinhas">
              {WOODS.map((w) => (
                <Chip key={w.name} href={`/hogwarts/varinhas/${slug(w.name)}`}>
                  {w.name}
                </Chip>
              ))}
            </Grupo>
            <Grupo titulo={`Patronos (${PATRONO_FORMAS.length})`} href="/hogwarts/patronos">
              <Chip href="/hogwarts/patronos">Ver todos, com busca</Chip>
            </Grupo>
          </Mundo>

          <Mundo titulo="Meio-Sangue" cor="#e0ab4a" href="/meio-sangue" fonte="font-greek">
            <Grupo titulo="Deuses" href="/meio-sangue/deuses">
              {GODS.map((g) => (
                <Chip key={g.key} href={`/meio-sangue/deuses/${g.key}`}>
                  {g.name}
                </Chip>
              ))}
            </Grupo>
          </Mundo>

          <section id="testes" className="scroll-mt-24">
            <h2 className="mt-6 mb-4 text-center font-serif text-3xl font-semibold text-[#e879b9]">Testes</h2>
            <div className="grid gap-5 md:grid-cols-2">
              {TESTES_LISTA.map((t) => (
                <div id={t.id} key={t.id} className="scroll-mt-24">
                  <Mundo titulo={t.titulo} cor={t.cor} href={`/testes/${t.id}`}>
                    <p className="-mt-2 mb-3 text-sm text-mute">{t.pergunta}</p>
                    <div className="flex flex-wrap gap-2">
                      {resultadosDe(t).map((c) => (
                        <Chip key={c.key} href={`/testes/${t.id}/${c.key}`} cor={c.color}>
                          {c.name}
                        </Chip>
                      ))}
                    </div>
                  </Mundo>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}

function Mundo({ titulo, cor, href, fonte = "font-serif", children }: { titulo: string; cor: string; href: string; fonte?: string; children: ReactNode }) {
  return (
    <section className="h-full rounded-3xl bg-glass p-6 ring-1 ring-glass-line backdrop-blur-xl sm:p-7" style={{ boxShadow: `inset 0 3px 0 ${cor}` }}>
      <div className="mb-4 flex items-baseline justify-between gap-3">
        <h2 className={`${fonte} text-2xl font-semibold`} style={{ color: cor }}>
          {titulo}
        </h2>
        <Link href={href} className="text-sm text-mute hover:text-ink">
          Abrir
        </Link>
      </div>
      <div className="grid gap-4">{children}</div>
    </section>
  );
}

function Grupo({ titulo, href, children }: { titulo: string; href: string; children: ReactNode }) {
  return (
    <div>
      <Link href={href} className="mb-2 inline-block text-xs font-semibold uppercase tracking-[0.2em] text-mute hover:text-ink">
        {titulo}
      </Link>
      <div className="flex flex-wrap gap-2">{children}</div>
    </div>
  );
}

function Chip({ href, cor, children }: { href: string; cor?: string; children: ReactNode }) {
  return (
    <Link
      href={href}
      className="inline-flex items-center gap-2 rounded-full bg-surface/60 px-3.5 py-1.5 text-sm text-ink ring-1 ring-glass-line transition-colors hover:ring-ink/30"
    >
      {cor && <span aria-hidden className="h-2 w-2 rounded-full" style={{ background: cor }} />}
      {children}
    </Link>
  );
}
