"use client";

import AindaNaoFez from "../AindaNaoFez";
import { ehAmigo, pessoaInicial } from "@/lib/pessoas";
import { useState } from "react";
import Image from "next/image";
import HeroBackground from "../HeroBackground";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ScrollText, Sparkles } from "lucide-react";
import type { Person, QuizResult } from "@/types";
import * as api from "@/lib/api";
import { rememberPerson } from "@/lib/constants";
import { HOUSES, SORTING_TOTAL, type HogwartsResult, type House, type Wand } from "@/lib/hogwarts";
import { apagarRascunhos, rascunhoSelecao, rascunhoVarinha } from "@/lib/rascunhos";
import PeoplePicker from "../PeoplePicker";
import EmptyCaderno from "../EmptyCaderno";
import { errorText, useFeedback } from "../Feedback";
import Ornament, { SectionTitle } from "../Ornament";
import { SchoolEmblem } from "./HouseCrest";
import HogwartsProfile, { type TestesHogwarts } from "./HogwartsProfile";
import HogwartsOfficialForm from "./HogwartsOfficialForm";
import HogwartsAmigos from "./HogwartsAmigos";
import SortingCeremony from "./SortingCeremony";
import WandCeremony from "./WandCeremony";
import PatronusCeremony from "./PatronusCeremony";

const EASE = [0.22, 1, 0.36, 1] as const;
type Mode = "ver" | "selecao" | "varinha" | "patrono" | "oficial";

interface Props {
  people: Person[];
  initialResults: QuizResult<HogwartsResult>[];
  initialCurrentId: number | null;
  /** Personagem e família de cada pessoa (testes de Hogwarts). */
  testes?: TestesHogwarts;
}

export default function HogwartsApp({ people, initialResults, initialCurrentId, testes }: Props) {
  const [results, setResults] = useState<Record<number, HogwartsResult>>(() =>
    Object.fromEntries(initialResults.map((r) => [r.person_id, r.result]))
  );
  const [currentId, setCurrentId] = useState<number | null>(() => pessoaInicial(people, initialCurrentId));
  const [mode, setMode] = useState<Mode>("ver");
  const { toast, confirm } = useFeedback();

  const current = people.find((p) => p.id === currentId) ?? null;
  const result = current ? results[current.id] : undefined;
  const amigo = ehAmigo(current);

  function select(id: number) {
    setCurrentId(id);
    setMode("ver");
    rememberPerson(id);
  }

  /** Salva juntando com o que a pessoa já tinha (casa, varinha, patrono e mascote ficam juntos). */
  async function save(personId: number, patch: Partial<HogwartsResult> & { house?: House }) {
    const base = results[personId];
    const merged = { ...base, ...patch } as HogwartsResult;
    if (!merged.house) throw new Error("Faça a Seleção da casa primeiro.");
    if (!merged.source) merged.source = "teste";
    const saved = await api.saveQuizResult(personId, "hogwarts", merged);
    setResults((all) => ({ ...all, [personId]: saved.result }));
  }

  /**
   * Resultado do nosso teste. Se a casa guardada veio do site oficial, ela vale mais:
   * só troca se a pessoa confirmar. Senão guarda só a pontuação do teste.
   */
  async function saveSorting(personId: number, house: House, scores: Record<House, number>) {
    const base = results[personId];
    if (base?.source === "oficial" && base.house !== house) {
      const trocar = await confirm({
        title: `O site oficial colocou ${current?.name ?? "você"} na ${HOUSES[base.house].name}`,
        description: `O nosso teste deu ${HOUSES[house].name}, mas o resultado oficial vale mais. Quer mesmo trocar a casa do perfil?`,
        confirmLabel: `Trocar para ${HOUSES[house].name}`,
        cancelLabel: `Manter ${HOUSES[base.house].name}`,
      });
      if (!trocar) {
        await save(personId, { scores });
        return;
      }
    }
    await save(personId, { house, scores, source: "teste" });
  }

  async function savePet(pet: string) {
    if (!current) return;
    try {
      await save(current.id, { pet });
      toast("success", `${pet} escolhid${pet === "Coruja" ? "a" : "o"} como mascote`);
    } catch (error) {
      toast("error", "Não deu para salvar", errorText(error));
    }
  }

  async function remove() {
    if (!current) return;
    const ok = await confirm({
      title: `Apagar o perfil de Hogwarts de ${current.name}?`,
      description: "Casa, varinha, patrono e mascote dessa pessoa saem do caderno. Dá para refazer depois.",
      confirmLabel: "Apagar",
      tone: "danger",
    });
    if (!ok) return;
    try {
      await api.deleteQuizResult(current.id, "hogwarts");
      apagarRascunhos(rascunhoSelecao(current.id), rascunhoVarinha(current.id));
      setResults((all) => {
        const next = { ...all };
        delete next[current.id];
        return next;
      });
      toast("success", "Perfil de Hogwarts apagado");
    } catch (error) {
      toast("error", "Não deu para apagar", errorText(error));
    }
  }

  const close = () => setMode("ver");

  return (
    <main className="world-hogwarts hogwarts-sky relative flex-grow overflow-hidden text-ink">
      {/* Topo: sempre à noite, com o castelo */}
      <section className="relative overflow-hidden">
        <div className="dark absolute inset-0 bg-[#070a1c]">
          <HeroBackground desktop="/images/hogwarts-bg.webp" mobile="/images/hogwarts-bg-mobile.webp" desktopPosition="object-[58%_center]" />
          {/* leitura do menu no topo, do título no centro e passagem para o conteúdo */}
          <div aria-hidden className="absolute inset-x-0 top-0 h-40 bg-linear-to-b from-[#050716]/80 to-transparent" />
          <div aria-hidden className="absolute inset-0 bg-[radial-gradient(ellipse_55%_45%_at_50%_32%,rgb(5_7_22/0.55),transparent_70%)]" />
          {/* a coruja chega voando pela esquerda e fica pairando com a carta */}
          <motion.div
            aria-hidden
            initial={{ x: "-60vw", y: 80, rotate: -6, opacity: 0 }}
            animate={{ x: 0, y: 0, rotate: 0, opacity: 1 }}
            transition={{ duration: 2.6, ease: [0.16, 1, 0.3, 1], delay: 0.4 }}
            className="pointer-events-none absolute left-[3%] top-[13%] hidden w-[clamp(180px,20vw,330px)] md:block"
          >
            <div className="animate-bob motion-reduce:animate-none">
              <Image src="/images/coruja.webp" alt="" width={1536} height={1024} sizes="330px" className="h-auto w-full drop-shadow-[0_20px_30px_rgb(0_0_0/0.5)]" />
            </div>
          </motion.div>
        </div>
        <div aria-hidden className="absolute inset-x-0 bottom-0 h-64 bg-linear-to-b from-transparent via-bg/70 to-bg" />
        <div className="dark relative mx-auto flex min-h-[min(92svh,960px)] max-w-6xl flex-col justify-center px-5 pb-48 pt-28 text-center md:px-8 md:pt-32">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease: EASE }}>
            <Ornament className="text-[#e2c27a]" width={60} />
            <p className="mt-5 font-serif text-2xl italic text-white/80 sm:text-3xl">Bem-vinda(o) à escola de</p>
            <h1 className="font-serif text-[4rem] font-medium leading-none text-[#e2c27a] drop-shadow-[0_6px_30px_rgb(0_0_0/0.6)] sm:text-8xl lg:text-[8.5rem]">
              Hogwarts
            </h1>
            <p className="mx-auto mt-5 max-w-lg text-lg text-white/75">
              A casa, a varinha e o patrono de cada um. Faça os testes aqui ou guarde o que você já sabe.
            </p>
          </motion.div>

          <div className="mt-10 flex w-full justify-center">
            <PeoplePicker
              people={people}
              currentId={currentId}
              onSelect={select}
              layoutId="hw-person"
              activeClass="bg-[#e2c27a]/15 ring-1 ring-[#e2c27a]/70"
              badge={(p) =>
                results[p.id] ? <span className="h-2.5 w-2.5 rounded-full ring-2 ring-white/70" style={{ background: HOUSES[results[p.id].house].color }} /> : null
              }
            />
          </div>
          {/* depois de escolher a pessoa, o próximo passo */}
          <div className="mt-6 flex justify-center">
            {current && !amigo && !result && mode === "ver" && (
              <button
                type="button"
                onClick={() => setMode("selecao")}
                className="group inline-flex h-12 items-center gap-2 rounded-full bg-[#e2c27a] px-7 text-[0.9375rem] font-semibold text-[#1b1208] shadow-[0_10px_40px_-10px_rgb(226_194_122/0.6)] transition-colors hover:bg-[#f0d38a] cursor-pointer"
              >
                Começar a Seleção
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </button>
            )}
          </div>
        </div>
      </section>

      <section className="relative -mt-28 px-5 md:px-8 pb-16">
        <div className="mx-auto max-w-6xl">
          {current ? (
            <AnimatePresence mode="wait">
              {mode === "selecao" ? (
                <Panel key="selecao">
                  <SortingCeremony person={current} onClose={close} onSave={(house, scores) => saveSorting(current.id, house, scores)} />
                </Panel>
              ) : mode === "varinha" ? (
                <Panel key="varinha">
                  <WandCeremony person={current} onClose={close} onSave={(wand: Wand) => save(current.id, { wand })} />
                </Panel>
              ) : mode === "patrono" ? (
                <Panel key="patrono">
                  <PatronusCeremony person={current} onClose={close} onSave={(patronus) => save(current.id, { patronus })} />
                </Panel>
              ) : mode === "oficial" ? (
                <Panel key="oficial">
                  <HogwartsOfficialForm
                    person={current}
                    initial={result}
                    onCancel={close}
                    onSave={async (r) => {
                      await save(current.id, r);
                      close();
                      toast("magic", "Guardado", "Casa, varinha e patrono já estão no perfil.");
                    }}
                  />
                </Panel>
              ) : result ? (
                <HogwartsProfile
                  key={`p-${current.id}`}
                  person={current}
                  result={result}
                  onSorting={() => setMode("selecao")}
                  onWand={() => setMode("varinha")}
                  onPatronus={() => setMode("patrono")}
                  onOfficial={() => setMode("oficial")}
                  onPet={savePet}
                  onRemove={remove}
                  somenteLeitura={amigo}
                  personagem={testes?.personagem === null ? null : testes?.personagem?.[current.id]}
                  familia={testes?.familia === null ? null : testes?.familia?.[current.id]}
                />
              ) : amigo ? (
                <AindaNaoFez person={current} oQue="a Seleção" />
              ) : (
                <motion.div
                  key={`vazio-${current.id}`}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="mx-auto grid grid-cols-1 max-w-4xl items-center gap-8 rounded-[28px] bg-surface/85 p-8 ring-1 ring-gold/35 backdrop-blur-xl shadow-[0_40px_90px_-50px_rgb(0_0_0/0.8)] sm:grid-cols-[auto_1px_1fr] sm:p-10"
                >
                  <SchoolEmblem className="mx-auto h-48 w-32 drop-shadow-[0_10px_30px_rgb(0_0_0/0.4)]" />
                  <span aria-hidden className="hidden h-full w-px bg-linear-to-b from-transparent via-gold/60 to-transparent sm:block" />
                  <div className="text-center sm:text-left">
                    <h2 className="font-serif text-4xl font-medium text-ink">
                      Para onde <strong className="font-semibold">{current.name}</strong> vai?
                    </h2>
                    <p className="mt-2 text-mute">
                      {SORTING_TOTAL} perguntas sorteadas de um banco maior, diferentes a cada vez. Se sair no meio, continua de onde parou.
                    </p>
                    <div className="mt-5 rounded-2xl bg-gold/10 p-4 text-left ring-1 ring-gold/40">
                      <p className="flex items-center gap-2 text-sm font-semibold text-ink">
                        <ScrollText className="h-4 w-4 flex-none text-gold" />
                        Já fez o teste oficial do Wizarding World?
                      </p>
                      <p className="mt-1 text-sm text-mute">
                        Então use o resultado de lá: ele vale mais que o nosso. Toque em <strong className="text-ink">Já sei os meus</strong> e guarde a casa, a varinha e o patrono oficiais.
                      </p>
                    </div>
                    <div className="mt-6 flex flex-wrap justify-center gap-3 sm:justify-start">
                      <button
                        type="button"
                        onClick={() => setMode("selecao")}
                        className="inline-flex h-11 items-center gap-2 rounded-full bg-gold px-6 text-sm font-semibold text-[#1b1208] transition-transform hover:-translate-y-0.5 cursor-pointer"
                      >
                        <Sparkles className="h-4 w-4" />
                        Começar a Seleção
                      </button>
                      <button
                        type="button"
                        onClick={() => setMode("oficial")}
                        className="inline-flex h-11 items-center gap-2 rounded-full px-5 text-sm font-semibold text-ink ring-2 ring-gold hover:bg-gold/10 cursor-pointer"
                      >
                        <ScrollText className="h-4 w-4" />
                        Já sei os meus (oficial)
                      </button>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          ) : (
            <EmptyCaderno />
          )}
        </div>
      </section>

      <section className="relative px-5 md:px-8 pb-20">
        <div className="mx-auto max-w-6xl">
          <SectionTitle
            title="As quatro casas"
            subtitle="Em que casa está cada um, você e seus amigos, e o cartão de cada um."
            titleClass="font-serif text-4xl font-medium sm:text-5xl"
            accentClass="text-gold"
          />
          <HogwartsAmigos
            people={people}
            results={results}
            onSelect={(id) => {
              select(id);
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
          />
        </div>
      </section>

    </main>
  );
}

function Panel({ children }: { children: React.ReactNode }) {
  return (
    <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mx-auto max-w-3xl">
      {children}
    </motion.div>
  );
}
