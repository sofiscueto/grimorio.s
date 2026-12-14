"use client";

import Image from "next/image";
import { forwardRef, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { BookmarkPlus, Check, Copy, Loader2, Sparkles, Square } from "lucide-react";
import type { Person } from "@/types";
import { askClaude } from "@/lib/api";
import { LUNA_DISPONIVEL, LUNA_NOME } from "@/lib/luna";
import { errorText, useFeedback } from "./Feedback";
import SectionHeading from "./SectionHeading";

const PRESETS = [
  "Me explica essa pessoa",
  "A gente combina?",
  "Como é nossa amizade em grupo?",
  "Quais os pontos fortes e fracos?",
  "Resume para eu mandar, sem emoji",
];

export interface AskResult {
  question: string;
  answer: string;
  person_ids: number[];
}

interface Props {
  people: Person[];
  selected: Set<number>;
  onToggle: (id: number) => void;
  onSave: (result: AskResult) => Promise<void>;
}

const AskClaude = forwardRef<HTMLTextAreaElement, Props>(function AskClaude({ people, selected, onToggle, onSave }, inputRef) {
  const { toast } = useFeedback();
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "done" | "error">("idle");
  const [last, setLast] = useState<AskResult | null>(null);
  const [saved, setSaved] = useState(false);
  const controller = useRef<AbortController | null>(null);

  useEffect(() => () => controller.current?.abort(), []);

  async function ask() {
    const ids = people.filter((p) => selected.has(p.id)).map((p) => p.id);
    const q = question.trim();
    if (!ids.length || !q) {
      toast("info", "Falta pouco", "Escolha alguém e escreva uma pergunta.");
      return;
    }
    controller.current?.abort();
    const ctrl = new AbortController();
    controller.current = ctrl;
    setStatus("loading");
    setAnswer("");
    setLast(null);
    setSaved(false);
    try {
      const text = await askClaude({ question: q, person_ids: ids }, setAnswer, ctrl.signal);
      setLast({ question: q, answer: text, person_ids: ids });
      setStatus("done");
    } catch (error) {
      if (ctrl.signal.aborted) return;
      setAnswer(error instanceof Error ? error.message : "Não deu para responder agora. Tente de novo.");
      setStatus("error");
    }
  }

  function stop() {
    controller.current?.abort();
    setStatus(answer ? "done" : "idle");
    if (answer) setLast({ question: question.trim(), answer, person_ids: [...selected] });
  }

  async function save() {
    if (!last) return;
    try {
      await onSave(last);
      setSaved(true);
    } catch (error) {
      toast("error", "Não deu para guardar", errorText(error));
    }
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(answer);
      toast("success", "Resposta copiada");
    } catch {
      toast("error", "Não deu para copiar", "Segure o texto para copiar.");
    }
  }

  const loading = status === "loading";

  return (
    <section id="perguntar" className="relative px-5 md:px-8 py-16 md:py-24">
      <div className="mx-auto max-w-4xl">
        {/* fundo liso da ilustração some com a máscara radial */}
        <div aria-hidden className="relative mx-auto -mb-4 h-36 w-36 [mask-image:radial-gradient(circle,black_45%,transparent_70%)] sm:h-44 sm:w-44">
          <Image src="/images/ilustracoes/bola-de-cristal.webp" alt="" fill sizes="176px" className="object-cover" />
        </div>
        <SectionHeading
          eyebrow={LUNA_DISPONIVEL ? `Pergunte à ${LUNA_NOME}` : `Pergunte à ${LUNA_NOME} · em breve`}
          title={
            <>
              O que os astros <span className="text-gradient">dizem?</span>
            </>
          }
          subtitle="Escolha quem entra na conversa, faça sua pergunta e receba uma leitura carinhosa baseada nos mapas."
        />

        {!LUNA_DISPONIVEL && (
          <p className="mb-4 text-center text-sm font-semibold text-mute">A {LUNA_NOME} ainda está aprendendo a ler os mapas. Logo ela responde por aqui.</p>
        )}
        {/* indisponível: apagado e sem resposta a cliques nem ao teclado (inert) */}
        <div
          inert={!LUNA_DISPONIVEL}
          aria-disabled={!LUNA_DISPONIVEL || undefined}
          className={`relative rounded-[28px] bg-glass p-5 sm:p-8 ring-1 ring-glass-line backdrop-blur-xl shadow-[0_40px_90px_-50px_rgb(90_59_194/0.7)] ${LUNA_DISPONIVEL ? "" : "select-none opacity-40 grayscale-[60%]"}`}
        >
          <div aria-hidden className="pointer-events-none absolute inset-0 rounded-[28px] bg-[radial-gradient(ellipse_at_top_right,rgb(212_69_42/0.10),transparent_55%)]" />

          <div className="relative">
            <p className="mb-3 text-[0.8125rem] font-semibold uppercase tracking-[0.16em] text-mute">Quem entra na pergunta</p>
            <div className="flex flex-wrap gap-2">
              {people.map((p) => {
                const on = selected.has(p.id);
                return (
                  <button
                    key={p.id}
                    type="button"
                    role="checkbox"
                    aria-checked={on}
                    onClick={() => onToggle(p.id)}
                    className={`flex h-10 items-center gap-2 rounded-full pl-1.5 pr-4 text-sm font-semibold transition-all cursor-pointer ${
                      on ? "bg-violet text-white shadow-md shadow-violet/30" : "bg-surface-2 text-ink hover:ring-1 hover:ring-violet/40"
                    }`}
                  >
                    <span
                      className={`flex h-7 w-7 items-center justify-center rounded-full text-xs transition-colors ${
                        on ? "bg-white/20" : "bg-surface text-mute"
                      }`}
                    >
                      {on ? <Check className="h-3.5 w-3.5" strokeWidth={3} /> : p.name.charAt(0)}
                    </span>
                    {p.name}
                  </button>
                );
              })}
            </div>

            <p className="mb-3 mt-7 text-[0.8125rem] font-semibold uppercase tracking-[0.16em] text-mute">Ideias de pergunta</p>
            <div className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0">
              {PRESETS.map((text) => (
                <button
                  key={text}
                  type="button"
                  onClick={() => {
                    setQuestion(text);
                    if (inputRef && typeof inputRef !== "function") inputRef.current?.focus();
                  }}
                  className="flex-none rounded-full border border-line bg-surface/60 px-4 py-2 text-sm text-ink hover:border-coral hover:text-coral transition-colors cursor-pointer"
                >
                  {text}
                </button>
              ))}
            </div>

            <label htmlFor="pergunta" className="mb-2 mt-7 block text-[0.8125rem] font-semibold uppercase tracking-[0.16em] text-mute">
              Sua pergunta
            </label>
            <textarea
              id="pergunta"
              ref={inputRef}
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) ask();
              }}
              maxLength={500}
              rows={3}
              placeholder="Ex.: a gente combina como amigos?"
              className="w-full resize-y rounded-2xl border border-line bg-bg/70 px-4 py-3 text-base text-ink placeholder:text-mute/70 outline-none transition-shadow focus:border-violet focus:shadow-[0_0_0_4px_rgb(90_59_194/0.15)]"
            />

            <div className="mt-4 flex flex-wrap items-center gap-3">
              {loading ? (
                <button
                  type="button"
                  onClick={stop}
                  className="inline-flex h-12 items-center gap-2 rounded-full bg-ink px-6 text-[0.9375rem] font-semibold text-bg cursor-pointer"
                >
                  <Square className="h-3.5 w-3.5 fill-current" />
                  Parar
                </button>
              ) : (
                <button
                  type="button"
                  onClick={ask}
                  className="group inline-flex h-12 items-center gap-2 rounded-full bg-linear-to-r from-violet to-coral px-7 text-[0.9375rem] font-semibold text-white shadow-lg shadow-violet/30 transition-transform hover:-translate-y-0.5 cursor-pointer"
                >
                  <Sparkles className="h-4.5 w-4.5 transition-transform group-hover:rotate-12" />
                  Perguntar
                </button>
              )}
              <span className="hidden sm:inline text-xs text-mute">Ctrl + Enter também envia</span>
            </div>

            <AnimatePresence>
              {status !== "idle" && (
                <motion.div
                  initial={{ opacity: 0, y: 12, height: 0 }}
                  animate={{ opacity: 1, y: 0, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <div
                    aria-live="polite"
                    className={`mt-6 rounded-2xl p-5 sm:p-6 ring-1 ${
                      status === "error" ? "bg-coral/10 ring-coral/30 text-coral" : "bg-surface-2/80 ring-line text-ink"
                    }`}
                  >
                    {loading && !answer ? (
                      <p className="flex items-center gap-2 text-mute">
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Consultando as estrelas…
                      </p>
                    ) : (
                      <p className="whitespace-pre-wrap leading-relaxed">
                        {answer}
                        {loading && <span className="ml-0.5 inline-block h-4 w-[2px] translate-y-0.5 animate-pulse bg-violet" />}
                      </p>
                    )}
                  </div>

                  {status === "done" && (
                    <div className="mt-3 flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={save}
                        disabled={saved}
                        className="inline-flex h-10 items-center gap-2 rounded-full bg-violet/12 px-4 text-sm font-semibold text-violet hover:bg-violet/20 disabled:opacity-60 transition-colors cursor-pointer disabled:cursor-default"
                      >
                        {saved ? <Check className="h-4 w-4" /> : <BookmarkPlus className="h-4 w-4" />}
                        {saved ? "Leitura salva" : "Salvar leitura"}
                      </button>
                      <button
                        type="button"
                        onClick={copy}
                        className="inline-flex h-10 items-center gap-2 rounded-full bg-surface-2 px-4 text-sm font-semibold text-ink hover:bg-line transition-colors cursor-pointer"
                      >
                        <Copy className="h-4 w-4" />
                        Copiar
                      </button>
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
});

export default AskClaude;
