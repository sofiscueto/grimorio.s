"use client";

import { useState } from "react";
import { Check, X } from "lucide-react";
import type { Person } from "@/types";
import { OUTRO, type Opcao, type TesteDef } from "@/lib/testes";
import Simbolo from "./Simbolo";

interface Props {
  def: TesteDef;
  person: Person;
  onCancel: () => void;
  onComplete: (chosen: Opcao[]) => void;
}

/**
 * Testes de escolha direta (ex.: o time do coração): em vez de perguntas, uma grade com todas as opções.
 * A opção "outro" abre um campo para digitar o nome, que vai no label da opção (calcularEscolha guarda em extra.nome).
 */
export default function TesteEscolha({ def, person, onCancel, onComplete }: Props) {
  const [q] = useState(() => def.montar()[0]);
  const [outro, setOutro] = useState<string | null>(null);
  const nome = outro?.trim() ?? "";

  function escolher(o: Opcao) {
    if (o.pesos[OUTRO]) setOutro("");
    else onComplete([o]);
  }

  return (
    <div
      className="relative overflow-hidden rounded-[28px] bg-glass p-6 sm:p-10 ring-1 ring-glass-line backdrop-blur-xl shadow-[0_40px_90px_-50px_rgb(0_0_0/0.7)]"
      style={{ "--tc": def.cor } as React.CSSProperties}
    >
      <div className="flex items-center justify-between gap-3">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-(--tc)">{def.titulo}</p>
        <button
          type="button"
          onClick={onCancel}
          aria-label="Fechar"
          title="Fechar"
          className="flex h-9 w-9 items-center justify-center rounded-full text-mute hover:bg-surface-2 cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
      <h3 className="mt-6 font-serif text-2xl sm:text-3xl leading-snug text-ink text-balance">
        {person.name}, {q.text.charAt(0).toLowerCase() + q.text.slice(1)}
      </h3>

      <div className="mt-7 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
        {q.options.map((o) => {
          const c = def.categorias.find((cat) => o.pesos[cat.key])!;
          const ativo = outro !== null && c.key === OUTRO;
          return (
            <button
              key={c.key}
              type="button"
              onClick={() => escolher(o)}
              className={`group flex items-center gap-3 rounded-2xl p-3 text-left transition-all cursor-pointer ${
                ativo ? "bg-(--tc)/15 ring-2 ring-(--tc)" : "bg-surface/70 ring-1 ring-line hover:-translate-y-0.5 hover:ring-(--tc)/60"
              }`}
              style={{ borderLeft: `4px solid ${c.color}` }}
            >
              <span className="flex h-11 w-11 flex-none items-center justify-center rounded-full" style={{ background: `${c.color}1f` }}>
                <Simbolo c={c} px={44} />
              </span>
              <span className="min-w-0">
                <span className="block truncate font-semibold text-ink">{c.name}</span>
                {c.sub && <span className="block truncate text-xs text-mute">{c.sub}</span>}
              </span>
            </button>
          );
        })}
      </div>

      {outro !== null && (
        <form
          className="mt-5 flex flex-col gap-2 sm:flex-row"
          onSubmit={(e) => {
            e.preventDefault();
            const o = q.options.find((op) => op.pesos[OUTRO]);
            if (o && nome) onComplete([{ ...o, label: nome }]);
          }}
        >
          <input
            autoFocus
            value={outro}
            onChange={(e) => setOutro(e.target.value)}
            maxLength={60}
            placeholder="Qual é o time?"
            aria-label="Nome do time"
            className="h-11 flex-1 rounded-full bg-surface px-5 text-ink ring-1 ring-line outline-none focus:ring-2 focus:ring-(--tc)"
          />
          <button
            type="submit"
            disabled={!nome}
            className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-(--tc) px-6 text-sm font-semibold text-white disabled:opacity-50 cursor-pointer"
          >
            <Check className="h-4 w-4" />
            Pronto
          </button>
        </form>
      )}
    </div>
  );
}
