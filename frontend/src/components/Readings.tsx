"use client";

import { LUNA_DISPONIVEL } from "@/lib/luna";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { BookOpen, ChevronDown, Trash2 } from "lucide-react";
import type { Person, Reading } from "@/types";
import SectionHeading from "./SectionHeading";

const AVATAR_COLORS = ["bg-violet", "bg-coral", "bg-agua", "bg-terra", "bg-ar"];

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("pt-BR", { day: "2-digit", month: "short", year: "numeric" });
}

interface Props {
  person: Person | null;
  people: Person[];
  readings: Reading[];
  onDelete: (id: number) => Promise<void>;
}

export default function Readings({ person, people, readings, onDelete }: Props) {
  const [openId, setOpenId] = useState<number | null>(null);
  const list = person ? readings.filter((r) => r.person_ids.includes(person.id)) : [];
  const nameOf = (id: number) => people.find((p) => p.id === id)?.name;
  const colorOf = (id: number) => AVATAR_COLORS[Math.max(0, people.findIndex((p) => p.id === id)) % AVATAR_COLORS.length];

  return (
    <section id="leituras" className="relative px-5 md:px-8 py-16 md:py-24">
      <div className="mx-auto max-w-4xl">
        <SectionHeading
          eyebrow="Guardadas no caderno"
          title={
            <>
              Leituras <span className="text-gradient">salvas</span>
            </>
          }
          subtitle={person ? `Tudo o que já foi perguntado envolvendo ${person.name}.` : undefined}
        />

        {list.length === 0 ? (
          <div className="flex flex-col items-center gap-3 rounded-3xl border border-dashed border-line p-10 text-center">
            <BookOpen className="h-7 w-7 text-mute" />
            <p className="text-mute">Nenhuma leitura salva com essa pessoa ainda.</p>
            {LUNA_DISPONIVEL && (
              <a href="#perguntar" className="text-sm font-semibold text-coral hover:underline">
                Fazer a primeira pergunta
              </a>
            )}
          </div>
        ) : (
          <ul className="grid gap-3">
            <AnimatePresence initial={false}>
              {list.map((r) => {
                const open = openId === r.id;
                return (
                  <motion.li
                    key={r.id}
                    layout
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, x: -30, transition: { duration: 0.25 } }}
                    className={`overflow-hidden rounded-2xl bg-glass ring-1 backdrop-blur-xl transition-shadow ${
                      open ? "ring-violet/40 shadow-[0_30px_60px_-40px_rgb(90_59_194/0.7)]" : "ring-glass-line"
                    }`}
                  >
                    <button
                      type="button"
                      aria-expanded={open}
                      onClick={() => {
                        setOpenId(open ? null : r.id);
                      }}
                      className="flex w-full items-center gap-4 p-4 sm:p-5 text-left cursor-pointer"
                    >
                      <div className="flex flex-none -space-x-2">
                        {r.person_ids.slice(0, 4).map((id) => (
                          <span
                            key={id}
                            title={nameOf(id)}
                            className={`flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold text-white ring-2 ring-surface ${colorOf(id)}`}
                          >
                            {nameOf(id)?.charAt(0) ?? "?"}
                          </span>
                        ))}
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="font-semibold text-ink">{r.question}</p>
                        <p className="mt-0.5 text-[0.8125rem] text-mute">
                          {r.person_ids.map(nameOf).filter(Boolean).join(", ")} · {formatDate(r.created_at)}
                        </p>
                      </div>
                      <ChevronDown className={`h-5 w-5 flex-none text-mute transition-transform duration-300 ${open ? "rotate-180" : ""}`} />
                    </button>

                    <AnimatePresence initial={false}>
                      {open && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                        >
                          <div className="border-t border-line/70 px-4 pb-5 pt-4 sm:px-5">
                            <p className="whitespace-pre-wrap leading-relaxed text-ink/90">{r.answer}</p>
                            <button
                              type="button"
                              onClick={() => onDelete(r.id)}
                              className={`mt-4 inline-flex h-9 items-center gap-2 rounded-full px-4 text-sm font-semibold transition-colors cursor-pointer ${
                                "bg-surface-2 text-mute hover:text-coral"
                              }`}
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                              Apagar
                            </button>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.li>
                );
              })}
            </AnimatePresence>
          </ul>
        )}
      </div>
    </section>
  );
}
