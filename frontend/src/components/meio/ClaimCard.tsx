"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, RotateCcw, Target, Trash2 } from "lucide-react";
import type { Person } from "@/types";
import { GOD_BY_KEY, GODS, ranked, type GodKey } from "@/lib/semideuses";
import GodIcon, { GodMedalhao, godImage } from "./GodIcon";
import type { SemideusResult } from "./SemideusTest";

const EASE = [0.22, 1, 0.36, 1] as const;

interface Props {
  person: Person;
  result: SemideusResult;
  /** Sem os dois (perfil de um amigo), o cartão fica só para ver. */
  onRetake?: () => void;
  onRemove?: () => Promise<void>;
}

export default function ClaimCard({ person, result, onRetake, onRemove }: Props) {
  const god = GOD_BY_KEY[result.parent as GodKey] ?? GODS[0];
  const top = ranked(result.scores).slice(0, 6);
  const best = top[0]?.pct || 1;

  return (
    <motion.div
      key={`${person.id}-${god.key}`}
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: EASE }}
      className="grid grid-cols-1 gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]"
    >
      {/* Reconhecimento */}
      <div
        className="relative overflow-hidden rounded-[28px] bg-glass p-8 text-center ring-1 ring-glass-line backdrop-blur-xl"
        style={{ boxShadow: `0 50px 100px -60px ${god.color}` }}
      >
        <div aria-hidden className="absolute inset-0" style={{ background: `radial-gradient(circle at 50% 25%, ${god.color}33, transparent 60%)` }} />
        <div className="meander absolute inset-x-0 top-0" />
        <div className="meander absolute inset-x-0 bottom-0 rotate-180" />

        {/* O símbolo do deus surge acima da cabeça, como no reconhecimento do acampamento */}
        <motion.div
          initial={{ y: -40, opacity: 0, scale: 0.6 }}
          animate={{ y: 0, opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: EASE }}
          className="relative mx-auto mt-6 flex h-28 w-28 items-center justify-center"
        >
          <motion.span
            aria-hidden
            className="absolute inset-0 rounded-full blur-2xl"
            style={{ background: god.color }}
            animate={{ opacity: [0.35, 0.7, 0.35], scale: [0.9, 1.1, 0.9] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          />
          {godImage(god.key) ? (
            <span className="relative animate-bob motion-reduce:animate-none" style={{ filter: `drop-shadow(0 0 18px ${god.color})` }}>
              <GodMedalhao godKey={god.key} px={112} />
            </span>
          ) : (
            <span className="relative animate-bob motion-reduce:animate-none" style={{ color: god.color, filter: `drop-shadow(0 0 14px ${god.color})` }}>
              <GodIcon name={god.icon} className="h-20 w-20" strokeWidth={1.4} />
            </span>
          )}
        </motion.div>

        <p className="relative mt-4 font-greek text-xs font-semibold uppercase tracking-[0.3em] text-mute">{person.name} foi reconhecida(o) por</p>
        <h3 className="relative mt-2 font-greek text-5xl sm:text-6xl" style={{ color: god.color }}>
          {god.name}
        </h3>
        <p className="relative mt-2 text-mute">{god.domain}</p>

        <div className="relative mt-5 flex flex-wrap justify-center gap-2">
          {god.cabin && <span className="rounded-full bg-surface-2 px-3 py-1 font-greek text-sm text-ink">Chalé {god.cabin}</span>}
          <span className="rounded-full bg-surface-2 px-3 py-1 text-sm text-ink">{top[0]?.pct ?? 0}% de identificação</span>
          {result.hunter && (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#cfd8e8]/20 px-3 py-1 text-sm font-semibold text-ink ring-1 ring-[#cfd8e8]/50">
              <Target className="h-3.5 w-3.5" />
              Caçadora de Ártemis
            </span>
          )}
          {result.tiebreak && <span className="rounded-full bg-bronze/15 px-3 py-1 text-sm text-bronze">decidido no desempate</span>}
        </div>
        {god.note && <p className="relative mx-auto mt-4 max-w-sm text-xs text-mute">{god.note}</p>}
        <Link
          href={`/meio-sangue/deuses/${god.key}`}
          className="relative mt-5 inline-flex items-center gap-2 text-sm font-semibold transition-opacity hover:opacity-80"
          style={{ color: god.color }}
        >
          Tudo sobre {god.name}: filhos, dons e curiosidades
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      {/* Ranking */}
      <div className="rounded-[28px] bg-glass p-6 sm:p-8 ring-1 ring-glass-line backdrop-blur-xl">
        <p className="font-greek text-xs font-semibold uppercase tracking-[0.25em] text-bronze">Quem mais disputou</p>
        <ul className="mt-5 grid gap-4">
          {top.map(({ god: g, pct }, i) => (
            <li key={g.key} className="flex items-center gap-3">
              {godImage(g.key) ? (
                <GodMedalhao godKey={g.key} px={40} />
              ) : (
                <span
                  className="flex h-10 w-10 flex-none items-center justify-center rounded-xl"
                  style={{ background: `${g.color}22`, color: g.color }}
                >
                  <GodIcon name={g.icon} className="h-5 w-5" />
                </span>
              )}
              <div className="min-w-0 flex-1">
                <div className="flex items-baseline justify-between gap-2">
                  <Link href={`/meio-sangue/deuses/${g.key}`} className="font-greek text-ink hover:underline">
                    {g.name}
                  </Link>
                  <span className="text-sm font-semibold text-ink">{pct}%</span>
                </div>
                <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-surface-2">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${(pct / best) * 100}%` }}
                    transition={{ duration: 1, delay: 0.2 + i * 0.08, ease: EASE }}
                    className="h-full rounded-full"
                    style={{ background: g.color }}
                  />
                </div>
              </div>
            </li>
          ))}
        </ul>
        <p className="mt-5 text-xs text-mute">
          Modo {result.method === "rapido" ? "rápido" : "dos três pontos"}. Teste de fã, não oficial: vale pesquisar mais sobre a personalidade dos deuses.
        </p>

        {onRetake && onRemove && (
        <div className="mt-6 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={onRetake}
            className="inline-flex h-11 items-center gap-2 rounded-full bg-linear-to-r from-sea to-bronze px-5 text-sm font-semibold text-white cursor-pointer"
          >
            <RotateCcw className="h-4 w-4" />
            Refazer o teste
          </button>
          <button
            type="button"
            onClick={onRemove}
            className={`inline-flex h-11 items-center gap-2 rounded-full px-5 text-sm font-semibold transition-colors cursor-pointer ${
              "text-mute hover:text-[#c0392b]"
            }`}
          >
            <Trash2 className="h-4 w-4" />
            Apagar
          </button>
        </div>
        )}
      </div>
    </motion.div>
  );
}
