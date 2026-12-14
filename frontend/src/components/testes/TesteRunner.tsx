"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, History, X } from "lucide-react";
import type { Person } from "@/types";
import { GENDERS, genderize, type Gender } from "@/lib/semideuses";
import type { Opcao, Pergunta, TesteDef } from "@/lib/testes";

const EASE = [0.22, 1, 0.36, 1] as const;
const LETTERS = ["A", "B", "C", "D", "E", "F"];

interface Draft {
  questions: Pergunta[];
  answers: number[];
  step: number;
  gender?: Gender;
}

function readDraft(key: string): Draft | null {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as Draft) : null;
  } catch {
    return null;
  }
}

interface Props {
  def: TesteDef;
  person: Person;
  onCancel: () => void;
  onComplete: (chosen: Opcao[], gender?: Gender) => void;
}

/**
 * Faz as perguntas de qualquer teste, uma a uma, e guarda o progresso neste aparelho (como o CeremonyRunner).
 * Mostra as opções conforme o formato: lista (categorias), duas cartas (pares) ou escala de 5 pontos.
 */
export default function TesteRunner({ def, person, onCancel, onComplete }: Props) {
  const storageKey = `teste-${def.id}-${person.id}`;
  const [initial] = useState(() => readDraft(storageKey));
  const [questions] = useState<Pergunta[]>(() => initial?.questions ?? def.montar());
  const [answers, setAnswers] = useState<number[]>(() => initial?.answers ?? []);
  const [step, setStep] = useState(() => initial?.step ?? 0);
  const [gender, setGender] = useState<Gender | undefined>(() => initial?.gender);
  const resumed = !!initial && initial.answers.length > 0;
  const askGender = def.usaGenero && !gender;

  useEffect(() => {
    localStorage.setItem(storageKey, JSON.stringify({ questions, answers, step, gender }));
  }, [storageKey, questions, answers, step, gender]);

  const g = (text: string) => (def.usaGenero ? genderize(text, gender ?? "f") : text);
  const q = questions[step];

  function choose(index: number) {
    const next = [...answers];
    next[step] = index;
    setAnswers(next);
    setTimeout(() => {
      if (step + 1 < questions.length) setStep(step + 1);
      else {
        localStorage.removeItem(storageKey);
        onComplete(questions.map((question, i) => question.options[next[i]]).filter(Boolean), gender);
      }
    }, 260);
  }

  const accent = { "--tc": def.cor } as React.CSSProperties;
  const shell =
    "relative overflow-hidden rounded-[28px] bg-glass p-6 sm:p-10 ring-1 ring-glass-line backdrop-blur-xl shadow-[0_40px_90px_-50px_rgb(0_0_0/0.7)]";

  const header = (
    <div className="flex items-center justify-between gap-3">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-(--tc)">
        {def.titulo}
        {!askGender && ` · ${step + 1} de ${questions.length}`}
      </p>
      <div className="flex items-center gap-1">
        {!askGender && step > 0 && (
          <button type="button" onClick={() => setStep(step - 1)} className="inline-flex h-9 items-center gap-1 rounded-full px-3 text-sm font-semibold text-mute hover:text-ink cursor-pointer">
            <ArrowLeft className="h-4 w-4" />
            Voltar
          </button>
        )}
        <button
          type="button"
          onClick={onCancel}
          aria-label="Pausar (o progresso fica salvo)"
          title="Pausar (o progresso fica salvo)"
          className="flex h-9 w-9 items-center justify-center rounded-full text-mute hover:bg-surface-2 cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  );

  /* Antes de começar: como as frases em primeira pessoa devem falar com a pessoa */
  if (askGender) {
    return (
      <div className={shell} style={accent}>
        {header}
        <h3 className="mt-6 font-serif text-3xl text-ink sm:text-4xl">As frases são em primeira pessoa</h3>
        <p className="mt-2 text-mute">Como elas devem falar com {person.name}?</p>
        <div className="mt-6 flex flex-wrap gap-3" role="radiogroup" aria-label="Gênero das frases">
          {GENDERS.map((opt) => (
            <button
              key={opt.value}
              type="button"
              role="radio"
              aria-checked={false}
              onClick={() => setGender(opt.value)}
              className="rounded-2xl bg-surface/70 px-5 py-3 text-left ring-1 ring-line transition-all hover:-translate-y-0.5 hover:ring-(--tc) cursor-pointer"
            >
              <span className="block font-semibold text-ink">{opt.label}</span>
              <span className="block text-sm text-mute">&ldquo;{genderize("Fico tranquil{a}", opt.value)}&rdquo;</span>
            </button>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className={shell} style={accent}>
      {header}

      <div className="mt-4 h-1 overflow-hidden rounded-full bg-surface-2">
        <motion.div
          animate={{ width: `${((step + 1) / questions.length) * 100}%` }}
          transition={{ duration: 0.5, ease: EASE }}
          className="h-full rounded-full bg-(--tc)"
        />
      </div>

      {resumed && step === initial?.step && (
        <p className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-(--tc)/12 px-3 py-1 text-xs font-semibold text-(--tc)">
          <History className="h-3.5 w-3.5" />
          Continuando de onde você parou
        </p>
      )}

      <AnimatePresence mode="wait">
        <motion.div
          key={step}
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -30 }}
          transition={{ duration: 0.35, ease: EASE }}
        >
          {def.formato === "pares" ? (
            <Pares text={g(q.text)} options={q.options.map((o) => g(o.label))} selected={answers[step]} onChoose={choose} />
          ) : def.formato === "escala" ? (
            <Escala text={g(q.text)} options={q.options.map((o) => g(o.label))} selected={answers[step]} onChoose={choose} />
          ) : (
            <Lista text={g(q.text)} options={q.options.map((o) => g(o.label))} selected={answers[step]} onChoose={choose} />
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

interface ViewProps {
  text: string;
  options: string[];
  selected: number | undefined;
  onChoose: (index: number) => void;
}

/** Categorias: pergunta e opções com letras, como no CeremonyRunner. */
function Lista({ text, options, selected, onChoose }: ViewProps) {
  return (
    <>
      <h3 className="mt-8 font-serif text-2xl sm:text-3xl leading-snug text-ink text-balance">{text}</h3>
      <div className="mt-7 grid gap-3">
        {options.map((label, i) => {
          const active = selected === i;
          return (
            <button
              key={label}
              type="button"
              onClick={() => onChoose(i)}
              className={`group flex items-center gap-4 rounded-2xl p-4 text-left transition-all cursor-pointer ${
                active ? "bg-(--tc)/15 ring-2 ring-(--tc)" : "bg-surface/70 ring-1 ring-line hover:-translate-y-0.5 hover:ring-(--tc)/60"
              }`}
            >
              <span
                className={`flex h-9 w-9 flex-none items-center justify-center rounded-full font-serif text-lg font-semibold transition-colors ${
                  active ? "bg-(--tc) text-white" : "bg-surface-2 text-(--tc) group-hover:bg-(--tc)/20"
                }`}
              >
                {LETTERS[i]}
              </span>
              <span className="text-[0.9375rem] sm:text-base text-ink">{label}</span>
            </button>
          );
        })}
      </div>
    </>
  );
}

/** Pares: o enunciado fixo e duas cartas lado a lado. */
function Pares({ text, options, selected, onChoose }: ViewProps) {
  return (
    <>
      <h3 className="mt-8 text-center font-serif text-2xl sm:text-3xl leading-snug text-ink text-balance">{text}</h3>
      <div className="mt-7 grid grid-cols-1 items-stretch gap-3 sm:grid-cols-[1fr_auto_1fr]">
        {options.map((label, i) => (
          <div key={label} className="contents">
            {i === 1 && <span className="self-center text-center font-serif text-lg italic text-mute">ou</span>}
            <button
              type="button"
              onClick={() => onChoose(i)}
              className={`flex min-h-32 items-center justify-center rounded-3xl p-6 text-center text-base sm:text-lg transition-all cursor-pointer ${
                selected === i ? "bg-(--tc)/15 ring-2 ring-(--tc) text-ink" : "bg-surface/70 text-ink ring-1 ring-line hover:-translate-y-1 hover:ring-(--tc)/60"
              }`}
            >
              {label}
            </button>
          </div>
        ))}
      </div>
    </>
  );
}

/**
 * Escala: frase em primeira pessoa e 5 pontos, de "discordo totalmente" a "concordo totalmente".
 * Num par de frases opostas (as pontas não são "discordo/concordo"), as duas frases aparecem grandes, uma de cada lado.
 */
function Escala({ text, options, selected, onChoose }: ViewProps) {
  const sizes = ["h-12 w-12", "h-10 w-10", "h-8 w-8", "h-10 w-10", "h-12 w-12"];
  const par = options[0] !== "Discordo totalmente";
  return (
    <>
      {par ? (
        <>
          <p className="mt-8 text-center text-sm font-semibold text-mute">{text}</p>
          <div className="mx-auto mt-5 grid max-w-xl grid-cols-2 gap-6">
            <p className="font-serif text-xl sm:text-2xl leading-snug text-ink text-balance">{options[0]}</p>
            <p className="text-right font-serif text-xl sm:text-2xl leading-snug text-ink text-balance">{options[options.length - 1]}</p>
          </div>
        </>
      ) : (
        <h3 className="mt-10 text-center font-serif text-2xl sm:text-3xl leading-snug text-ink text-balance">&ldquo;{text}&rdquo;</h3>
      )}
      <div className="mt-10 flex items-center justify-center gap-3 sm:gap-6" role="radiogroup" aria-label={par ? "De que lado você fica" : "Quanto essa frase tem a ver com você"}>
        {options.map((label, i) => (
          <button
            key={label}
            type="button"
            role="radio"
            aria-checked={selected === i}
            aria-label={label}
            title={label}
            onClick={() => onChoose(i)}
            className={`${sizes[i]} flex-none rounded-full ring-2 transition-all cursor-pointer hover:scale-110 ${
              selected === i ? "bg-(--tc) ring-(--tc)" : i < 2 ? "ring-mute/50 hover:bg-mute/20" : i === 2 ? "ring-line hover:bg-surface-2" : "ring-(--tc)/70 hover:bg-(--tc)/20"
            }`}
          />
        ))}
      </div>
      {!par && (
        <div className="mx-auto mt-3 flex max-w-md justify-between text-xs font-semibold text-mute">
          <span>{options[0]}</span>
          <span>{options[options.length - 1]}</span>
        </div>
      )}
    </>
  );
}
