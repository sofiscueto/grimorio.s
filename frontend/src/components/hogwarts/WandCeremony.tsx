"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import type { Person } from "@/types";
import { WAND_QUESTIONS, computeWand, coreHint, coreImage, wandImage, woodHint, type Wand } from "@/lib/hogwarts";
import { rascunhoVarinha } from "@/lib/rascunhos";
import CeremonyRunner from "./CeremonyRunner";
import SaveStatus, { useAutoSave } from "./SaveStatus";
import WandArt from "./WandArt";

const EASE = [0.22, 1, 0.36, 1] as const;

interface Props {
  person: Person;
  onClose: () => void;
  onSave: (wand: Wand) => Promise<void>;
}

export default function WandCeremony({ person, onClose, onSave }: Props) {
  const [wand, setWand] = useState<Wand | null>(null);

  if (!wand) {
    return (
      <CeremonyRunner
        title="O artesão de varinhas"
        storageKey={rascunhoVarinha(person.id)}
        makeQuestions={() => WAND_QUESTIONS}
        onCancel={onClose}
        onComplete={(chosen) => setWand(computeWand(chosen))}
      />
    );
  }
  return <Reveal wand={wand} onClose={onClose} save={() => onSave(wand)} />;
}

function Reveal({ wand, onClose, save }: { wand: Wand; onClose: () => void; save: () => Promise<void> }) {
  const saving = useAutoSave(save);
  const rows = [
    ["Madeira", wand.wood, woodHint(wand.wood)],
    ["Núcleo", wand.core, coreHint(wand.core)],
    ["Comprimento", wand.length],
    ["Flexibilidade", wand.flexibility],
  ];

  return (
    <div className="relative overflow-hidden rounded-[28px] bg-[#07091a] p-8 sm:p-10 text-center text-[#f3e7cf] ring-1 ring-gold/30">
      {/* faíscas douradas subindo */}
      {Array.from({ length: 18 }, (_, i) => (
        <motion.span
          key={i}
          aria-hidden
          className="pointer-events-none absolute h-1 w-1 rounded-full bg-[#f0d38a]"
          style={{ left: `${10 + ((i * 47) % 80)}%`, bottom: 40 }}
          initial={{ y: 0, opacity: 0 }}
          animate={{ y: -260 - (i % 5) * 30, opacity: [0, 1, 0] }}
          transition={{ duration: 2.2 + (i % 4) * 0.3, delay: 0.4 + i * 0.08, ease: "easeOut" }}
        />
      ))}
      <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="font-hogwarts italic text-xl text-[#cdb995]">
        Sentiu esse calor nos dedos? Esta aqui escolheu você.
      </motion.p>
      {wandImage(wand.wood) ? (
        // a ilustração vem na diagonal; aqui ela gira até ficar quase deitada, como se pousasse na mão
        <motion.div
          initial={{ opacity: 0, rotate: 10, scale: 0.7 }}
          animate={{ opacity: 1, rotate: 36, scale: 1 }}
          transition={{ duration: 1.1, ease: EASE }}
          className="relative mx-auto mt-2 h-56 w-56"
        >
          <Image src={wandImage(wand.wood)!} alt={`Varinha de ${wand.wood}`} fill sizes="224px" className="object-contain drop-shadow-[0_12px_16px_rgb(0_0_0/0.5)]" />
        </motion.div>
      ) : (
        <motion.div
          initial={{ opacity: 0, rotate: -25, scale: 0.7 }}
          animate={{ opacity: 1, rotate: -6, scale: 1 }}
          transition={{ duration: 1.1, ease: EASE }}
          className="mx-auto mt-6 max-w-md"
        >
          <WandArt length={wand.length} />
        </motion.div>
      )}
      <motion.dl
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8, ease: EASE }}
        className="mx-auto mt-6 grid max-w-xl grid-cols-2 gap-x-6 gap-y-4 text-left"
      >
        {rows.map(([label, value, hint]) => (
          <div key={label}>
            <dt className="text-xs uppercase tracking-[0.15em] text-[#cdb995]/80">{label}</dt>
            <dd className="flex items-center gap-2 font-hogwarts text-2xl">
              {label === "Núcleo" && coreImage(value) && (
                <span className="relative block h-10 w-10 flex-none overflow-hidden rounded-full">
                  <Image src={coreImage(value)!} alt="" fill sizes="40px" className="object-cover" />
                </span>
              )}
              {value}
            </dd>
            {hint && <dd className="text-xs text-[#cdb995]">{hint}</dd>}
          </div>
        ))}
      </motion.dl>
      <div className="mt-6">
        <SaveStatus {...saving} />
      </div>
      <button type="button" onClick={onClose} className="mt-5 inline-flex h-11 items-center gap-2 rounded-full bg-gold px-6 text-sm font-semibold text-[#1b1208] cursor-pointer">
        <Sparkles className="h-4 w-4" />
        Ver meu perfil
      </button>
    </div>
  );
}
