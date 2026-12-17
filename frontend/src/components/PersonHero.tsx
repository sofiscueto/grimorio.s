"use client";

import { LUNA_DISPONIVEL } from "@/lib/luna";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowDown, MessageCircleHeart, PencilLine, Plus } from "lucide-react";
import type { Person } from "@/types";
import {
  BIG_THREE,
  ELEMENTS,
  ELEMENT_BG,
  ELEMENT_LABEL,
  ELEMENT_TEXT,
  POINT_BY_KEY,
  SIGN_GLYPHS,
  SIGNS,
  elementBalance,
  elementOf,
  formatDegree,
  hasPlacement,
  pointImage,
} from "@/lib/astro";
import HeroBackground from "./HeroBackground";
import ChartWheel from "./ChartWheel";
import Ornament from "./Ornament";
import PeoplePicker from "./PeoplePicker";

const EASE = [0.22, 1, 0.36, 1] as const;

interface Props {
  people: Person[];
  current: Person | null;
  onSelect: (id: number) => void;
  onAdd: () => void;
  onEdit: () => void;
  onAsk: () => void;
}

export default function PersonHero({ people, current, onSelect, onAdd, onEdit, onAsk }: Props) {
  return (
    <section id="mapa" className="relative overflow-hidden">
      <div className="dark absolute inset-0 bg-[#0a0616]">
        <HeroBackground desktop="/images/astros-bg.webp" mobile="/images/astros-bg-mobile.webp" desktopPosition="object-[20%_center] lg:object-left" />
        <div aria-hidden className="absolute inset-x-0 top-0 h-40 bg-linear-to-b from-[#07040f]/80 to-transparent" />
        {/* no celular as ruínas ficam atrás do texto: escurece um pouco para dar leitura */}
        <div aria-hidden className="absolute inset-0 bg-[#07040f]/45 lg:bg-transparent" />
      </div>
      {/* passagem suave do céu para o fundo da página (claro ou escuro) */}
      <div aria-hidden className="absolute inset-x-0 bottom-0 h-56 bg-linear-to-b from-transparent via-bg/60 to-bg" />

      <div className="dark relative mx-auto max-w-[1500px] px-5 pb-36 pt-28 text-ink md:px-8 md:pt-36">
        {/* no computador: cartão da pessoa | roda do mapa no centro | texto (lado direito, céu mais escuro e fácil de ler) */}
        <div className="grid grid-cols-1 items-center justify-items-center gap-10 xl:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] xl:gap-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: EASE }}
            className="max-w-md text-center xl:order-3 xl:justify-self-start xl:text-left"
          >
            <Ornament className="text-[#d9c2ff] xl:!mx-0" width={70} />
            <h1 className="mt-5 font-serif text-[3.4rem] font-medium leading-[0.95] tracking-tight drop-shadow-[0_4px_24px_rgb(0_0_0/0.6)] sm:text-7xl xl:text-[4rem] 2xl:text-[4.4rem]">
              O céu de <em className="font-medium text-[#b79bff]">cada um</em>
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-white/70">
              O céu de cada amigo, num caderno só. Explore o mapa, compare as posições e pergunte o que os astros dizem.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3 xl:justify-start">
              <a
                href="#posicoes"
                className="group inline-flex h-12 items-center gap-2 rounded-full bg-[#b79bff] px-7 text-[0.9375rem] font-semibold text-[#160b2c] transition-colors hover:bg-[#cbb6ff]"
              >
                Explorar o mapa
                <ArrowDown className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
              </a>
              {current && LUNA_DISPONIVEL && (
                <button
                  type="button"
                  onClick={onAsk}
                  className="inline-flex h-12 items-center gap-2 rounded-full px-6 text-[0.9375rem] font-semibold text-white ring-1 ring-white/25 transition-colors hover:bg-white/10 cursor-pointer"
                >
                  <MessageCircleHeart className="h-4 w-4" />
                  Perguntar sobre {current.name}
                </button>
              )}
            </div>
          </motion.div>

          {current ? (
            <>
              <div className="w-full max-w-[440px] xl:order-2 xl:w-[440px]">
                <ChartWheel person={current} />
              </div>
              <div className="flex w-full justify-center xl:order-1 xl:justify-self-end xl:justify-end">
                <AnimatePresence mode="wait">
                  <ProfileCard key={current.id} person={current} onEdit={onEdit} />
                </AnimatePresence>
              </div>
            </>
          ) : (
            <div className="rounded-3xl bg-white/5 p-10 text-center ring-1 ring-white/10 backdrop-blur-xl xl:col-span-2">
              <p className="font-serif text-3xl text-white">Nenhum mapa por aqui ainda</p>
              <p className="mt-2 text-white/60">Adicione a primeira pessoa para começar o caderno.</p>
            </div>
          )}
        </div>

        {/* de quem é o céu: centralizado embaixo de tudo */}
        <div className="mt-14 flex flex-col items-center">
          <p className="mb-4 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-white/55">
            <span aria-hidden className="h-px w-8 bg-white/20" />
            De quem é o céu
            <span aria-hidden className="h-px w-8 bg-white/20" />
          </p>
          <div className="w-full max-w-4xl">
            <PeoplePicker
              className="md:justify-center"
              people={people}
              currentId={current?.id ?? null}
              onSelect={onSelect}
              layoutId="astro-person"
              activeClass="bg-[#5a3bc2] shadow-[#5a3bc2]/40"
              badge={(p, active) => {
                const sun = p.placements.sol;
                return hasPlacement(sun) ? (
                  <span className={`sym text-base ${active ? "text-white/90" : ELEMENT_TEXT[elementOf(sun.sign)]}`}>{SIGN_GLYPHS[sun.sign]}</span>
                ) : null;
              }}
            >
              <button
              type="button"
              onClick={onAdd}
              className="flex h-11 flex-none items-center gap-1.5 rounded-full border border-dashed border-white/30 px-4 text-[0.9375rem] font-semibold text-white/60 transition-colors hover:border-[#b79bff] hover:text-[#b79bff] cursor-pointer"
            >
                <Plus className="h-4 w-4" />
                Pessoa
              </button>
            </PeoplePicker>
          </div>
        </div>
      </div>
    </section>
  );
}

function ProfileCard({ person, onEdit }: { person: Person; onEdit: () => void }) {
  const balance = elementBalance(person.placements);
  const total = ELEMENTS.reduce((s, e) => s + balance[e], 0);
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.5, ease: EASE }}
      className="relative w-full max-w-sm flex-none rounded-3xl bg-[#120a24]/80 p-6 ring-1 ring-white/10 backdrop-blur-xl xl:w-80"
    >
      <p className="font-serif text-3xl leading-none text-white">{person.name}</p>
      <p className="mt-1 text-sm text-white/50">{[person.relation, person.birth_info].filter(Boolean).join(" · ") || "sem dados de nascimento"}</p>
      <ul className="mt-5 grid gap-3">
        {BIG_THREE.map(({ key }) => {
          const p = person.placements[key];
          const point = POINT_BY_KEY[key];
          return (
            <li key={key} className="flex items-center gap-3">
              {pointImage(key) ? (
                <span className={`relative block h-10 w-10 flex-none ${hasPlacement(p) ? "" : "opacity-40"}`}>
                  <Image src={pointImage(key)!} alt="" fill sizes="40px" className="object-contain" />
                </span>
              ) : (
                <span className={`sym flex h-8 w-8 flex-none items-center justify-center rounded-full bg-white/5 text-[0.9375rem] ring-1 ring-white/10 ${hasPlacement(p) ? ELEMENT_TEXT[elementOf(p.sign)] : "text-white/40"}`}>
                  {point.glyph}
                </span>
              )}
              <span className="text-[0.9375rem] text-white/90">
                {point.label}{" "}
                {hasPlacement(p) ? (
                  <>
                    <span className="text-white/50">em</span> {SIGNS[p.sign]} <span className="text-xs text-white/40">{formatDegree(p)}</span>
                  </>
                ) : (
                  <span className="text-white/40">—</span>
                )}
              </span>
            </li>
          );
        })}
      </ul>
      {total > 0 && (
        <div className="mt-5 border-t border-white/10 pt-4">
          <div className="flex h-1.5 overflow-hidden rounded-full bg-white/10">
            {ELEMENTS.map((e) => (balance[e] ? <span key={e} className={ELEMENT_BG[e]} style={{ width: `${(balance[e] / total) * 100}%` }} /> : null))}
          </div>
          <p className="mt-2 flex flex-wrap gap-x-3 text-xs text-white/50">
            {ELEMENTS.map((e) => (
              <span key={e}>
                {ELEMENT_LABEL[e]} <strong className="text-white/80">{balance[e]}</strong>
              </span>
            ))}
          </p>
        </div>
      )}
      {person.owner === "friend" ? (
        // perfil de um amigo: só ver
        <p className="mt-5 text-sm text-white/55">Perfil de {person.owner_name ?? person.name}. Só a própria pessoa edita.</p>
      ) : (
        <button type="button" onClick={onEdit} className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#b79bff] hover:text-[#cbb6ff] cursor-pointer">
          <PencilLine className="h-4 w-4" />
          {person.is_self ? "Editar meus dados" : "Editar pessoa"}
        </button>
      )}
    </motion.div>
  );
}
