"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import type { Person } from "@/types";
import { ELEMENT_SOFT, ELEMENT_TEXT, POINTS, SIGNS, elementOf, formatDegree, hasPlacement, pointImage } from "@/lib/astro";
import { SIGNOS } from "@/lib/signos";
import { SectionTitle } from "./Ornament";

export default function Positions({ person }: { person: Person | null }) {
  if (!person) return null;
  const points = POINTS.filter((p) => hasPlacement(person.placements[p.key]));

  return (
    <section id="posicoes" className="relative px-5 md:px-8 py-16 md:py-20">
      <div className="mx-auto max-w-7xl">
        <SectionTitle
          title={
            <>
              Todas as posições de <em className="text-violet">{person.name}</em>
            </>
          }
          subtitle="A cor de cada signo mostra o elemento: fogo, terra, ar ou água. Clique em uma posição ou num signo para entender o que ele quer dizer."
        />

        {points.length === 0 ? (
          <p className="text-center text-mute">Nenhuma posição cadastrada ainda.</p>
        ) : (
          <div className="mx-auto flex max-w-6xl flex-wrap justify-center gap-3">
            {points.map((point, i) => {
              const p = person.placements[point.key]!;
              const el = elementOf(p.sign);
              return (
                <motion.div
                  key={`${person.id}-${point.key}`}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.45, delay: (i % 4) * 0.04 }}
                  className="group flex w-full items-center gap-4 rounded-2xl bg-surface/70 p-4 ring-1 ring-line backdrop-blur transition-colors hover:ring-violet/50 sm:w-[calc(50%-6px)] lg:w-[calc(25%-9px)]"
                >
                  {pointImage(point.key) ? (
                    <span className="relative block h-14 w-14 flex-none">
                      <Image src={pointImage(point.key)!} alt="" fill sizes="56px" className="object-contain drop-shadow-sm" />
                    </span>
                  ) : (
                    <span className={`sym flex h-14 w-14 flex-none items-center justify-center rounded-full text-lg ${ELEMENT_SOFT[el]} ${ELEMENT_TEXT[el]}`}>
                      {point.glyph}
                    </span>
                  )}
                  <div className="min-w-0">
                    <Link href={`/astros/posicoes/${point.key}`} className="font-semibold text-ink hover:underline">
                      {point.label}
                    </Link>
                    <p className="text-sm text-mute">
                      em{" "}
                      <Link href={`/astros/signos/${SIGNOS[p.sign].key}`} className={`${ELEMENT_TEXT[el]} hover:underline`}>
                        {SIGNS[p.sign]}
                      </Link>
                      {p.retrograde && <span className="ml-1.5 text-xs font-semibold text-coral">℞</span>}
                    </p>
                    {p.degree != null && <p className="text-xs text-mute/80">{formatDegree(p)}</p>}
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
