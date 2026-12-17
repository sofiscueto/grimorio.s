"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Loader2, RotateCcw, Trash2, TriangleAlert } from "lucide-react";
import type { Person } from "@/types";
import { genderize, type Gender } from "@/lib/semideuses";
import { categoriaDe, entreDe, hrefTeste, nomeDaEscolha, polosDoResultado, type Categoria, type TesteDef, type TesteResult } from "@/lib/testes";
import { useCategoriaComTime } from "@/lib/times";
import Simbolo, { temPersonagem } from "./Simbolo";

const EASE = [0.22, 1, 0.36, 1] as const;

interface Props {
  def: TesteDef;
  person: Person;
  result: TesteResult;
  /** Sem isso (perfil de um amigo), não aparece o botão de refazer. */
  onRetake?: () => void;
  onRemove?: () => void;
  /** Resultado ainda não salvo (o salvamento falhou): mostra o aviso e o botão de tentar de novo. */
  unsaved?: { saving: boolean; retry: () => void };
}

/** Resultado de qualquer teste: a categoria vencedora, o segundo lugar e as porcentagens. */
export default function TesteResultado({ def, person, result, onRetake, onRemove, unsaved }: Props) {
  // time adicionado pelas pessoas: o brasão, a cor e a cidade dele no lugar de "Outro time"
  const main = useCategoriaComTime(def, categoriaDe(def, result.result), result);
  const second = categoriaDe(def, result.second);
  const entre = entreDe(def, result);
  // testes de perfil: o terceiro mais parecido, pela % (sem o 1º e o 2º)
  const terceiro = def.tresMelhores
    ? categoriaDe(
        def,
        Object.entries(result.scores)
          .filter(([k]) => k !== result.result && k !== result.second)
          .sort((a, b) => b[1] - a[1])[0]?.[0],
      )
    : undefined;
  const polos = def.eixos ? polosDoResultado(def, result.result) : [];
  const isEspecial = !!def.especiais?.some((c) => c.key === result.result);
  const gender = (result.extra?.genero as Gender | undefined) ?? "f";
  const g = (text: string) => genderize(text, gender);
  if (!main) return null;
  const escolha = !!def.escolha;
  const nome = nomeDaEscolha(main, result);

  const ranquear = (lista: Categoria[]) => lista.map((c) => ({ c, pct: result.scores[c.key] ?? 0 })).sort((a, b) => b.pct - a.pct);
  // Testes de dois resultados (Red flag e green flag): uma lista de barras para cada resultado
  const listas = def.par
    ? def.par.grupos.map((keys, i) => ({ titulo: def.par!.rotulos[i], itens: ranquear(def.categorias.filter((c) => keys.includes(c.key))) }))
    : // testes de perfil têm centenas de resultados: só os 10 mais parecidos
      [{ titulo: undefined, itens: def.tresMelhores ? ranquear(def.categorias).slice(0, 10) : ranquear(def.categorias) }];

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: EASE }}
      className={escolha ? "mx-auto grid max-w-xl gap-5" : "grid gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]"}
    >
      {/* Quem a pessoa é neste teste */}
      <div
        className="relative overflow-hidden rounded-[28px] bg-glass p-8 text-center ring-1 ring-glass-line backdrop-blur-xl"
        style={{ boxShadow: `0 50px 100px -60px ${main.color}` }}
      >
        <div aria-hidden className="absolute inset-0" style={{ background: `radial-gradient(circle at 50% 22%, ${main.color}33, transparent 60%)` }} />
        <motion.div
          initial={{ scale: 0.4, opacity: 0, rotate: -10 }}
          animate={{ scale: 1, opacity: 1, rotate: 0 }}
          transition={{ type: "spring", stiffness: 140, damping: 12 }}
          className={
            temPersonagem(main, 112)
              ? "relative mx-auto mt-10 flex justify-center"
              : "relative mx-auto mt-4 flex h-28 w-28 items-center justify-center rounded-full text-6xl"
          }
          style={temPersonagem(main, 112) || main.brasao ? undefined : { background: `${main.color}22`, boxShadow: `inset 0 0 0 2px ${main.color}66` }}
        >
          <Simbolo c={main} px={112} className="animate-bob motion-reduce:animate-none" />
        </motion.div>
        <p className="relative mt-5 text-xs font-semibold uppercase tracking-[0.28em] text-mute">
          {person.name} · {def.par ? def.par.rotulos[0] : def.titulo}
        </p>
        <h3 className="relative mt-2 font-serif text-5xl font-semibold" style={{ color: main.color }}>
          {nome}
        </h3>
        {main.sub && <p className="relative mt-1 font-serif text-xl italic text-ink/80">{g(main.sub)}</p>}
        <p className="relative mx-auto mt-4 max-w-md text-ink/85">{g(main.description)}</p>
        {!escolha && (
        <Link href={hrefTeste(def.id, main.key)} className="relative mt-3 inline-flex items-center gap-1.5 text-sm font-semibold hover:underline" style={{ color: main.color }}>
          Tudo sobre {main.name}: fortes, desafios e quem dos seus amigos tirou
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
        )}
        {def.par && second ? (
          <div className="relative mx-auto mt-6 max-w-md border-t border-glass-line pt-5">
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-mute">{def.par.rotulos[1]}</p>
            <p className="mt-1 font-serif text-3xl font-semibold" style={{ color: second.color }}>
              {second.name}
            </p>
            <p className="mt-2 text-sm text-ink/85">{g(second.description)}</p>
            <Link href={hrefTeste(def.id, second.key)} className="mt-2 inline-flex items-center gap-1.5 text-sm font-semibold hover:underline" style={{ color: second.color }}>
              Tudo sobre {second.name}
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        ) : entre.length > 1 ? (
          <p className="relative mt-4 text-sm text-mute">
            Entre{" "}
            {entre.map((c, i) => (
              <span key={c.key}>
                {i > 0 && " e "}
                <span className="font-semibold" style={{ color: c.color }}>
                  {c.name}
                </span>
              </span>
            ))}
          </p>
        ) : def.tresMelhores && second ? (
          <p className="relative mt-4 text-sm text-mute">
            Também combina com{" "}
            {[second, terceiro].filter((c): c is Categoria => !!c).map((c, i) => (
              <span key={c.key}>
                {i > 0 && " e "}
                <Link href={hrefTeste(def.id, c.key)} className="font-semibold hover:underline" style={{ color: c.color }}>
                  {c.name}
                </Link>
              </span>
            ))}
          </p>
        ) : second && !escolha && (
          <p className="relative mt-4 text-sm text-mute">
            {def.eixos ? "Tipo vizinho" : isEspecial ? "O mais forte" : "Em segundo lugar"}:{" "}
            <span className="font-semibold" style={{ color: second.color }}>
              {second.name}
            </span>
            {def.eixos && second.sub ? ` (${g(second.sub)})` : ""}
          </p>
        )}

        {unsaved && (
          <div className="relative mt-5 flex flex-col items-center gap-2">
            <p className="inline-flex items-center gap-2 text-sm font-semibold text-coral">
              <TriangleAlert className="h-4 w-4" />
              Este resultado ainda não foi salvo.
            </p>
            <button
              type="button"
              onClick={unsaved.retry}
              disabled={unsaved.saving}
              className="inline-flex h-9 items-center gap-2 rounded-full bg-surface px-4 text-sm font-semibold text-ink ring-1 ring-line hover:ring-ink/30 disabled:opacity-60 cursor-pointer"
            >
              {unsaved.saving ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <RotateCcw className="h-3.5 w-3.5" />}
              Tentar salvar de novo
            </button>
          </div>
        )}

        {(onRetake || onRemove) && (
        <div className="relative mt-7 flex flex-wrap justify-center gap-2">
          {onRetake && (
          <button
            type="button"
            onClick={onRetake}
            className="inline-flex h-10 items-center gap-2 rounded-full px-5 text-sm font-semibold text-white transition-transform hover:-translate-y-0.5 cursor-pointer"
            style={{ background: def.cor }}
          >
            <RotateCcw className="h-4 w-4" />
            {def.escolha?.refazer ?? "Refazer o teste"}
          </button>
          )}
          {onRemove && (
            <button
              type="button"
              onClick={onRemove}
              className="inline-flex h-10 items-center gap-2 rounded-full px-4 text-sm font-semibold text-mute ring-1 ring-line hover:text-coral hover:ring-coral/50 cursor-pointer"
            >
              <Trash2 className="h-4 w-4" />
              Apagar
            </button>
          )}
        </div>
        )}
      </div>

      {/* Porcentagens */}
      {!escolha && (
      <div className="rounded-[28px] bg-glass p-6 ring-1 ring-glass-line backdrop-blur-xl sm:p-8">
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-mute">{def.eixos ? `Os ${NUMEROS[def.eixos.length] ?? def.eixos.length} eixos` : def.tresMelhores ? "Os 10 mais parecidos com você" : "Como ficou cada um"}</p>
        {def.eixos ? (
          <div className="mt-6 grid gap-6">
            {def.eixos.map(([a, b], i) => {
              // eixo com meio-termo (Alinhamento): quem caiu no meio vê o meio, não o lado mais forte
              const meio = def.meios?.[i] && polos[i]?.key === def.meios[i] ? polos[i] : undefined;
              return <Eixo key={a} a={categoriaDe(def, a)!} b={categoriaDe(def, b)!} meio={meio} pctA={result.scores[a] ?? 50} delay={i * 0.08} g={g} />;
            })}
          </div>
        ) : (
          listas.map(({ titulo, itens }) => {
            const best = itens[0]?.pct || 1;
            return (
              <div key={titulo ?? "todas"}>
                {titulo && <p className="mt-6 text-sm font-semibold text-ink first:mt-5">{titulo}</p>}
                <ul className="mt-5 grid gap-3.5">
                  {itens.map(({ c, pct }, i) => (
                    <li key={c.key}>
                      <div className="flex items-baseline justify-between gap-3 text-sm">
                        <span className={`font-semibold ${c.key === result.result || (def.par && c.key === result.second) ? "text-ink" : "text-ink/80"}`}>
                          {c.name}
                        </span>
                        <span className="tabular-nums text-mute">{pct}%</span>
                      </div>
                      <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-surface-2">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${(pct / best) * 100}%` }}
                          transition={{ duration: 0.9, delay: 0.2 + i * 0.06, ease: EASE }}
                          className="h-full rounded-full"
                          style={{ background: c.color }}
                        />
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })
        )}
      </div>
      )}
    </motion.div>
  );
}

const NUMEROS: Record<number, string> = { 2: "dois", 3: "três", 4: "quatro" };

/** Barra de um eixo com dois polos (ex.: Extroversão × Introversão). Com `meio`, a pessoa ficou no meio-termo do eixo. */
function Eixo({ a, b, meio, pctA, delay, g }: { a: Categoria; b: Categoria; meio?: Categoria; pctA: number; delay: number; g: (t: string) => string }) {
  const winner = meio ?? (pctA >= 50 ? a : b);
  const ladoA = !meio && pctA >= 50, ladoB = !meio && pctA < 50;
  return (
    <div>
      <div className="flex items-baseline justify-between gap-3 text-sm">
        <span className={ladoA ? "font-semibold text-ink" : "text-mute"}>
          <span className="font-serif text-lg font-semibold" style={{ color: a.color }}>{a.sigla ?? a.key}</span> {a.name} · {pctA}%
        </span>
        {meio && <span className="font-semibold text-ink">{meio.name}</span>}
        <span className={ladoB ? "font-semibold text-ink" : "text-mute"}>
          {100 - pctA}% · {b.name} <span className="font-serif text-lg font-semibold" style={{ color: b.color }}>{b.sigla ?? b.key}</span>
        </span>
      </div>
      <div className="relative mt-1.5 flex h-2.5 overflow-hidden rounded-full bg-surface-2">
        <motion.div initial={{ width: "50%" }} animate={{ width: `${pctA}%` }} transition={{ duration: 0.9, delay: 0.2 + delay, ease: EASE }} style={{ background: a.color }} />
        <div className="flex-1" style={{ background: b.color }} />
        <span aria-hidden className="absolute inset-y-0 left-1/2 w-0.5 -translate-x-1/2 bg-bg/80" />
      </div>
      <p className="mt-1.5 text-xs text-mute">{g(winner.description)}</p>
    </div>
  );
}
