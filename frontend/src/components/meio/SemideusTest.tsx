"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Eye, EyeOff, Sparkles, X } from "lucide-react";
import type { Person } from "@/types";
import {
  DETAILED_SCALE,
  GENDERS,
  genderize,
  type Gender,
  GOD_BY_KEY,
  QUICK_SCALE,
  SCORED_GODS,
  computeScores,
  tiebreakScore,
  topTied,
  type Answers,
  type GodKey,
  type Method,
} from "@/lib/semideuses";
import GodIcon, { GodMedalhao, godImage } from "./GodIcon";

const EASE = [0.22, 1, 0.36, 1] as const;

export interface SemideusResult {
  parent: GodKey;
  scores: Record<string, number>;
  method: Method;
  tiebreak?: boolean;
  hunter?: boolean;
}

interface Draft {
  method: Method;
  hidden: boolean;
  gender: Gender;
  order: GodKey[];
  chapter: number;
  answers: Answers;
}

/** Ordem embaralhada, mas sempre a mesma para a mesma pessoa (para retomar de onde parou). */
function shuffledOrder(seed: number): GodKey[] {
  const keys = SCORED_GODS.map((g) => g.key);
  let s = seed * 9301 + 49297;
  for (let i = keys.length - 1; i > 0; i--) {
    s = (s * 9301 + 49297) % 233280;
    const j = Math.floor((s / 233280) * (i + 1));
    [keys[i], keys[j]] = [keys[j], keys[i]];
  }
  return keys;
}

const draftKey = (personId: number) => `meio-rascunho-${personId}`;

function loadDraft(personId: number): Draft | null {
  try {
    const raw = localStorage.getItem(draftKey(personId));
    return raw ? (JSON.parse(raw) as Draft) : null;
  } catch {
    return null;
  }
}

interface Props {
  person: Person;
  onCancel: () => void;
  onDone: (result: SemideusResult) => Promise<void>;
}

type Stage = "inicio" | "capitulos" | "desempate" | "escolha" | "final";

export default function SemideusTest({ person, onCancel, onDone }: Props) {
  const [draft, setDraft] = useState<Draft | null>(null);
  const [saved] = useState<Draft | null>(() => (typeof window === "undefined" ? null : loadDraft(person.id)));
  const [stage, setStage] = useState<Stage>("inicio");
  const [hidden, setHidden] = useState(true);
  const [gender, setGender] = useState<Gender | null>(null);
  const [hunter, setHunter] = useState(false);
  const [chosen, setChosen] = useState<GodKey | null>(null);
  const [busy, setBusy] = useState(false);

  // Guarda o rascunho a cada resposta, para dar para parar e voltar depois
  useEffect(() => {
    if (draft && stage === "capitulos") localStorage.setItem(draftKey(person.id), JSON.stringify(draft));
  }, [draft, stage, person.id]);

  const scores = useMemo(() => (draft ? computeScores(draft.answers, draft.method) : {}), [draft]);
  const tied = useMemo(() => topTied(scores), [scores]);
  const tiedWithExtra = tied.filter((k) => GOD_BY_KEY[k].tiebreak?.length);

  function start(method: Method) {
    if (!gender) return;
    setDraft({ method, hidden, gender, order: shuffledOrder(person.id + Date.now() % 1000), chapter: 0, answers: {} });
    setStage("capitulos");
  }

  function resume() {
    if (!saved) return;
    setDraft(saved);
    setHidden(saved.hidden);
    if (!saved.gender) setDraft({ ...saved, gender: "f" });
    setStage("capitulos");
  }

  function answer(key: string, value: number) {
    setDraft((d) => (d ? { ...d, answers: { ...d.answers, [key]: value } } : d));
  }

  function finishChapters() {
    if (!draft) return;
    const t = topTied(computeScores(draft.answers, draft.method));
    if (t.length > 1) setStage(t.some((k) => GOD_BY_KEY[k].tiebreak?.length) ? "desempate" : "escolha");
    else setStage("final");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  const winner: GodKey | null = useMemo(() => {
    if (!draft) return null;
    if (chosen) return chosen;
    if (tied.length <= 1) return tied[0] ?? null;
    if (!tiedWithExtra.length) return null;
    return [...tied].sort(
      (a, b) => scores[b] + tiebreakScore(draft.answers, GOD_BY_KEY[b]) / 10 - (scores[a] + tiebreakScore(draft.answers, GOD_BY_KEY[a]) / 10)
    )[0];
  }, [draft, chosen, tied, tiedWithExtra.length, scores]);

  async function confirm() {
    if (!draft || !winner) return;
    setBusy(true);
    try {
      await onDone({ parent: winner, scores, method: draft.method, tiebreak: tied.length > 1, hunter });
      localStorage.removeItem(draftKey(person.id));
    } finally {
      setBusy(false);
    }
  }

  const shell = "relative overflow-hidden rounded-[28px] bg-glass p-6 sm:p-10 ring-1 ring-glass-line backdrop-blur-xl shadow-[0_40px_90px_-50px_rgb(0_0_0/0.6)]";

  /* ---------- Início ---------- */
  if (stage === "inicio" || !draft) {
    return (
      <div className={shell}>
        <Close onClick={onCancel} />
        <p className="font-greek text-xs font-semibold uppercase tracking-[0.25em] text-bronze">O Oráculo vai ouvir {person.name}</p>
        <h3 className="mt-2 font-greek text-3xl sm:text-4xl text-ink">Como você quer responder?</h3>
        <p className="mt-3 max-w-2xl text-mute">
          São {SCORED_GODS.length} grupos de características. Em cada frase, marque o quanto ela tem a ver com você. O progresso fica salvo neste
          aparelho, então dá para parar e continuar depois.
        </p>

        {saved && (
          <button
            type="button"
            onClick={resume}
            className="mt-6 flex w-full items-center justify-between gap-4 rounded-2xl bg-sea/10 p-4 text-left ring-1 ring-sea/40 hover:bg-sea/15 cursor-pointer"
          >
            <span>
              <span className="block font-semibold text-ink">Continuar de onde parou</span>
              <span className="text-sm text-mute">
                Grupo {saved.chapter + 1} de {saved.order.length} · modo {saved.method === "rapido" ? "rápido" : "detalhado"}
              </span>
            </span>
            <ArrowRight className="h-5 w-5 text-sea" />
          </button>
        )}

        <p className="mt-6 text-sm font-semibold text-ink">1. As frases são em primeira pessoa. Como elas devem falar com você?</p>
        <div className="mt-3 flex flex-wrap gap-2" role="radiogroup" aria-label="Gênero das frases">
          {GENDERS.map((g) => (
            <button
              key={g.value}
              type="button"
              role="radio"
              aria-checked={gender === g.value}
              onClick={() => setGender(g.value)}
              className={`rounded-2xl px-4 py-2.5 text-left transition-all cursor-pointer ${
                gender === g.value ? "bg-sea text-white shadow-md shadow-sea/30" : "bg-surface ring-1 ring-line text-ink hover:ring-sea/50"
              }`}
            >
              <span className="block text-sm font-semibold">{g.label}</span>
              <span className={`block text-xs ${gender === g.value ? "text-white/80" : "text-mute"}`}>&ldquo;{g.example}&rdquo;</span>
            </button>
          ))}
        </div>

        <p className={`mt-6 text-sm font-semibold ${gender ? "text-ink" : "text-mute"}`}>2. Escolha o modo</p>
        <div className={`mt-3 grid grid-cols-1 gap-4 sm:grid-cols-2 transition-opacity ${gender ? "" : "pointer-events-none opacity-40"}`} aria-disabled={!gender}>
          <ModeCard
            title="Modo rápido"
            text={"Sim, mais ou menos ou não. Cada “sim” vale 1 ponto e “mais ou menos” vale meio."}
            onClick={() => start("rapido")}
          />
          <ModeCard
            title="Método dos três pontos"
            text="De 0 a 3, com meios pontos (1,5 e 2,5). Mais preciso, ideal se você está em dúvida entre deuses."
            onClick={() => start("detalhado")}
            highlight
          />
        </div>

        <button
          type="button"
          onClick={() => setHidden((h) => !h)}
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-surface-2 px-4 py-2 text-sm font-semibold text-ink cursor-pointer"
          aria-pressed={hidden}
        >
          {hidden ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
          {hidden ? "Nomes dos deuses escondidos (mais justo)" : "Mostrando o nome de cada deus"}
        </button>
        {saved && <p className="mt-3 text-xs text-mute">Começar de novo apaga o progresso salvo.</p>}
      </div>
    );
  }

  const scale: { value: number; label: string; hint?: string }[] = draft.method === "rapido" ? QUICK_SCALE : DETAILED_SCALE;

  /* ---------- Grupos de características ---------- */
  if (stage === "capitulos") {
    const godKey = draft.order[draft.chapter];
    const god = GOD_BY_KEY[godKey];
    const answeredHere = god.traits.filter((_, i) => draft.answers[`${god.key}:${i}`] != null).length;
    const complete = answeredHere === god.traits.length;
    const totalTraits = SCORED_GODS.reduce((s, g) => s + g.traits.length, 0);
    const totalAnswered = Object.keys(draft.answers).filter((k) => !k.startsWith("tb:")).length;
    const last = draft.chapter === draft.order.length - 1;

    return (
      <div className={shell}>
        <Close onClick={onCancel} label="Pausar (o progresso fica salvo)" />
        <div className="flex flex-wrap items-center justify-between gap-3 pr-10">
          <p className="font-greek text-xs font-semibold uppercase tracking-[0.25em] text-bronze">
            Grupo {draft.chapter + 1} de {draft.order.length}
          </p>
          <p className="text-xs text-mute">
            {totalAnswered} de {totalTraits} frases
          </p>
        </div>
        <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-surface-2">
          <motion.div
            animate={{ width: `${(totalAnswered / totalTraits) * 100}%` }}
            transition={{ duration: 0.5, ease: EASE }}
            className="h-full rounded-full bg-linear-to-r from-sea to-bronze"
          />
        </div>

        <AnimatePresence mode="wait">
          <motion.div key={godKey} initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} transition={{ duration: 0.35, ease: EASE }}>
            <div className="mt-7 flex items-center gap-4">
              {!draft.hidden && godImage(god.key) ? (
                <GodMedalhao godKey={god.key} px={56} className="shadow-lg" />
              ) : (
                <span
                  className="flex h-14 w-14 flex-none items-center justify-center rounded-2xl text-white shadow-lg"
                  style={{ background: draft.hidden ? "linear-gradient(135deg, var(--sea), var(--bronze))" : god.color }}
                >
                  {draft.hidden ? <span className="font-greek text-xl">{toRoman(draft.chapter + 1)}</span> : <GodIcon name={god.icon} className="h-7 w-7" />}
                </span>
              )}
              <div>
                <h3 className="font-greek text-2xl sm:text-3xl text-ink">{draft.hidden ? `Grupo ${toRoman(draft.chapter + 1)}` : god.name}</h3>
                <p className="text-sm text-mute">{draft.hidden ? "Quanto essas frases têm a ver com você?" : god.domain}</p>
              </div>
            </div>

            <ol className="mt-6 grid gap-3">
              {god.traits.map((trait, i) => {
                const key = `${god.key}:${i}`;
                const value = draft.answers[key];
                return (
                  <li key={key} className={`rounded-2xl p-4 ring-1 transition-colors ${value != null ? "bg-surface/60 ring-line" : "bg-surface ring-bronze/30"}`}>
                    <p className="text-[0.9375rem] text-ink">
                      <span className="mr-2 font-greek text-bronze">{i + 1}.</span>
                      {genderize(trait, draft.gender ?? "f")}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-1.5" role="radiogroup" aria-label={`Resposta da frase ${i + 1}`}>
                      {scale.map((opt) => {
                        const on = value === opt.value;
                        return (
                          <button
                            key={opt.value}
                            type="button"
                            role="radio"
                            aria-checked={on}
                            title={opt.hint}
                            onClick={() => answer(key, opt.value)}
                            className={`min-w-11 rounded-full px-3.5 py-1.5 text-sm font-semibold transition-all cursor-pointer ${
                              on ? "bg-sea text-white shadow-md shadow-sea/30" : "bg-surface-2 text-ink hover:ring-1 hover:ring-sea/50"
                            }`}
                          >
                            {opt.label}
                          </button>
                        );
                      })}
                    </div>
                  </li>
                );
              })}
            </ol>
          </motion.div>
        </AnimatePresence>

        {draft.method === "detalhado" && (
          <p className="mt-4 text-xs text-mute">0 nada a ver · 1 quase nada · 1,5 um pouco · 2 parcialmente · 2,5 quase totalmente · 3 totalmente</p>
        )}

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            disabled={draft.chapter === 0}
            onClick={() => setDraft({ ...draft, chapter: draft.chapter - 1 })}
            className="inline-flex h-11 items-center gap-2 rounded-full px-4 text-sm font-semibold text-mute hover:text-ink disabled:opacity-40 cursor-pointer disabled:cursor-default"
          >
            <ArrowLeft className="h-4 w-4" />
            Grupo anterior
          </button>
          <button
            type="button"
            disabled={!complete}
            onClick={() => {
              if (last) finishChapters();
              else {
                setDraft({ ...draft, chapter: draft.chapter + 1 });
                window.scrollTo({ top: (document.getElementById("teste")?.offsetTop ?? 0) - 80, behavior: "smooth" });
              }
            }}
            className="inline-flex h-11 items-center gap-2 rounded-full bg-linear-to-r from-sea to-bronze px-6 text-sm font-semibold text-white shadow-lg shadow-sea/20 disabled:opacity-40 cursor-pointer disabled:cursor-default"
          >
            {last ? "Ver resultado" : "Próximo grupo"}
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
        {!complete && <p className="mt-2 text-right text-xs text-mute">Responda as {god.traits.length - answeredHere} frases que faltam para continuar.</p>}
      </div>
    );
  }

  /* ---------- Desempate ---------- */
  if (stage === "desempate") {
    const allAnswered = tiedWithExtra.every((k) => GOD_BY_KEY[k].tiebreak!.every((_, i) => draft.answers[`tb:${k}:${i}`] != null));
    return (
      <div className={shell}>
        <Close onClick={onCancel} />
        <p className="font-greek text-xs font-semibold uppercase tracking-[0.25em] text-bronze">Empate no Olimpo!</p>
        <h3 className="mt-2 font-greek text-3xl text-ink">{tied.map((k) => GOD_BY_KEY[k].name).join(" × ")}</h3>
        <p className="mt-3 text-mute">Mais algumas frases, no método dos três pontos, para os deuses decidirem.</p>
        <div className="mt-6 grid gap-6">
          {tiedWithExtra.map((k) => (
            <div key={k}>
              <p className="mb-3 flex items-center gap-2 font-greek text-lg" style={{ color: GOD_BY_KEY[k].color }}>
                <GodIcon name={GOD_BY_KEY[k].icon} className="h-5 w-5" />
                {GOD_BY_KEY[k].name}
              </p>
              <ol className="grid gap-3">
                {GOD_BY_KEY[k].tiebreak!.map((t, i) => {
                  const key = `tb:${k}:${i}`;
                  return (
                    <li key={key} className="rounded-2xl bg-surface/60 p-4 ring-1 ring-line">
                      <p className="text-[0.9375rem] text-ink">{genderize(t, draft.gender ?? "f")}</p>
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {DETAILED_SCALE.map((opt) => (
                          <button
                            key={opt.value}
                            type="button"
                            title={opt.hint}
                            onClick={() => answer(key, opt.value)}
                            className={`min-w-11 rounded-full px-3.5 py-1.5 text-sm font-semibold cursor-pointer ${
                              draft.answers[key] === opt.value ? "bg-sea text-white" : "bg-surface-2 text-ink hover:ring-1 hover:ring-sea/50"
                            }`}
                          >
                            {opt.label}
                          </button>
                        ))}
                      </div>
                    </li>
                  );
                })}
              </ol>
            </div>
          ))}
        </div>
        <div className="mt-6 flex justify-end">
          <button
            type="button"
            disabled={!allAnswered}
            onClick={() => setStage("final")}
            className="inline-flex h-11 items-center gap-2 rounded-full bg-linear-to-r from-sea to-bronze px-6 text-sm font-semibold text-white disabled:opacity-40 cursor-pointer"
          >
            Desempatar
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    );
  }

  /* ---------- Empate sem perguntas extras: a pessoa escolhe ---------- */
  if (stage === "escolha") {
    return (
      <div className={shell}>
        <Close onClick={onCancel} />
        <p className="font-greek text-xs font-semibold uppercase tracking-[0.25em] text-bronze">Empate no Olimpo!</p>
        <h3 className="mt-2 font-greek text-3xl text-ink">Qual combina mais com você?</h3>
        <p className="mt-3 text-mute">Esses deuses empataram e não têm perguntas de desempate. Pesquise sobre eles e escolha com o coração.</p>
        <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {tied.map((k) => {
            const g = GOD_BY_KEY[k];
            return (
              <button
                key={k}
                type="button"
                onClick={() => {
                  setChosen(k);
                  setStage("final");
                }}
                className="flex items-center gap-4 rounded-2xl bg-surface p-4 text-left ring-1 ring-line hover:-translate-y-0.5 transition-transform cursor-pointer"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-xl text-white" style={{ background: g.color }}>
                  <GodIcon name={g.icon} className="h-6 w-6" />
                </span>
                <span>
                  <span className="block font-greek text-xl text-ink">{g.name}</span>
                  <span className="text-sm text-mute">{g.domain}</span>
                </span>
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  /* ---------- Final: antes de revelar ---------- */
  const g = winner ? GOD_BY_KEY[winner] : null;
  return (
    <div className={`${shell} text-center`}>
      <Close onClick={onCancel} />
      <Sparkles className="mx-auto h-8 w-8 text-bronze" />
      <h3 className="mt-3 font-greek text-3xl text-ink">Os deuses decidiram.</h3>
      <p className="mx-auto mt-3 max-w-md text-mute">Antes de revelar: quer fazer o juramento das Caçadoras de Ártemis? Dá para ser caçadora e ter um parente divino.</p>
      <label className="mx-auto mt-5 inline-flex cursor-pointer items-center gap-3 rounded-full bg-surface-2 px-5 py-3 text-sm font-semibold text-ink">
        <input type="checkbox" checked={hunter} onChange={(e) => setHunter(e.target.checked)} className="h-[18px] w-[18px] accent-[var(--sea)]" />
        Entrar para as Caçadoras de Ártemis
      </label>
      <div className="mt-7">
        <button
          type="button"
          disabled={!g || busy}
          onClick={confirm}
          className="inline-flex h-12 items-center gap-2 rounded-full bg-linear-to-r from-camp to-bronze px-8 text-[0.9375rem] font-semibold text-white shadow-lg shadow-camp/30 disabled:opacity-50 cursor-pointer"
        >
          <Sparkles className="h-4.5 w-4.5" />
          Revelar meu parente divino
        </button>
      </div>
    </div>
  );
}

function ModeCard({ title, text, onClick, highlight }: { title: string; text: string; onClick: () => void; highlight?: boolean }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`group rounded-2xl p-5 text-left transition-all hover:-translate-y-0.5 cursor-pointer ${
        highlight ? "bg-linear-to-br from-sea/15 to-bronze/15 ring-1 ring-bronze/50" : "bg-surface ring-1 ring-line hover:ring-sea/50"
      }`}
    >
      <span className="flex items-center justify-between font-greek text-xl text-ink">
        {title}
        <ArrowRight className="h-5 w-5 text-bronze transition-transform group-hover:translate-x-1" />
      </span>
      <span className="mt-2 block text-sm text-mute">{text}</span>
    </button>
  );
}

function Close({ onClick, label = "Sair do teste" }: { onClick: () => void; label?: string }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      title={label}
      className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full text-mute hover:bg-surface-2 cursor-pointer"
    >
      <X className="h-4 w-4" />
    </button>
  );
}

function toRoman(n: number) {
  const map: [number, string][] = [[10, "X"], [9, "IX"], [5, "V"], [4, "IV"], [1, "I"]];
  let out = "";
  for (const [v, s] of map) while (n >= v) { out += s; n -= v; }
  return out;
}
