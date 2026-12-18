"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, History, RotateCcw, X } from "lucide-react";
import type { Person } from "@/types";
import { GENDERS, genderize, type Gender } from "@/lib/semideuses";
import type { Opcao, Pergunta, TesteDef } from "@/lib/testes";
import { guardarComuns, lerComuns, rascunhoTeste, respostasConhecidas } from "@/lib/rascunhos";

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
  /** A pessoa já tinha resultado: pergunta tudo de novo, sem oferecer as respostas de outros testes. */
  refazendo?: boolean;
  onCancel: () => void;
  onComplete: (chosen: Opcao[], gender?: Gender) => void;
}

/**
 * Faz as perguntas de qualquer teste, uma a uma, e guarda o progresso neste aparelho (como o CeremonyRunner).
 * Mostra as opções conforme o formato: lista (categorias), duas cartas (pares) ou escala de 5 pontos.
 */
export default function TesteRunner({ def, person, refazendo, onCancel, onComplete }: Props) {
  const storageKey = rascunhoTeste(def.id, person.id);
  const [initial] = useState(() => readDraft(storageKey));
  const [questions, setQuestions] = useState<Pergunta[]>(() => initial?.questions ?? def.montar());
  const [answers, setAnswers] = useState<number[]>(() => initial?.answers ?? []);
  const [step, setStep] = useState(() => initial?.step ?? 0);
  const [gender, setGender] = useState<Gender | undefined>(() => initial?.gender);
  const [resumed, setResumed] = useState(() => !!initial && initial.answers.length > 0);
  const trocando = useRef(false);
  /** Perguntas que a pessoa já respondeu em outro teste (a opção de cada uma; -1 = nova). Só no começo e só na primeira vez. */
  const [conhecidas, setConhecidas] = useState<number[] | null>(() => {
    if (refazendo || resumed) return null;
    const comuns = lerComuns(person.id);
    const achadas = respostasConhecidas(questions, comuns);
    return achadas.some((i) => i >= 0) && (!def.usaGenero || comuns.gender) ? achadas : null;
  });
  const askGender = def.usaGenero && !gender;

  useEffect(() => {
    localStorage.setItem(storageKey, JSON.stringify({ questions, answers, step, gender }));
  }, [storageKey, questions, answers, step, gender]);

  const g = (text: string) => (def.usaGenero ? genderize(text, gender ?? "f") : text);
  const q = questions[step];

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
      } else terminar(questions, next, gender);
    }, 260);
  }

  function terminar(perguntas: Pergunta[], escolhas: number[], genero?: Gender) {
    localStorage.removeItem(storageKey);
    guardarComuns(person.id, perguntas, escolhas, genero);
    onComplete(perguntas.map((question, i) => question.options[escolhas[i]]).filter(Boolean), genero);
  }

  /** Aproveita as respostas de outro teste: elas vão para o começo (dá para voltar e mudar) e só as novas são perguntadas. */
  function aproveitar() {
    if (!conhecidas) return;
    const genero = def.usaGenero ? lerComuns(person.id).gender : undefined;
    const pares = questions.map((question, i) => ({ question, escolha: conhecidas[i] }));
    const prontas = pares.filter((p) => p.escolha >= 0);
    const ordem = [...prontas, ...pares.filter((p) => p.escolha < 0)].map((p) => p.question);
    const escolhas = prontas.map((p) => p.escolha);
    if (prontas.length === questions.length) return terminar(ordem, escolhas, genero);
    setQuestions(ordem);
    setAnswers(escolhas);
    setStep(prontas.length);
    setGender(genero);
    setConhecidas(null);
  }

  /** Joga fora o progresso guardado e começa com perguntas novas. */
  function recomecar() {
    setQuestions(def.montar());
    setAnswers([]);
    setStep(0);
    setResumed(false);
  }

  const accent = { "--tc": def.cor } as React.CSSProperties;
  const shell =
    "relative overflow-hidden rounded-[28px] bg-glass p-6 sm:p-10 ring-1 ring-glass-line backdrop-blur-xl shadow-[0_40px_90px_-50px_rgb(0_0_0/0.7)]";

  const header = (
    <div className="flex items-center justify-between gap-3">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-(--tc)">
        {def.titulo}
        {!askGender && !conhecidas && ` · ${step + 1} de ${questions.length}`}
      </p>
      <div className="flex items-center gap-1">
        {!askGender && !conhecidas && step > 0 && (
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

  /* Já respondeu estas perguntas em outro teste: aproveitar ou responder de novo */
  if (conhecidas) {
    const n = conhecidas.filter((i) => i >= 0).length;
    const todas = n === questions.length;
    return (
      <div className={shell} style={accent}>
        {header}
        <h3 className="mt-6 font-serif text-3xl text-ink sm:text-4xl">{person.name} já respondeu {todas ? "estas perguntas" : "parte destas perguntas"}</h3>
        <p className="mt-2 max-w-xl text-mute">
          {todas
            ? "Foram as mesmas de outro teste. Dá para usar aquelas respostas e ver o resultado agora."
            : `${n} das ${questions.length} foram as mesmas de outro teste. Dá para usar aquelas respostas e responder só as que faltam.`}
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <button type="button" onClick={aproveitar} className="inline-flex min-h-12 items-center rounded-full bg-(--tc) px-6 py-2 text-[0.9375rem] font-semibold text-white cursor-pointer">
            {todas ? "Usar e ver o resultado" : "Usar as minhas respostas"}
          </button>
          <button
            type="button"
            onClick={() => setConhecidas(null)}
            className="inline-flex min-h-12 items-center rounded-full bg-surface/70 px-6 py-2 text-[0.9375rem] font-semibold text-ink ring-1 ring-line hover:ring-(--tc) cursor-pointer"
          >
            Responder tudo de novo
          </button>
        </div>
      </div>
    );
  }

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
        <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2">
          <p className="inline-flex items-center gap-1.5 rounded-full bg-(--tc)/12 px-3 py-1 text-xs font-semibold text-(--tc)">
            <History className="h-3.5 w-3.5" />
            Continuando de onde você parou
          </p>
          <button type="button" onClick={recomecar} className="inline-flex items-center gap-1.5 py-1 text-xs font-semibold text-mute hover:text-ink cursor-pointer">
            <RotateCcw className="h-3.5 w-3.5" />
            Recomeçar do zero
          </button>
        </div>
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
