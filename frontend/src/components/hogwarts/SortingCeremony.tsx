"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import type { Person } from "@/types";
import { HOUSES, computeHouse, drawSorting, type House } from "@/lib/hogwarts";
import { rascunhoSelecao } from "@/lib/rascunhos";
import CeremonyRunner from "./CeremonyRunner";
import HouseCrest from "./HouseCrest";
import SaveStatus, { useAutoSave } from "./SaveStatus";

const EASE = [0.22, 1, 0.36, 1] as const;
const THOUGHTS = ["Hum… deixe-me ver o que temos aqui…", "Tem muita coisa boa nessa cabeça…", "Já sei onde é o seu lugar!"];

interface Props {
  person: Person;
  onClose: () => void;
  onSave: (house: House, scores: Record<House, number>) => Promise<void>;
}

export default function SortingCeremony({ person, onClose, onSave }: Props) {
  const [result, setResult] = useState<{ house: House; scores: Record<House, number> } | null>(null);

  if (!result) {
    return (
      <CeremonyRunner
        title="Seleção da casa"
        storageKey={rascunhoSelecao(person.id)}
        makeQuestions={() => drawSorting()}
        onCancel={onClose}
        onComplete={(chosen) => setResult(computeHouse(chosen))}
      />
    );
  }
  return <Reveal person={person} house={result.house} onClose={onClose} save={() => onSave(result.house, result.scores)} />;
}

function Reveal({ person, house: key, onClose, save }: { person: Person; house: House; onClose: () => void; save: () => Promise<void> }) {
  const [thought, setThought] = useState(0);
  const saving = useAutoSave(save);
  const house = HOUSES[key];
  const revealed = thought >= THOUGHTS.length;

  useEffect(() => {
    if (revealed) return;
    const t = setTimeout(() => setThought((n) => n + 1), 1300);
    return () => clearTimeout(t);
  }, [thought, revealed]);

  return (
    <div className="relative flex min-h-[480px] flex-col items-center justify-center overflow-hidden rounded-[28px] bg-[#07091a] p-8 text-center text-[#f3e7cf] ring-1 ring-gold/30">
      <AnimatePresence mode="wait">
        {!revealed ? (
          <motion.p
            key={thought}
            initial={{ opacity: 0, y: 12, filter: "blur(6px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: -12, filter: "blur(6px)" }}
            transition={{ duration: 0.5 }}
            className="font-hogwarts italic text-2xl sm:text-3xl"
          >
            {THOUGHTS[thought]}
          </motion.p>
        ) : (
          <motion.div key="reveal" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="relative flex flex-col items-center">
            <motion.span
              aria-hidden
              initial={{ scale: 0, opacity: 0.9 }}
              animate={{ scale: 6, opacity: 0 }}
              transition={{ duration: 1.4, ease: "easeOut" }}
              className="pointer-events-none absolute top-10 h-32 w-32 rounded-full"
              style={{ background: `radial-gradient(circle, ${house.accent}, ${house.color} 60%, transparent 70%)` }}
            />
            {Array.from({ length: 16 }, (_, i) => (
              <motion.span
                key={i}
                aria-hidden
                className="pointer-events-none absolute top-20 h-1.5 w-1.5 rounded-full"
                style={{ background: i % 2 ? house.accent : house.light }}
                initial={{ x: 0, y: 0, opacity: 1 }}
                animate={{ x: Math.cos((i / 16) * Math.PI * 2) * 190, y: Math.sin((i / 16) * Math.PI * 2) * 130, opacity: 0 }}
                transition={{ duration: 1.6, ease: "easeOut" }}
              />
            ))}
            <motion.div initial={{ scale: 0.4, rotate: -12 }} animate={{ scale: 1, rotate: 0 }} transition={{ type: "spring", stiffness: 140, damping: 11 }}>
              <HouseCrest house={key} className="h-40 w-32 drop-shadow-[0_0_40px_rgb(255_200_120/0.35)]" />
            </motion.div>
            <motion.h3
              initial={{ opacity: 0, letterSpacing: "0.4em" }}
              animate={{ opacity: 1, letterSpacing: "0.06em" }}
              transition={{ duration: 1, delay: 0.3, ease: EASE }}
              className="mt-6 font-hogwarts text-5xl sm:text-6xl"
              style={{ color: house.light }}
            >
              {house.name.toUpperCase()}!
            </motion.h3>
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9 }} className="mt-3 text-[#cdb995]">
              {person.name}, seu lugar é na {house.name}. Agora você pode visitar o artesão de varinhas e conjurar seu patrono.
            </motion.p>
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.1 }} className="mt-2 max-w-md text-sm text-[#cdb995]/75">
              Já fez o teste oficial do Wizarding World? O resultado de lá vale mais: guarde em &quot;Guardar o resultado oficial&quot; no perfil.
            </motion.p>
            <div className="mt-5">
              <SaveStatus {...saving} />
            </div>
            <motion.button
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.3 }}
              type="button"
              onClick={onClose}
              className="mt-6 inline-flex h-11 items-center gap-2 rounded-full bg-gold px-6 text-sm font-semibold text-[#1b1208] cursor-pointer"
            >
              <Sparkles className="h-4 w-4" />
              Ver meu perfil
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
