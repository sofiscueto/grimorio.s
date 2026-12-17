"use client";

import { useEffect, useState } from "react";
import { Check, Plus, Search, X } from "lucide-react";
import type { Person, TimeAdicionado } from "@/types";
import * as api from "@/lib/api";
import { OUTRO, type Categoria, type Opcao, type TesteDef } from "@/lib/testes";
import { categoriaDoTime } from "@/lib/times";
import Simbolo from "./Simbolo";
import AdicionarTime, { comparavel } from "./AdicionarTime";

interface Props {
  def: TesteDef;
  person: Person;
  onCancel: () => void;
  onComplete: (chosen: Opcao[]) => void;
}

/** Um item da grade: a categoria e a opção que ela gera ao ser escolhida. */
interface Item {
  c: Categoria;
  opcao: Opcao;
  /** Time adicionado que ainda espera aprovação (só quem adicionou vê). */
  esperando?: boolean;
}

/**
 * Testes de escolha direta (ex.: o time do coração): em vez de perguntas, uma grade com todas as opções.
 * A opção "outro" abre um campo para digitar o nome, que vai no label da opção (calcularEscolha guarda em extra.nome).
 * Nos testes de time (escolha.times), no lugar do "outro" vêm os times adicionados pelas pessoas, uma busca e o
 * cartão "Adicionar time".
 */
export default function TesteEscolha({ def, person, onCancel, onComplete }: Props) {
  const [q] = useState(() => def.montar()[0]);
  const [outro, setOutro] = useState<string | null>(null);
  const nome = outro?.trim() ?? "";
  const esporte = def.escolha?.times;
  const [adicionados, setAdicionados] = useState<TimeAdicionado[]>([]);
  const [busca, setBusca] = useState("");
  const [adicionando, setAdicionando] = useState(false);

  useEffect(() => {
    if (!esporte) return;
    let vivo = true;
    api
      .listarTimes(esporte)
      .then((lista) => vivo && setAdicionados(lista))
      .catch(() => {});
    return () => {
      vivo = false;
    };
  }, [esporte]);

  const opcaoDoTime = (t: TimeAdicionado): Opcao => ({ label: t.nome, pesos: { [OUTRO]: 1 }, extra: { time: String(t.id) } });

  const fixos: Item[] = q.options
    .map((o) => ({ c: def.categorias.find((cat) => o.pesos[cat.key])!, opcao: o }))
    .filter((i) => !(esporte && i.c.key === OUTRO));
  const itens: Item[] = esporte
    ? [...fixos, ...adicionados.map((t) => ({ c: categoriaDoTime(t), opcao: opcaoDoTime(t), esperando: !t.aprovado }))]
    : fixos;
  const termo = comparavel(busca);
  const visiveis = termo ? itens.filter((i) => comparavel(`${i.c.name} ${i.c.sub ?? ""} ${i.c.sigla ?? ""}`).includes(termo)) : itens;

  function escolher(i: Item) {
    if (!esporte && i.c.key === OUTRO) setOutro("");
    else onComplete([i.opcao]);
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

      {esporte && (
        <label className="relative mt-6 block">
          <Search aria-hidden className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-mute" />
          <input
            type="search"
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
            placeholder="Procurar o time"
            aria-label="Procurar o time"
            className="h-11 w-full rounded-full bg-surface pl-11 pr-5 text-ink ring-1 ring-line outline-none focus:ring-2 focus:ring-(--tc)"
          />
        </label>
      )}

      <div className={`${esporte ? "mt-4" : "mt-7"} grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3`}>
        {visiveis.map((i) => {
          const ativo = outro !== null && i.c.key === OUTRO;
          return (
            <button
              key={i.c.key}
              type="button"
              onClick={() => escolher(i)}
              className={`group flex items-center gap-3 rounded-2xl p-3 text-left transition-all cursor-pointer ${
                ativo ? "bg-(--tc)/15 ring-2 ring-(--tc)" : "bg-surface/70 ring-1 ring-line hover:-translate-y-0.5 hover:ring-(--tc)/60"
              }`}
              style={{ borderLeft: `4px solid ${i.c.color}` }}
            >
              <span
                className="flex h-11 w-11 flex-none items-center justify-center rounded-full"
                style={{ background: i.c.brasao ? "transparent" : `${i.c.color}1f` }}
              >
                <Simbolo c={i.c} px={44} />
              </span>
              <span className="min-w-0">
                <span className="block truncate font-semibold text-ink">{i.c.name}</span>
                {i.esperando ? (
                  <span className="block truncate text-xs text-(--tc)">Esperando aprovação</span>
                ) : (
                  i.c.sub && <span className="block truncate text-xs text-mute">{i.c.sub}</span>
                )}
              </span>
            </button>
          );
        })}

        {esporte && !adicionando && (
          <button
            type="button"
            onClick={() => setAdicionando(true)}
            className="flex items-center gap-3 rounded-2xl border-2 border-dashed border-line p-3 text-left transition-all hover:-translate-y-0.5 hover:border-(--tc)/60 cursor-pointer"
          >
            <span className="flex h-11 w-11 flex-none items-center justify-center rounded-full bg-(--tc)/15 text-(--tc)">
              <Plus className="h-5 w-5" />
            </span>
            <span className="min-w-0">
              <span className="block truncate font-semibold text-ink">Adicionar time</span>
              <span className="block truncate text-xs text-mute">O seu não está na lista?</span>
            </span>
          </button>
        )}
      </div>

      {esporte && termo && visiveis.length === 0 && (
        <p className="mt-4 text-center text-sm text-mute">Nenhum time com esse nome. Que tal adicionar?</p>
      )}

      {esporte && adicionando && (
        <AdicionarTime
          esporte={esporte}
          cor={def.cor}
          nomes={itens.map((i) => i.c.name)}
          onCancelar={() => setAdicionando(false)}
          onPronto={(t) => {
            setAdicionados((lista) => [...lista, t]);
            setAdicionando(false);
            onComplete([opcaoDoTime(t)]);
          }}
        />
      )}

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
