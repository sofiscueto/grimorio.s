"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, History, X, Zap } from "lucide-react";
import type { Option, Question } from "@/lib/hogwarts";

const EASE = [0.22, 1, 0.36, 1] as const;
const LETTERS = ["A", "B", "C", "D", "E", "F"];

interface Draft {
  questions: Question[];
  answers: number[];
  step: number;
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
  /** Ex.: "Cerimônia de Seleção". */
  title: string;
  /** Onde o progresso fica salvo neste aparelho (um por pessoa e cerimônia). */
  storageKey: string;
  /** Monta as perguntas quando não há progresso salvo. */
  makeQuestions: () => Question[];
  onCancel: () => void;
  onComplete: (chosen: Option[]) => void;
}

/** Faz as perguntas uma a uma e guarda o progresso, para continuar se a pessoa sair no meio. */
export default function CeremonyRunner({ title, storageKey, makeQuestions, onCancel, onComplete }: Props) {
  const [initial] = useState(() => readDraft(storageKey));
  const [questions] = useState<Question[]>(() => initial?.questions ?? makeQuestions());
  const [answers, setAnswers] = useState<number[]>(() => initial?.answers ?? []);
  const [step, setStep] = useState(() => initial?.step ?? 0);
  const resumed = !!initial && initial.answers.length > 0;
  const trocando = useRef(false);

  useEffect(() => {
    localStorage.setItem(storageKey, JSON.stringify({ questions, answers, step }));
  }, [storageKey, questions, answers, step]);

  const q = questions[step];
  const quick = q.kind === "relampago";

  function choose(index: number) {
    if (trocando.current) return; // toque duplo: a próxima pergunta já está vindo
    trocando.current = true;
    const next = [...answers];
    next[step] = index;
    setAnswers(next);
    setTimeout(() => {
      if (step + 1 < questions.length) {
        trocando.current = false;
        setStep(step + 1);
      } else {
        localStorage.removeItem(storageKey);
        onComplete(questions.map((question, i) => question.options[next[i]]).filter(Boolean));
      }
    }, 260);
  }

  return (
    <div className="parchment relative overflow-hidden rounded-[28px] p-6 sm:p-10 ring-1 ring-glass-line shadow-[0_40px_90px_-50px_rgb(0_0_0/0.7)]">
      <div className="flex items-center justify-between gap-3">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
          {title} · {step + 1} de {questions.length}
        </p>
        <div className="flex items-center gap-1">
          {step > 0 && (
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

      <div className="mt-4 h-1 overflow-hidden rounded-full bg-surface-2">
        <motion.div
          animate={{ width: `${((step + 1) / questions.length) * 100}%` }}
          transition={{ duration: 0.5, ease: EASE }}
          className="h-full rounded-full bg-linear-to-r from-gold to-gold-soft"
        />
      </div>

      {resumed && step === initial?.step && (
        <p className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-gold/12 px-3 py-1 text-xs font-semibold text-gold">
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
          {quick ? (
            <div className="py-6 text-center">
              <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-mute">
                <Zap className="h-3.5 w-3.5 text-gold" />
                Sem pensar muito
              </p>
              <h3 className="mt-3 font-hogwarts text-4xl sm:text-5xl text-ink">{q.text}</h3>
              <div className="mt-8 grid grid-cols-2 gap-4">
                {q.options.map((opt, i) => (
                  <button
                    key={opt.label}
                    type="button"
                    onClick={() => choose(i)}
                    className={`rounded-3xl py-8 font-hogwarts text-3xl transition-all cursor-pointer ${
                      answers[step] === i ? "bg-gold text-[#1b1208]" : "bg-surface/70 text-ink ring-1 ring-line hover:-translate-y-1 hover:ring-gold/60 hover:shadow-[0_15px_40px_-20px_var(--gold)]"
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <>
              <h3 className="mt-8 font-hogwarts text-2xl sm:text-3xl leading-snug text-ink text-balance">{q.text}</h3>
              <div className="mt-7 grid gap-3">
                {q.options.map((opt, i) => {
                  const selected = answers[step] === i;
                  return (
                    <button
                      key={opt.label}
                      type="button"
                      onClick={() => choose(i)}
                      className={`group flex items-center gap-4 rounded-2xl p-4 text-left transition-all cursor-pointer ${
                        selected
                          ? "bg-gold/15 ring-2 ring-gold"
                          : "bg-surface/70 ring-1 ring-line hover:-translate-y-0.5 hover:ring-gold/60 hover:shadow-[0_10px_30px_-15px_var(--gold)]"
                      }`}
                    >
                      <span
                        className={`flex h-9 w-9 flex-none items-center justify-center rounded-full font-hogwarts text-lg transition-colors ${
                          selected ? "bg-gold text-[#1b1208]" : "bg-surface-2 text-gold group-hover:bg-gold/20"
                        }`}
                      >
                        {LETTERS[i]}
                      </span>
                      <span className="text-[0.9375rem] sm:text-base text-ink">{opt.label}</span>
                    </button>
                  );
                })}
              </div>
            </>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
