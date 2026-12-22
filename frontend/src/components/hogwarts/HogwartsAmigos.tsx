"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import type { Person } from "@/types";
import { HOUSES, HOUSE_ORDER, houseText, patronusImage, type HogwartsResult } from "@/lib/hogwarts";
import HouseCrest from "./HouseCrest";
import { nomePatrono } from "@/lib/patronos";

interface Props {
  people: Person[];
  results: Record<number, HogwartsResult>;
  onSelect: (id: number) => void;
}

/** Você e seus amigos lado a lado: quantos em cada casa e o cartão de cada pessoa. */
export default function HogwartsAmigos({ people, results, onSelect }: Props) {
  const sorted = people.filter((p) => results[p.id]);
  const missing = people.filter((p) => !results[p.id]);

  return (
    <div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {HOUSE_ORDER.map((h) => {
          const members = sorted.filter((p) => results[p.id].house === h);
          return (
            <div
              key={h}
              className="relative flex flex-col items-center overflow-hidden rounded-3xl px-4 pb-5 pt-6 text-center text-white ring-1 ring-white/15 shadow-[0_30px_60px_-40px_rgb(0_0_0/0.8)]"
              style={{ background: `linear-gradient(160deg, ${HOUSES[h].color} 0%, ${HOUSES[h].color}cc 45%, #0b0a14 100%)` }}
            >
              <div aria-hidden className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgb(255_255_255/0.18),transparent_60%)]" />
              <HouseCrest house={h} className="relative h-20 w-16 drop-shadow-[0_8px_16px_rgb(0_0_0/0.45)]" />
              <p className="relative mt-3 font-serif text-2xl font-semibold">{HOUSES[h].name}</p>
              <p className="relative text-xs uppercase tracking-[0.18em] text-white/70">
                {HOUSES[h].animal} · {HOUSES[h].element}
              </p>
              <p className="relative mt-3 min-h-[2.5em] text-sm text-white/90">
                {members.length ? members.map((m) => m.name).join(", ") : <span className="text-white/55">ninguém ainda</span>}
              </p>
            </div>
          );
        })}
      </div>

      <div className="mt-6 flex flex-wrap justify-center gap-3 [&>*]:w-full sm:[&>*]:w-[calc((100%-0.75rem)/2)] lg:[&>*]:w-[calc((100%-1.5rem)/3)]">
        {sorted.map((p, i) => {
          const r = results[p.id];
          const house = HOUSES[r.house];
          return (
            <motion.button
              key={p.id}
              type="button"
              onClick={() => onSelect(p.id)}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ delay: i * 0.05 }}
              className="parchment group flex items-center gap-4 rounded-2xl p-4 text-left ring-1 ring-glass-line transition-all hover:-translate-y-0.5 cursor-pointer"
              style={{ borderLeft: `4px solid ${house.color}` }}
            >
              <HouseCrest house={r.house} className="h-14 w-12 flex-none" />
              <div className="min-w-0 flex-1">
                <p className="font-semibold text-ink">{p.name}</p>
                <p className="house-text font-hogwarts text-lg leading-tight" style={houseText(r.house)}>
                  {house.name}
                </p>
                <p className="truncate text-xs text-mute">{[r.wand?.wood, r.wand?.core].filter(Boolean).join(" · ") || "varinha a descobrir"}</p>
              </div>
              {r.patronus &&
                (patronusImage(r.patronus) ? (
                  <span className="relative h-11 w-11 flex-none overflow-hidden rounded-full shadow-[0_0_18px_rgb(120_180_255/0.45)] ring-1 ring-white/15" title={`Patrono: ${nomePatrono(r.patronus)}`}>
                    <Image src={patronusImage(r.patronus)!} alt={`Patrono: ${nomePatrono(r.patronus)}`} fill sizes="44px" className="object-cover" />
                  </span>
                ) : (
                  <span className="flex h-11 w-11 flex-none items-center justify-center rounded-full bg-[#152c5c] text-[#e6f4ff] ring-1 ring-white/15" title={`Patrono: ${nomePatrono(r.patronus)}`}>
                    <Sparkles className="h-5 w-5 drop-shadow-[0_0_8px_rgb(180_220_255/0.9)]" strokeWidth={1.5} />
                  </span>
                ))}
            </motion.button>
          );
        })}
      </div>

      {missing.length > 0 && (
        <p className="mt-5 text-center text-sm text-mute">
          Ainda sem casa: {missing.map((p) => p.name).join(", ")}.
        </p>
      )}
    </div>
  );
}
