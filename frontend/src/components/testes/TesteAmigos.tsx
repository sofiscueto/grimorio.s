"use client";

import { motion } from "framer-motion";
import type { Person } from "@/types";
import { genderize, genderizeAmbos, type Gender } from "@/lib/semideuses";
import { OUTRO, categoriaDe, entreDe, nomeDaEscolha, type Categoria, type TesteDef, type TesteResult } from "@/lib/testes";
import Simbolo, { temPersonagem } from "./Simbolo";
import GradeResultados from "./GradeResultados";
import { useCategoriaComTime } from "@/lib/times";

interface Props {
  def: TesteDef;
  people: Person[];
  results: Record<number, TesteResult>;
  onSelect: (id: number) => void;
}

/** Você e seus amigos lado a lado: quem caiu em cada resultado e o cartão de cada pessoa (como o HogwartsAmigos). */
export default function TesteAmigos({ def, people, results, onSelect }: Props) {
  const done = people.filter((p) => results[p.id]);
  const missing = people.filter((p) => !results[p.id]);
  const membersOf = (key: string) => done.filter((p) => results[p.id].result === key);

  // Poucos resultados possíveis: mostra todos (vazios também). Muitos (ex.: 16 tipos): só os que têm alguém.
  const all: Categoria[] = [...def.categorias, ...(def.especiais ?? [])];
  const possible = def.eixos ? (def.especiais ?? []) : all;
  const groups = possible.length <= 9 ? possible.filter((c) => !def.especiais?.includes(c) || membersOf(c.key).length) : possible.filter((c) => membersOf(c.key).length);

  return (
    <div>
      {groups.length > 0 && (
        <GradeResultados n={groups.length}>
          {groups.map((c) => {
            const members = membersOf(c.key);
            const lit = members.length > 0;
            return (
              <div
                key={c.key}
                className={`relative flex flex-col items-center overflow-hidden rounded-3xl px-4 pb-5 ${temPersonagem(c, 72) ? "pt-10" : "pt-6"} text-center ring-1 transition-colors ${lit ? "bg-surface ring-transparent" : "bg-surface/50 ring-line"}`}
                style={lit ? { boxShadow: `inset 0 0 0 1.5px ${c.color}, 0 20px 40px -28px ${c.color}` } : undefined}
              >
                {lit && <span aria-hidden className="absolute inset-x-0 top-0 h-20 opacity-25" style={{ background: `radial-gradient(circle at 50% 0%, ${c.color}, transparent 70%)` }} />}
                <Simbolo c={c} px={72} className="relative shadow-[0_10px_24px_-10px_rgb(0_0_0/0.8)]" semImagem="nada" />
                <p className="relative mt-2 font-serif text-2xl font-semibold" style={{ color: c.color }}>
                  {c.name}
                </p>
                {c.sub && <p className="relative text-xs text-mute">{genderizeAmbos(c.sub)}</p>}
                <p className="relative mt-3 min-h-[2.5em] text-sm text-ink/90">
                  {lit ? members.map((m) => (c.key === OUTRO && results[m.id].extra?.nome ? `${m.name} (${results[m.id].extra!.nome})` : m.name)).join(", ") : <span className="text-mute">ninguém ainda</span>}
                </p>
              </div>
            );
          })}
        </GradeResultados>
      )}

      <div className="mt-6 flex flex-wrap justify-center gap-3 [&>*]:w-full sm:[&>*]:w-[calc((100%-0.75rem)/2)] lg:[&>*]:w-[calc((100%-1.5rem)/3)]">
        {done.map((p, i) => (
          <CartaoAmigo key={p.id} def={def} p={p} r={results[p.id]} i={i} onSelect={onSelect} />
        ))}
      </div>

      {missing.length > 0 && <p className="mt-5 text-center text-sm text-mute">Ainda não fizeram: {missing.map((p) => p.name).join(", ")}.</p>}
    </div>
  );
}

/** O cartão de uma pessoa que já fez o teste (componente próprio por causa do brasão dos times adicionados). */
function CartaoAmigo({ def, p, r, i, onSelect }: { def: TesteDef; p: Person; r: TesteResult; i: number; onSelect: (id: number) => void }) {
  // time adicionado pelas pessoas: o brasão e a cor dele no lugar de "Outro time"
  const main = useCategoriaComTime(def, categoriaDe(def, r.result), r);
  if (!main) return null;
  const entre = entreDe(def, r);
  const extra = def.par
    ? `${def.par.rotulos[1]}: ${categoriaDe(def, r.second)?.name ?? ""}`
    : def.escolha
    ? main.key === OUTRO ? undefined : main.sub
    : def.eixos
    ? main.sub
    : entre.length > 1
      ? `Entre ${entre.map((c) => c.name).join(" e ")}`
      : r.scores[r.result] != null
        ? `${r.scores[r.result]}%`
        : categoriaDe(def, r.second)?.name;
  return (
    <motion.button
      type="button"
      onClick={() => onSelect(p.id)}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ delay: i * 0.05 }}
      className="group flex items-center gap-4 rounded-2xl bg-surface/70 p-4 text-left ring-1 ring-line transition-all hover:-translate-y-0.5 cursor-pointer"
      style={{ borderLeft: `4px solid ${main.color}` }}
    >
      <span className="flex h-12 w-12 flex-none items-center justify-center rounded-full text-2xl" style={{ background: main.brasao ? "transparent" : `${main.color}1f` }}>
        <Simbolo c={main} px={48} />
      </span>
      <div className="min-w-0 flex-1">
        <p className="font-semibold text-ink">{p.name}</p>
        <p className="font-serif text-lg leading-tight" style={{ color: main.color }}>
          {nomeDaEscolha(main, r)}
        </p>
        {extra && <p className="truncate text-xs text-mute">{genderize(extra, (r.extra?.genero as Gender) ?? "f")}</p>}
      </div>
    </motion.button>
  );
}
