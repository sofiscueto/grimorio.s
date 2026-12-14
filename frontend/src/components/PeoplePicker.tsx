"use client";

import { motion } from "framer-motion";
import { Users } from "lucide-react";
import type { Person } from "@/types";

interface Props {
  people: Person[];
  currentId: number | null;
  onSelect: (id: number) => void;
  /** Identificador único da animação da pílula (um por página). */
  layoutId: string;
  /** Classe da pílula ativa (cor de cada mundo). */
  activeClass: string;
  /** Algo pequeno antes do nome (ex.: brasão, ícone do deus). */
  badge?: (person: Person, active: boolean) => React.ReactNode;
  /** Classes extras da fileira (ex.: centralizar). */
  className?: string;
  /** Algo no fim da mesma fileira (ex.: botão de adicionar), alinhado com as pílulas. */
  children?: React.ReactNode;
}

export default function PeoplePicker({ people, currentId, onSelect, layoutId, activeClass, badge, className = "", children }: Props) {
  return (
    // No celular a fileira rola de lado (flex-1 e min-w-0 deixam ela do tamanho da tela, mesmo dentro de um bloco centralizado).
    // Centraliza pelas margens automáticas: quando sobra espaço fica no meio; quando não cabe, começa da primeira pessoa.
    <nav
      aria-label="Pessoas"
      className={`-mx-5 flex min-w-0 flex-1 gap-2 overflow-x-auto overscroll-x-contain px-5 py-1.5 [scrollbar-width:none] max-md:*:first:ml-auto max-md:*:last:mr-auto md:mx-0 md:flex-wrap md:justify-center md:overflow-visible md:px-1 ${className}`}
    >
      {people.map((p) => {
        const active = p.id === currentId;
        return (
          <button
            key={p.id}
            type="button"
            aria-pressed={active}
            onClick={() => onSelect(p.id)}
            className={`relative flex h-11 flex-none items-center gap-2 rounded-full px-4 text-[0.9375rem] font-semibold transition-colors cursor-pointer ${
              active ? "text-white" : "bg-surface/70 text-ink ring-1 ring-line hover:ring-ink/30 backdrop-blur"
            }`}
          >
            {active && (
              <motion.span
                layoutId={layoutId}
                className={`absolute inset-0 rounded-full shadow-lg ${activeClass}`}
                transition={{ type: "spring", stiffness: 380, damping: 32 }}
              />
            )}
            {badge && <span className="relative flex items-center">{badge(p, active)}</span>}
            <span className="relative">{p.name}</span>
            {/* amigo: aparece para ver, com um ícone discreto */}
            {p.owner === "friend" && <Users aria-label="amigo" className="relative h-3.5 w-3.5 opacity-60" />}
          </button>
        );
      })}
      {children}
    </nav>
  );
}
