"use client";

import AindaNaoFez from "../AindaNaoFez";
import { ehAmigo, pessoaInicial } from "@/lib/pessoas";
import { useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Info } from "lucide-react";
import type { Person, QuizResult } from "@/types";
import * as api from "@/lib/api";
import { rememberPerson } from "@/lib/constants";
import type { Gender } from "@/lib/semideuses";
import { AVISO_FA, TESTES, categoriaDe, voltarDoTeste, nomeDaEscolha, type Opcao, type TesteId, type TesteResult } from "@/lib/testes";
import { apagarRascunhos, rascunhoTeste } from "@/lib/rascunhos";
import PeoplePicker from "../PeoplePicker";
import EmptyCaderno from "../EmptyCaderno";
import { errorText, useFeedback } from "../Feedback";
import { SectionTitle } from "../Ornament";
import TesteRunner from "./TesteRunner";
import TesteEscolha from "./TesteEscolha";
import TesteResultado from "./TesteResultado";
import TesteAmigos from "./TesteAmigos";
import TesteFundo, { temCapa } from "./TesteFundo";
import Simbolo from "./Simbolo";
import ResultadosGuia from "./ResultadosGuia";

const EASE = [0.22, 1, 0.36, 1] as const;

interface Props {
  /** Só o id: as definições (com funções) ficam no cliente, em lib/testes. */
  testeId: TesteId;
  people: Person[];
  initialResults: QuizResult<TesteResult>[];
  initialCurrentId: number | null;
}

/** Página de um teste: escolhe a pessoa (como no MeioApp), faz o teste, mostra o resultado e os amigos. */
export default function TesteApp({ testeId, people, initialResults, initialCurrentId }: Props) {
  const def = TESTES[testeId];
  const [results, setResults] = useState<Record<number, TesteResult>>(() => Object.fromEntries(initialResults.map((r) => [r.person_id, r.result])));
  const [currentId, setCurrentId] = useState<number | null>(() => pessoaInicial(people, initialCurrentId));
  const [testing, setTesting] = useState(false);
  /** Resultado que terminou mas não foi salvo (erro de rede): fica na tela para tentar de novo. */
  const [pending, setPending] = useState<{ personId: number; result: TesteResult } | null>(null);
  const [saving, setSaving] = useState(false);
  const { toast, confirm } = useFeedback();
  /** O último resultado de cada pessoa, mesmo depois de apagado: para saber que ela está refazendo e avisar se der o mesmo. */
  const anteriores = useRef<Record<number, string>>({});
  const [refeitos, setRefeitos] = useState<Set<number>>(new Set());

  const current = people.find((p) => p.id === currentId) ?? null;
  const unsaved = current && pending?.personId === current.id ? pending.result : undefined;
  const result = unsaved ?? (current ? results[current.id] : undefined);
  const amigo = ehAmigo(current);

  function select(id: number) {
    setCurrentId(id);
    setTesting(false);
    rememberPerson(id);
  }

  async function save(personId: number, r: TesteResult) {
    setSaving(true);
    try {
      const saved = await api.saveQuizResult(personId, def.id, r);
      setResults((all) => ({ ...all, [personId]: saved.result }));
      setPending(null);
      const name = people.find((p) => p.id === personId)?.name ?? "";
      const cat = categoriaDe(def, r.result);
      const igual = !def.escolha && anteriores.current[personId] === r.result;
      toast("magic", `${name}: ${cat ? nomeDaEscolha(cat, r) : r.result}`, igual ? "Deu o mesmo de novo: as respostas continuam apontando para ele." : "O resultado ficou guardado no caderno.");
    } catch (error) {
      setPending({ personId, result: r });
      toast("error", "Não deu para salvar o resultado", errorText(error));
    } finally {
      setSaving(false);
    }
  }

  /** Abre o teste; com resultado (ou apagado há pouco), a pessoa está refazendo. */
  function comecar() {
    if (current && result) anteriores.current[current.id] = result.result;
    if (current && anteriores.current[current.id]) setRefeitos((s) => new Set(s).add(current.id));
    setTesting(true);
  }

  function finish(chosen: Opcao[], gender?: Gender) {
    if (!current) return;
    setTesting(false);
    void save(current.id, def.calcular(chosen, gender));
    window.scrollTo({ top: (document.getElementById("teste")?.offsetTop ?? 0) - 90, behavior: "smooth" });
  }

  async function remove() {
    if (!current) return;
    const ok = await confirm({
      title: `Apagar o resultado de ${current.name}?`,
      description: `O resultado de "${def.titulo}" dessa pessoa sai do caderno. Dá para refazer o teste depois.`,
      confirmLabel: "Apagar",
      tone: "danger",
    });
    if (!ok) return;
    try {
      await api.deleteQuizResult(current.id, def.id);
      apagarRascunhos(rascunhoTeste(def.id, current.id));
      if (result) anteriores.current[current.id] = result.result;
      setResults((all) => {
        const next = { ...all };
        delete next[current.id];
        return next;
      });
      toast("success", "Resultado apagado");
    } catch (error) {
      toast("error", "Não deu para apagar", errorText(error));
    }
  }

  return (
    <main className="sky relative flex-grow overflow-hidden text-ink" style={{ "--tc": def.cor } as React.CSSProperties}>
      {/* Topo: título do teste e as pessoas */}
      <section className="relative overflow-hidden">
        <TesteFundo def={def} />
        <div className={`relative mx-auto flex max-w-5xl flex-col items-center px-5 pt-28 text-center md:px-8 md:pt-32 ${temCapa(def) ? "dark pb-56" : "pb-40"}`}>
          <Link href={voltarDoTeste(def.id).href} className="inline-flex items-center gap-1.5 text-sm font-semibold text-mute hover:text-ink">
            <ArrowLeft className="h-4 w-4" />
            {voltarDoTeste(def.id).texto}
          </Link>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease: EASE }}>
            <p className="mt-4 text-xs font-semibold uppercase tracking-[0.3em] text-(--tc)">{def.titulo}</p>
            <h1 className="mt-3 font-serif text-5xl font-medium leading-[1.05] text-ink text-balance sm:text-6xl">{def.pergunta}</h1>
            <p className="mx-auto mt-5 max-w-xl text-lg text-mute">{def.descricao}</p>
          </motion.div>

          <div className="mt-8 flex w-full justify-center">
            <PeoplePicker
              people={people}
              currentId={currentId}
              onSelect={select}
              layoutId={`teste-${def.id}-person`}
              activeClass="bg-(--tc) ring-1 ring-(--tc)"
              badge={(p) => {
                const c = categoriaDe(def, results[p.id]?.result);
                if (!c) return null;
                // a ilustração do resultado; sem ela, um ponto na cor do resultado
                return c.imagem ? (
                  <span aria-label={c.name}>
                    <Simbolo c={c} px={20} />
                  </span>
                ) : (
                  <span aria-label={c.name} className="block h-2.5 w-2.5 rounded-full" style={{ background: c.color }} />
                );
              }}
            />
          </div>
        </div>
      </section>

      <section id="teste" className="relative -mt-24 px-5 md:px-8 pb-16">
        <div className="mx-auto max-w-6xl">
          {current ? (
            <AnimatePresence mode="wait">
              {testing ? (
                <motion.div key="teste" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="mx-auto max-w-3xl">
                  {def.escolha ? (
                    <TesteEscolha key={current.id} def={def} person={current} onCancel={() => setTesting(false)} onComplete={finish} />
                  ) : (
                    <TesteRunner key={current.id} def={def} person={current} refazendo={refeitos.has(current.id)} onCancel={() => setTesting(false)} onComplete={finish} />
                  )}
                </motion.div>
              ) : result ? (
                <TesteResultado
                  key={`r-${current.id}`}
                  def={def}
                  person={current}
                  result={result}
                  onRetake={amigo ? undefined : comecar}
                  onRemove={unsaved || amigo ? undefined : remove}
                  unsaved={unsaved ? { saving, retry: () => save(current.id, unsaved) } : undefined}
                />
              ) : amigo ? (
                <AindaNaoFez person={current} />
              ) : (
                <motion.div
                  key={`vazio-${current.id}`}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="mx-auto max-w-3xl rounded-[28px] bg-glass px-6 py-10 text-center ring-1 ring-glass-line backdrop-blur-xl shadow-[0_40px_90px_-50px_rgb(0_0_0/0.8)] sm:px-16"
                >
                  <h2 className="font-serif text-3xl text-ink sm:text-4xl">
                    E {current.name}, {def.pergunta.charAt(0).toLowerCase() + def.pergunta.slice(1)}
                  </h2>
                  {!def.escolha && <p className="mx-auto mt-3 max-w-md text-mute">Dá para pausar no meio: o progresso fica salvo neste aparelho.</p>}
                  <button
                    type="button"
                    onClick={comecar}
                    className="group mt-7 inline-flex h-12 items-center gap-2 rounded-full bg-(--tc) px-8 text-[0.9375rem] font-semibold text-white shadow-[0_10px_30px_-10px_var(--tc)] transition-transform hover:-translate-y-0.5 cursor-pointer"
                  >
                    {def.escolha?.botao ?? "Começar o teste"}
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          ) : (
            <EmptyCaderno />
          )}
        </div>
      </section>

      <section className="relative px-5 md:px-8 pb-12">
        <div className="mx-auto max-w-6xl">
          <SectionTitle title="Você e seus amigos" subtitle={`O resultado de cada um em "${def.titulo}".`} accentClass="text-(--tc)" />
          <TesteAmigos
            def={def}
            people={people}
            results={results}
            onSelect={(id) => {
              select(id);
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
          />
        </div>
      </section>

      {!def.escolha && (
      <section className="relative px-5 md:px-8 pb-12">
        <div className="mx-auto max-w-5xl">
          <SectionTitle title="Todos os resultados" subtitle="Clique em um para ver o que ele quer dizer e quem, entre você e seus amigos, tirou." accentClass="text-(--tc)" />
          <ResultadosGuia def={def} />
        </div>
      </section>
      )}

      <p className="relative mx-auto flex max-w-2xl items-start justify-center gap-2 px-5 pb-14 text-center text-xs text-mute">
        <Info className="mt-0.5 h-3.5 w-3.5 flex-none" />
        {AVISO_FA} {def.aviso}
      </p>
    </main>
  );
}
