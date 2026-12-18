"use client";

import AindaNaoFez from "../AindaNaoFez";
import { ehAmigo, pessoaInicial } from "@/lib/pessoas";
import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Target } from "lucide-react";
import type { Person, QuizResult } from "@/types";
import * as api from "@/lib/api";
import { rememberPerson } from "@/lib/constants";
import { GOD_BY_KEY, GODS, SCORED_GODS, type GodKey } from "@/lib/semideuses";
import { apagarRascunhos, rascunhoMeio } from "@/lib/rascunhos";
import PeoplePicker from "../PeoplePicker";
import EmptyCaderno from "../EmptyCaderno";
import { errorText, useFeedback } from "../Feedback";
import ClaimCard from "./ClaimCard";
import GodIcon, { GodMedalhao, godImage } from "./GodIcon";
import HeroBackground from "../HeroBackground";
import SemideusTest, { type SemideusResult } from "./SemideusTest";

const EASE = [0.22, 1, 0.36, 1] as const;

interface Props {
  people: Person[];
  initialResults: QuizResult<SemideusResult>[];
  initialCurrentId: number | null;
}

/** Título com linhas finas dos dois lados, em letras gregas espaçadas. */
function Eyebrow({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <p className={`flex items-center justify-center gap-4 font-greek text-xs font-semibold uppercase tracking-[0.32em] text-bronze ${className}`}>
      <span className="h-px w-12 bg-linear-to-r from-transparent to-current opacity-70 sm:w-20" />
      {children}
      <span className="h-px w-12 bg-linear-to-l from-transparent to-current opacity-70 sm:w-20" />
    </p>
  );
}

export default function MeioApp({ people, initialResults, initialCurrentId }: Props) {
  const [results, setResults] = useState<Record<number, SemideusResult>>(() =>
    Object.fromEntries(initialResults.map((r) => [r.person_id, r.result]))
  );
  const [currentId, setCurrentId] = useState<number | null>(() => pessoaInicial(people, initialCurrentId));
  const [testing, setTesting] = useState(false);
  const { toast, confirm } = useFeedback();

  const current = people.find((p) => p.id === currentId) ?? null;
  const result = current ? results[current.id] : undefined;
  const amigo = ehAmigo(current);
  const godOf = (id: number) => (results[id] ? GOD_BY_KEY[results[id].parent as GodKey] : undefined);
  const residents = (key: GodKey) => people.filter((p) => results[p.id]?.parent === key);
  const hunters = people.filter((p) => results[p.id]?.hunter);

  function select(id: number) {
    setCurrentId(id);
    setTesting(false);
    rememberPerson(id);
  }

  async function finish(r: SemideusResult) {
    if (!current) return;
    try {
      const saved = await api.saveQuizResult(current.id, "semideus", r);
      setResults((all) => ({ ...all, [current.id]: saved.result }));
      setTesting(false);
      const god = GOD_BY_KEY[r.parent];
      if (god) toast("magic", `${god.name} reclamou ${current.name}`, "O resultado ficou guardado no caderno.");
      window.scrollTo({ top: (document.getElementById("teste")?.offsetTop ?? 0) - 90, behavior: "smooth" });
    } catch (error) {
      toast("error", "Não deu para salvar o resultado", errorText(error));
    }
  }

  async function remove() {
    if (!current) return;
    const ok = await confirm({
      title: `Apagar o resultado de ${current.name}?`,
      description: "O parente divino dessa pessoa sai do caderno. Dá para refazer o teste depois.",
      confirmLabel: "Apagar",
      tone: "danger",
    });
    if (!ok) return;
    try {
      await api.deleteQuizResult(current.id, "semideus");
      apagarRascunhos(rascunhoMeio(current.id));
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
    <main className="world-meio meio-sky relative flex-grow overflow-hidden text-ink">
      {/* Topo: o acampamento à noite */}
      <section className="relative overflow-hidden">
        <div className="dark absolute inset-0 bg-[#050b16]">
          <HeroBackground desktop="/images/meio-sangue-bg.webp" mobile="/images/meio-sangue-bg-mobile.webp" />
          <div aria-hidden className="absolute inset-x-0 top-0 h-40 bg-linear-to-b from-[#03070f]/80 to-transparent" />
          <div aria-hidden className="absolute inset-0 bg-[radial-gradient(ellipse_50%_45%_at_50%_35%,rgb(3_7_15/0.55),transparent_70%)]" />
        </div>
        <div aria-hidden className="absolute inset-x-0 bottom-0 h-64 bg-linear-to-b from-transparent via-bg/70 to-bg" />
        <div className="dark relative mx-auto flex min-h-[min(92svh,960px)] max-w-5xl flex-col justify-center px-5 pb-48 pt-28 text-center md:px-8 md:pt-32">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease: EASE }}>
            <Eyebrow className="!text-[#e0ab4a]">Acampamento Meio-Sangue</Eyebrow>
            <h1 className="mt-6 font-greek text-[2.5rem] leading-[1.05] text-[#f3ead8] drop-shadow-[0_4px_24px_rgb(0_0_0/0.7)] sm:text-6xl lg:text-7xl">
              Quem é seu
              <span className="block text-[#e0ab4a]">parente divino?</span>
            </h1>
            <p className="mx-auto mt-6 max-w-lg text-lg text-white/75">
              Um teste com as características dos filhos de {SCORED_GODS.length} deuses. Não é oficial: é para brincar e comparar com os amigos.
            </p>
          </motion.div>

          <div className="mt-8 flex w-full justify-center">
            <PeoplePicker
              people={people}
              currentId={currentId}
              onSelect={select}
              layoutId="meio-person"
              activeClass="bg-[#e0ab4a]/15 ring-1 ring-[#e0ab4a]/70"
              badge={(p) => {
                const g = godOf(p.id);
                if (!g) return null;
                return godImage(g.key) ? (
                  <GodMedalhao godKey={g.key} px={20} />
                ) : (
                  <span style={{ color: g.color }}>
                    <GodIcon name={g.icon} className="h-4 w-4" />
                  </span>
                );
              }}
            />
          </div>
        </div>
      </section>

      <section id="teste" className="relative -mt-28 px-5 md:px-8 pb-16">
        <div className="mx-auto max-w-6xl">
          {current ? (
            <AnimatePresence mode="wait">
              {testing ? (
                <motion.div key="teste" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="mx-auto max-w-3xl">
                  <SemideusTest key={current.id} person={current} onCancel={() => setTesting(false)} onDone={finish} />
                </motion.div>
              ) : result ? (
                <ClaimCard
                  key={`c-${current.id}`}
                  person={current}
                  result={result}
                  onRetake={amigo ? undefined : () => setTesting(true)}
                  onRemove={amigo ? undefined : remove}
                />
              ) : amigo ? (
                <AindaNaoFez person={current} oQue="o teste" />
              ) : (
                <motion.div
                  key={`vazio-${current.id}`}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="relative mx-auto max-w-3xl rounded-[6px] bg-surface/90 p-2 ring-1 ring-bronze/50 backdrop-blur-xl shadow-[0_40px_90px_-50px_rgb(0_0_0/0.9)]"
                >
                  {/* moldura dupla com cantos marcados */}
                  <div className="relative rounded-[4px] px-6 py-10 text-center ring-1 ring-bronze/30 sm:px-16">
                    {["left-0 top-0", "right-0 top-0 rotate-90", "right-0 bottom-0 rotate-180", "left-0 bottom-0 -rotate-90"].map((pos) => (
                      <span key={pos} aria-hidden className={`absolute h-5 w-5 border-l-2 border-t-2 border-bronze ${pos}`} />
                    ))}
                    <Eyebrow>Ainda não reconhecida(o)</Eyebrow>
                    <h2 className="mt-4 font-greek text-3xl text-ink sm:text-4xl">Qual deus vai reconhecer {current.name}?</h2>
                    <p className="mx-auto mt-3 max-w-md text-mute">
                      {SCORED_GODS.length} deuses, {SCORED_GODS.reduce((s, g) => s + g.traits.length, 0)} frases em primeira pessoa. Dá para pausar e
                      continuar depois.
                    </p>
                    <button
                      type="button"
                      onClick={() => setTesting(true)}
                      className="mt-7 inline-flex h-12 items-center gap-2 rounded-[4px] bg-linear-to-b from-[#f0c36a] to-[#c98a2e] px-8 font-greek text-[0.9375rem] font-semibold text-[#1d1206] shadow-[0_10px_30px_-10px_rgb(224_171_74/0.6)] ring-1 ring-[#ffe3a6]/50 transition-transform hover:-translate-y-0.5 cursor-pointer"
                    >
                      Consultar o Oráculo
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          ) : (
            <EmptyCaderno />
          )}
        </div>
      </section>

      {/* Todos os chalés */}
      <section className="relative px-5 md:px-8 pb-16">
        <div className="mx-auto max-w-6xl">
          <div className="mb-10 text-center">
            <Eyebrow>Os chalés</Eyebrow>
            <h2 className="mt-3 font-greek text-4xl text-ink sm:text-5xl">Um chalé para cada deus</h2>
            <p className="mx-auto mt-3 max-w-xl text-mute">Os chalés onde você ou seus amigos moram ficam acesos.</p>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-7">
            {GODS.map((g, i) => {
              const who = residents(g.key);
              const lit = who.length > 0;
              return (
                <motion.div
                  key={g.key}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ delay: (i % 7) * 0.04 }}
                  className={`relative overflow-hidden rounded-2xl p-4 text-center ring-1 transition-colors ${lit ? "bg-surface ring-transparent" : "bg-surface/50 ring-line"}`}
                  style={lit ? { boxShadow: `inset 0 0 0 1.5px ${g.color}, 0 20px 40px -28px ${g.color}` } : undefined}
                >
                  {lit && (
                    <span aria-hidden className="absolute inset-x-0 top-0 h-16 opacity-25" style={{ background: `radial-gradient(circle at 50% 0%, ${g.color}, transparent 70%)` }} />
                  )}
                  <p className="relative font-greek text-[0.6875rem] uppercase tracking-[0.2em] text-mute">{g.cabin ? `Chalé ${g.cabin}` : "Sem chalé"}</p>
                  {godImage(g.key) ? (
                    <GodMedalhao godKey={g.key} px={56} className={`relative mx-auto mt-2 transition-[filter,opacity] ${lit ? "" : "opacity-60 grayscale-[60%]"}`} />
                  ) : (
                    <span
                      className={`relative mx-auto mt-2 flex h-11 w-11 items-center justify-center rounded-full ${lit ? "text-white" : ""}`}
                      style={lit ? { background: g.color } : { color: g.color, background: `${g.color}18` }}
                    >
                      <GodIcon name={g.icon} className="h-5 w-5" />
                    </span>
                  )}
                  <Link href={`/meio-sangue/deuses/${g.key}`} className="relative mt-2 block font-greek text-[0.9375rem] text-ink after:absolute after:inset-0 after:content-[''] hover:underline">
                    {g.name}
                  </Link>
                </motion.div>
              );
            })}
          </div>
          {hunters.length > 0 && (
            <p className="mt-6 flex items-center justify-center gap-2 text-sm text-mute">
              <Target className="h-4 w-4" />
              Caçadoras de Ártemis: <span className="text-ink">{hunters.map((p) => p.name).join(", ")}</span>
            </p>
          )}
        </div>
      </section>

      {/* Você e seus amigos */}
      <section className="relative px-5 md:px-8 pb-20">
        <div className="mx-auto max-w-5xl">
          <div className="mb-8 text-center">
            <Eyebrow>Você e seus amigos</Eyebrow>
            <h2 className="mt-3 font-greek text-3xl text-ink sm:text-4xl">Quem já foi reconhecido</h2>
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {people.map((p) => {
              const g = godOf(p.id);
              const r = results[p.id];
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => {
                    select(p.id);
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                  className="group flex items-center gap-4 rounded-xl bg-surface/70 p-4 text-left ring-1 ring-line transition-colors hover:ring-bronze/60 cursor-pointer"
                >
                  {g && godImage(g.key) ? (
                    <GodMedalhao godKey={g.key} px={48} className="ring-1 ring-bronze/40" />
                  ) : g ? (
                    <span className="flex h-12 w-12 flex-none items-center justify-center rounded-full ring-1 ring-bronze/40" style={{ color: g.color, background: `${g.color}14` }}>
                      <GodIcon name={g.icon} className="h-6 w-6" />
                    </span>
                  ) : (
                    <span className="flex h-12 w-12 flex-none items-center justify-center rounded-full bg-surface-2 font-greek text-xl text-mute ring-1 ring-line">?</span>
                  )}
                  <div className="min-w-0 flex-1">
                    <p className="font-semibold text-ink">{p.name}</p>
                    <p className="truncate text-sm text-mute">
                      {g ? (
                        <>
                          <span className="font-greek" style={{ color: g.color }}>
                            {g.name}
                          </span>
                          {g.cabin ? ` · Chalé ${g.cabin}` : ""} · {r?.scores[g.key] ?? 0}%
                        </>
                      ) : (
                        "Ainda não reconhecida(o)"
                      )}
                    </p>
                  </div>
                  {r?.hunter && <Target className="h-4 w-4 text-mute" aria-label="Caçadora de Ártemis" />}
                </button>
              );
            })}
          </div>
        </div>
      </section>

    </main>
  );
}
