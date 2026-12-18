"use client";

import { pessoaInicial } from "@/lib/pessoas";
import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, Info, LogIn, PencilLine } from "lucide-react";
import type { Person } from "@/types";
import { loginHref, rememberPerson } from "@/lib/constants";
import { AVISO_MISTICO, MISTICOS, type MisticoId } from "@/lib/mistico";
import { arcanoDeNascimento } from "@/lib/mistico/arcano";
import { signoChines, type Animal } from "@/lib/mistico/chines";
import { dataDeNascimento, horaDeNascimento } from "@/lib/mistico/data";
import { buscarAngelical } from "@/lib/mistico/angelicais";
import { buscarHora, destaquesDoNascimento } from "@/lib/mistico/horas";
import { caminhoDeVida, numerosDoNome } from "@/lib/mistico/numerologia";
import PeoplePicker from "../PeoplePicker";
import EmptyCaderno from "../EmptyCaderno";
import FundoCapa from "../FundoCapa";
import { SectionTitle } from "../Ornament";
import Medalhao from "./Medalhao";
import ResultadoMistico from "./ResultadoMistico";

const EASE = [0.22, 1, 0.36, 1] as const;

const field =
  "w-full rounded-xl border border-line bg-bg/70 px-3.5 py-2.5 text-base text-ink outline-none transition-shadow focus:border-violet focus:shadow-[0_0_0_4px_rgb(90_59_194/0.15)]";

interface Props {
  id: MisticoId;
  /** Pessoas do caderno; null = visitante (só a calculadora). */
  people: Person[] | null;
  initialCurrentId: number | null;
  /** Lista de todos os significados (renderizada no servidor). */
  children: React.ReactNode;
}

/** Página de um cálculo do grupo Místico: o resultado de cada pessoa, uma calculadora para qualquer data e os amigos lado a lado. */
export default function MisticoApp({ id, people, initialCurrentId, children }: Props) {
  const def = MISTICOS[id];
  const [currentId, setCurrentId] = useState<number | null>(() => (people ? pessoaInicial(people, initialCurrentId) : null));
  const current = people?.find((p) => p.id === currentId) ?? null;

  function select(pid: number) {
    setCurrentId(pid);
    rememberPerson(pid);
  }

  return (
    <main className="sky relative flex-grow overflow-hidden text-ink" style={{ "--tc": def.cor } as React.CSSProperties}>
      <section className="relative overflow-hidden">
        <FundoCapa capa={def.capa} />
        <div className="dark relative mx-auto flex max-w-5xl flex-col items-center px-5 pb-56 pt-28 text-center md:px-8 md:pt-32">
          <Link href="/testes#mistico" className="inline-flex items-center gap-1.5 text-sm font-semibold text-mute hover:text-ink">
            <ArrowLeft className="h-4 w-4" />
            Místico
          </Link>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease: EASE }}>
            <p className="mt-4 text-xs font-semibold uppercase tracking-[0.3em] text-(--tc)">{def.titulo}</p>
            <h1 className="mt-3 font-serif text-5xl font-medium leading-[1.05] text-ink text-balance sm:text-6xl">{def.pergunta}</h1>
            <p className="mx-auto mt-5 max-w-xl text-lg text-ink/85">{def.descricao}</p>
          </motion.div>
          {people && people.length > 0 && id !== "horas" && (
            <div className="mt-8 flex w-full justify-center">
              <PeoplePicker people={people} currentId={currentId} onSelect={select} layoutId={`mistico-${id}-person`} activeClass="bg-(--tc) ring-1 ring-(--tc)" />
            </div>
          )}
        </div>
      </section>

      <section className="relative -mt-32 px-5 pb-16 md:px-8">
        <div className="mx-auto grid max-w-3xl gap-6">
          {id === "horas" ? (
            <ConsultaHora />
          ) : people ? (
            current ? (
              <CartaoPessoa id={id} person={current} />
            ) : (
              <EmptyCaderno />
            )
          ) : (
            <div className="rounded-[28px] bg-glass p-6 text-center ring-1 ring-glass-line backdrop-blur-xl">
              <p className="text-mute">Entre para ver o resultado de cada pessoa e dos seus amigos lado a lado.</p>
              <Link href={loginHref(`/mistico/${id}`)} className="mt-4 inline-flex h-11 items-center gap-2 rounded-full bg-(--tc) px-6 text-sm font-semibold text-white">
                <LogIn className="h-4 w-4" />
                Entrar
              </Link>
            </div>
          )}
          {id !== "horas" && <Calculadora id={id} />}
          {id === "numerologia" && <ConsultaAngelical />}
        </div>
      </section>

      {people && people.length > 0 && (
        <section className="relative px-5 pb-12 md:px-8">
          <div className="mx-auto max-w-6xl">
            <SectionTitle title="Você e seus amigos" subtitle={id === "horas" ? "Quem nasceu numa data ou hora com números repetidos ou espelhados." : `"${def.titulo}" de cada um, lado a lado.`} accentClass="text-(--tc)" />
            <Amigos id={id} people={people} onSelect={(pid) => {
              select(pid);
              window.scrollTo({ top: 0, behavior: "smooth" });
            }} />
          </div>
        </section>
      )}

      <section id="significados" className="relative scroll-mt-28 px-5 pb-12 md:px-8">
        <div className="mx-auto max-w-5xl">
          <SectionTitle title="Todos os significados" subtitle={id === "arcano" ? "As 22 cartas: clique em uma para ver o que ela quer dizer." : "Os textos foram escritos para o site."} accentClass="text-(--tc)" />
          {children}
        </div>
      </section>

      <p className="relative mx-auto flex max-w-2xl items-start justify-center gap-2 px-5 pb-14 text-center text-xs text-mute">
        <Info className="mt-0.5 h-3.5 w-3.5 flex-none" />
        {AVISO_MISTICO}
      </p>
    </main>
  );
}

/** O resultado da pessoa escolhida, a partir do campo "Nascimento" (e do nome de nascimento). */
function CartaoPessoa({ id, person }: { id: MisticoId; person: Person }) {
  const data = dataDeNascimento(person.birth_info);
  return (
    <motion.div key={person.id} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="rounded-[28px] bg-glass p-6 ring-1 ring-glass-line backdrop-blur-xl sm:p-8">
      <p className="mb-5 text-center text-xs font-semibold uppercase tracking-[0.28em] text-mute">{person.name}</p>
      {data ? (
        <ResultadoMistico id={id} data={data} hora={horaDeNascimento(person.birth_info)} nome={person.birth_name} />
      ) : (
        <SemData person={person} />
      )}
      {data && id === "numerologia" && !person.birth_name && (
        <p className="mt-3 text-center text-sm">
          <Link href="/astros" className="inline-flex items-center gap-1.5 font-semibold text-(--tc) hover:underline">
            <PencilLine className="h-3.5 w-3.5" />
            Colocar o nome completo de nascimento no Astros
          </Link>
        </p>
      )}
    </motion.div>
  );
}

function SemData({ person }: { person: Person }) {
  return (
    <p className="text-center text-mute">
      Não achei a data de nascimento de {person.name}
      {person.birth_info ? ` em "${person.birth_info}"` : ""}. Escreva no formato dd/mm/aaaa em{" "}
      <Link href={person.is_self ? "/configuracoes#dados" : "/astros"} className="font-semibold text-(--tc) hover:underline">
        {person.is_self ? "Configurações › Seus dados" : "Astros › Editar pessoa"}
      </Link>
      .
    </p>
  );
}

/** Calcula para qualquer data (e nome), sem salvar nada. */
function Calculadora({ id }: { id: MisticoId }) {
  const [valor, setValor] = useState("");
  const [nome, setNome] = useState("");
  const data = dataDeNascimento(valor);
  return (
    <div className="rounded-[28px] bg-glass p-6 ring-1 ring-glass-line backdrop-blur-xl sm:p-8">
      <p className="text-center text-xs font-semibold uppercase tracking-[0.25em] text-mute">Calcular para outra data</p>
      <div className={`mx-auto mt-4 grid gap-3 ${id === "numerologia" ? "max-w-2xl sm:grid-cols-[12rem_minmax(0,1fr)]" : "max-w-xs"}`}>
        <label className="grid gap-1.5">
          <span className="text-[0.8125rem] text-mute">Data de nascimento</span>
          <input type="date" min="1900-01-01" max="2100-12-31" value={valor} onChange={(e) => setValor(e.target.value)} className={field} />
        </label>
        {id === "numerologia" && (
          <label className="grid gap-1.5">
            <span className="text-[0.8125rem] text-mute">Nome completo de nascimento (opcional)</span>
            <input value={nome} onChange={(e) => setNome(e.target.value)} maxLength={160} autoComplete="off" className={field} />
          </label>
        )}
      </div>
      {data && (
        <div className="mt-6">
          <ResultadoMistico id={id} data={data} nome={nome} />
        </div>
      )}
    </div>
  );
}

/** Horas iguais: digita uma hora ou data e vê o recado. */
function ConsultaHora() {
  const [texto, setTexto] = useState("");
  const achada = texto.trim() ? buscarHora(texto) : undefined;
  return (
    <div className="rounded-[28px] bg-glass p-6 text-center ring-1 ring-glass-line backdrop-blur-xl sm:p-8">
      <label className="mx-auto grid max-w-xs gap-1.5 text-left">
        <span className="text-[0.8125rem] text-mute">Digite uma hora (11:11) ou data (12/12)</span>
        <input value={texto} onChange={(e) => setTexto(e.target.value)} maxLength={8} inputMode="numeric" placeholder="11:11" autoComplete="off" className={`${field} text-center font-serif text-2xl`} />
      </label>
      {texto.trim() &&
        (achada ? (
          <motion.div key={achada.valor} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="mt-6">
            <p className="font-serif text-5xl font-semibold text-(--tc)">{achada.valor}</p>
            <p className="mx-auto mt-3 max-w-md text-lg text-ink/90">{achada.frase}</p>
          </motion.div>
        ) : (
          <p className="mt-5 text-sm text-mute">Essa não é uma hora ou data repetida ou espelhada. Veja a lista lá embaixo.</p>
        ))}
    </div>
  );
}

/** "Viu um número repetido?": o recado do número angelical digitado (111, 444, 1111…). */
function ConsultaAngelical() {
  const [texto, setTexto] = useState("");
  const achado = texto.trim() ? buscarAngelical(texto) : undefined;
  return (
    <div className="rounded-[28px] bg-glass p-6 text-center ring-1 ring-glass-line backdrop-blur-xl sm:p-8">
      <p className="font-serif text-2xl text-ink">Viu um número repetido?</p>
      <p className="mx-auto mt-1 max-w-md text-sm text-mute">No relógio, na placa do carro, no troco: digite o número e veja o recado.</p>
      <label className="mx-auto mt-4 grid max-w-xs gap-1.5 text-left">
        <span className="text-[0.8125rem] text-mute">Número (444, 777, 1111…)</span>
        <input value={texto} onChange={(e) => setTexto(e.target.value)} maxLength={8} inputMode="numeric" placeholder="444" autoComplete="off" className={`${field} text-center font-serif text-2xl`} />
      </label>
      {texto.trim() &&
        (achado ? (
          <motion.div key={achado.numero} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="mt-6">
            <p className="font-serif text-5xl font-semibold tabular-nums text-(--tc)">{achado.numero}</p>
            <p className="mt-2 font-serif text-2xl text-ink">{achado.titulo}</p>
            <p className="mx-auto mt-3 max-w-md text-lg text-ink/90">{achado.texto}</p>
          </motion.div>
        ) : (
          <p className="mt-5 text-sm text-mute">Esse número não está na lista de números angelicais. Veja todos lá embaixo.</p>
        ))}
    </div>
  );
}

/** Uma linha curta com o resultado de cada pessoa, para a lista de amigos. */
function resumo(id: MisticoId, p: Person): { titulo: string; sub?: string; cor?: string; animal?: Animal } | null {
  const data = dataDeNascimento(p.birth_info);
  if (!data) return null;
  if (id === "arcano") {
    const { carta } = arcanoDeNascimento(data);
    return { titulo: carta.name, sub: carta.sub, cor: carta.color };
  }
  if (id === "numerologia") {
    const n = numerosDoNome(p.birth_name);
    return { titulo: `Caminho ${caminhoDeVida(data).numero}`, sub: n ? `Expressão ${n.expressao} · Alma ${n.alma} · Personalidade ${n.personalidade}` : "sem o nome de nascimento" };
  }
  if (id === "chines") {
    const s = signoChines(data);
    return { titulo: s.nome, sub: `Ano lunar de ${s.anoLunar}`, cor: s.animal.color, animal: s.animal };
  }
  const d = destaquesDoNascimento(data, horaDeNascimento(p.birth_info));
  return d.length ? { titulo: d[0].titulo, sub: d.slice(1).map((x) => x.titulo).join(" · ") || undefined } : null;
}

function Amigos({ id, people, onSelect }: { id: MisticoId; people: Person[]; onSelect: (id: number) => void }) {
  const linhas = people.map((p) => ({ p, r: resumo(id, p) }));
  const com = linhas.filter((l) => l.r);
  const sem = linhas.filter((l) => !l.r).map((l) => l.p.name);
  return (
    <div>
      {com.length > 0 && (
        <div className="flex flex-wrap justify-center gap-3 [&>*]:w-full sm:[&>*]:w-[calc((100%-0.75rem)/2)] lg:[&>*]:w-[calc((100%-1.5rem)/3)]">
          {com.map(({ p, r }) => (
            <button
              key={p.id}
              type="button"
              onClick={() => onSelect(p.id)}
              className="flex items-center gap-3 rounded-2xl bg-surface/70 p-4 text-left ring-1 ring-line transition-all hover:-translate-y-0.5 cursor-pointer"
              style={{ borderLeft: `4px solid ${r!.cor ?? "var(--tc)"}` }}
            >
              {r!.animal && <Medalhao de={r!.animal} px={52} />}
              <span className="flex min-w-0 flex-1 flex-col">
                <span className="font-semibold text-ink">{p.name}</span>
                <span className="font-serif text-lg leading-tight" style={{ color: r!.cor ?? "var(--tc)" }}>
                  {r!.titulo}
                </span>
                {r!.sub && <span className="truncate text-xs text-mute">{r!.sub}</span>}
              </span>
            </button>
          ))}
        </div>
      )}
      {sem.length > 0 && (
        <p className="mt-5 text-center text-sm text-mute">
          {id === "horas" ? "Sem números especiais (ou sem data):" : "Sem data de nascimento no formato dd/mm/aaaa:"} {sem.join(", ")}.
        </p>
      )}
    </div>
  );
}
