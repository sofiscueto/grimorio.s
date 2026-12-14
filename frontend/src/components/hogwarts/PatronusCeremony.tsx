"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Sparkles, X } from "lucide-react";
import type { Person } from "@/types";
import { PATRONUS_ROUNDS, PATRONUS_SECONDS, computePatronus, patronusHint, patronusImage, type Trait } from "@/lib/hogwarts";
import SaveStatus, { useAutoSave } from "./SaveStatus";

interface Props {
  person: Person;
  onClose: () => void;
  onSave: (patronus: string) => Promise<void>;
}

type Pick = { traits: Trait[]; weight: number };

/** Rodadas de palavras com tempo: escolher rápido pesa mais. Depois a névoa prateada toma forma. */
export default function PatronusCeremony({ person, onClose, onSave }: Props) {
  const [started, setStarted] = useState(false);
  const [round, setRound] = useState(0);
  const [picks, setPicks] = useState<Pick[]>([]);
  const [left, setLeft] = useState(PATRONUS_SECONDS);
  const [patronus, setPatronus] = useState<string | null>(null);

  const finished = round >= PATRONUS_ROUNDS.length;

  function advance(pick: Pick | null) {
    const next = pick ? [...picks, pick] : picks;
    setPicks(next);
    setLeft(PATRONUS_SECONDS);
    if (round + 1 >= PATRONUS_ROUNDS.length) setPatronus(computePatronus(next));
    setRound((r) => r + 1);
  }

  // Cronômetro de cada rodada: se acabar o tempo, segue sem contar a palavra
  useEffect(() => {
    if (!started || finished) return;
    if (left <= 0) {
      const t = setTimeout(() => advance(null), 0);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => setLeft((s) => +(s - 0.1).toFixed(1)), 100);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [started, finished, left]);

  const shell = "relative min-h-[480px] overflow-hidden rounded-[28px] bg-linear-to-b from-[#050816] via-[#0b1430] to-[#10204a] p-8 sm:p-10 text-center text-white ring-1 ring-[#9fd3ff]/20";

  if (patronus) return <Reveal shell={shell} name={patronus} onClose={onClose} save={() => onSave(patronus)} />;

  return (
    <div className={shell}>
      {/* névoa ao fundo */}
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_100%,rgb(160_215_255/0.18),transparent_60%)]" />
      <button type="button" onClick={onClose} aria-label="Sair" className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full text-white/60 hover:bg-white/10 cursor-pointer">
        <X className="h-4 w-4" />
      </button>

      {!started ? (
        <div className="relative mx-auto flex max-w-lg flex-col items-center pt-10">
          <p className="font-hogwarts italic text-lg text-[#bfe3ff]">Conjurar o patrono</p>
          <h3 className="mt-3 font-hogwarts text-3xl sm:text-4xl">Feche os olhos e pense numa memória feliz.</h3>
          <p className="mt-4 text-white/70">
            Em cada rodada aparecem três palavras. Escolha a que mais chama você, sem pensar demais: você tem {PATRONUS_SECONDS} segundos, e
            quanto mais rápido, mais aquela palavra pesa.
          </p>
          <button
            type="button"
            onClick={() => setStarted(true)}
            className="mt-8 inline-flex h-12 items-center gap-2 rounded-full bg-[#cfe9ff] px-8 text-[0.9375rem] font-semibold text-[#0b1430] shadow-[0_0_40px_rgb(160_215_255/0.5)] cursor-pointer"
          >
            <Sparkles className="h-4.5 w-4.5" />
            Estou pronta(o)
          </button>
        </div>
      ) : (
        <div className="relative pt-6">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#bfe3ff]/80">
            Rodada {round + 1} de {PATRONUS_ROUNDS.length}
          </p>
          <div className="mx-auto mt-4 h-1 max-w-xs overflow-hidden rounded-full bg-white/10">
            <div className="h-full rounded-full bg-[#cfe9ff] transition-[width] duration-100 ease-linear" style={{ width: `${(left / PATRONUS_SECONDS) * 100}%` }} />
          </div>
          <AnimatePresence mode="wait">
            <motion.div
              key={round}
              initial={{ opacity: 0, scale: 0.95, filter: "blur(8px)" }}
              animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
              exit={{ opacity: 0, scale: 1.05, filter: "blur(8px)" }}
              transition={{ duration: 0.35 }}
              className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-3"
            >
              {PATRONUS_ROUNDS[Math.min(round, PATRONUS_ROUNDS.length - 1)].map((w) => (
                <button
                  key={w.word}
                  type="button"
                  onClick={() => advance({ traits: w.traits, weight: 1 + left / PATRONUS_SECONDS })}
                  className="rounded-3xl bg-white/5 py-10 font-hogwarts text-3xl text-[#e8f5ff] ring-1 ring-[#9fd3ff]/25 transition-all hover:-translate-y-1 hover:bg-white/10 hover:shadow-[0_0_40px_rgb(160_215_255/0.35)] cursor-pointer"
                >
                  {w.word}
                </button>
              ))}
            </motion.div>
          </AnimatePresence>
          <p className="mt-8 text-sm text-white/50">{person.name}, siga o primeiro instinto.</p>
        </div>
      )}
    </div>
  );
}

function Reveal({ shell, name, onClose, save }: { shell: string; name: string; onClose: () => void; save: () => Promise<void> }) {
  const saving = useAutoSave(save);
  return (
    <div className={shell}>
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgb(160_215_255/0.25),transparent_60%)]" />
      {/* partículas de névoa que se juntam no centro */}
      {Array.from({ length: 28 }, (_, i) => {
        const angle = (i / 28) * Math.PI * 2;
        return (
          <motion.span
            key={i}
            aria-hidden
            className="pointer-events-none absolute left-1/2 top-[38%] h-2 w-2 rounded-full bg-[#dff1ff] blur-[1px]"
            initial={{ x: Math.cos(angle) * 260, y: Math.sin(angle) * 180, opacity: 0 }}
            animate={{ x: 0, y: 0, opacity: [0, 1, 0] }}
            transition={{ duration: 1.6, delay: (i % 7) * 0.05, ease: "easeIn" }}
          />
        );
      })}
      <div className="relative flex flex-col items-center pt-8">
        <p className="font-hogwarts italic text-lg text-[#bfe3ff]">A névoa prateada toma forma…</p>
        <motion.span
          initial={{ opacity: 0, scale: 0.3, filter: "blur(20px)" }}
          animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
          transition={{ duration: 1.4, delay: 1.2 }}
          className="mt-6 text-8xl"
          aria-hidden
        >
          {patronusImage(name) ? (
            <span className="relative block h-48 w-48 animate-bob overflow-hidden rounded-full shadow-[0_0_60px_rgb(120_180_255/0.55)] ring-1 ring-white/20 motion-reduce:animate-none">
              <Image src={patronusImage(name)!} alt="" fill sizes="192px" className="object-cover" />
            </span>
          ) : (
            <span className="inline-block animate-bob text-[#e6f4ff] motion-reduce:animate-none">
              <Sparkles className="h-24 w-24 drop-shadow-[0_0_24px_rgb(180_220_255/0.9)]" strokeWidth={1.2} />
            </span>
          )}
        </motion.span>
        <motion.h3 initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2 }} className="mt-6 font-hogwarts text-5xl text-[#e8f5ff]">
          {name}
        </motion.h3>
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.2 }} className="mt-2 text-[#bfe3ff]/80">
          {patronusHint(name)}
        </motion.p>
        <div className="mt-6">
          <SaveStatus {...saving} />
        </div>
        <button type="button" onClick={onClose} className="mt-5 inline-flex h-11 items-center gap-2 rounded-full bg-[#cfe9ff] px-6 text-sm font-semibold text-[#0b1430] cursor-pointer">
          <Sparkles className="h-4 w-4" />
          Ver meu perfil
        </button>
      </div>
    </div>
  );
}
