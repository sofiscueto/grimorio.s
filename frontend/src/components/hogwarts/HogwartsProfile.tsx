"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Bird, Cat, PawPrint, Rat, RotateCcw, ScrollText, Sparkles, Trash2, Wand2, type LucideIcon } from "lucide-react";
import type { Person } from "@/types";
import {
  CORES,
  HOUSES,
  PETS,
  WOODS,
  coreHint,
  coreImage,
  houseText,
  patronusHint,
  patronusImage,
  petImage,
  slug,
  wandImage,
  woodHint,
  type HogwartsResult,
} from "@/lib/hogwarts";
import { nomePatrono, patronoForma } from "@/lib/patronos";
import HouseCrest from "./HouseCrest";
import WandArt from "./WandArt";

const EASE = [0.22, 1, 0.36, 1] as const;

/** Ícone fino de reserva enquanto o mascote não tem ilustração. */
const PET_ICONS: Record<string, LucideIcon> = { Coruja: Bird, Gato: Cat, Rato: Rat };

/** Resultado de um teste de Hogwarts (personagem, família), resumido no servidor para o cartão. */
export interface ResumoTeste {
  nome: string;
  sub?: string;
  imagem?: string;
  cor: string;
  href: string;
}

/** Por pessoa; null quando o teste ainda está "Em breve" (o quadro não aparece). */
export interface TestesHogwarts {
  personagem: Record<number, ResumoTeste> | null;
  familia: Record<number, ResumoTeste> | null;
}

interface Props {
  person: Person;
  result: HogwartsResult;
  onSorting: () => void;
  onWand: () => void;
  onPatronus: () => void;
  onOfficial: () => void;
  onPet: (pet: string) => Promise<void>;
  onRemove: () => Promise<void>;
  /** Perfil de um amigo: só ver (sem refazer, editar, apagar nem trocar o mascote). */
  somenteLeitura?: boolean;
  /** Resultado nos testes de personagem e família: undefined = ainda não fez; null = teste ainda "Em breve" (some). */
  personagem?: ResumoTeste | null;
  familia?: ResumoTeste | null;
}

export default function HogwartsProfile({ person, result, onSorting, onWand, onPatronus, onOfficial, onPet, onRemove, somenteLeitura = false, personagem, familia }: Props) {
  const house = HOUSES[result.house];
  const wand = result.wand ?? {};
  const hasWand = !!(wand.wood || wand.core);

  return (
    <motion.div
      key={`${person.id}-${result.house}`}
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: EASE }}
      className="grid grid-cols-1 gap-10 rounded-[28px] bg-surface/80 p-6 ring-1 ring-gold/25 backdrop-blur-xl shadow-[0_40px_90px_-50px_rgb(0_0_0/0.8)] sm:p-10 lg:grid-cols-[260px_minmax(0,1fr)]"
    >
      {/* Identidade */}
      <div className="flex flex-col items-center justify-center text-center">
        <p className="font-serif text-3xl font-semibold uppercase tracking-wide text-ink">{person.name}</p>
        <p className="house-text mt-1 text-sm font-semibold uppercase tracking-[0.2em]" style={houseText(result.house)}>
          {house.name}
        </p>
        {result.source === "oficial" ? (
          <p className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-gold/15 px-3 py-1 text-xs font-semibold text-gold ring-1 ring-gold/40">
            <ScrollText className="h-3.5 w-3.5" />
            Resultado do site oficial
          </p>
        ) : (
          <p className="mt-2 text-xs text-mute">Pelo teste do Grimório. O resultado do site oficial vale mais.</p>
        )}
        <motion.div initial={{ scale: 0.85, rotate: -6 }} animate={{ scale: 1, rotate: 0 }} transition={{ type: "spring", stiffness: 140, damping: 12 }}>
          <HouseCrest house={result.house} className="mt-6 h-56 w-48 drop-shadow-[0_18px_30px_rgb(0_0_0/0.45)]" />
        </motion.div>
        {!somenteLeitura && (
        <div className="mt-6 flex w-full flex-col gap-2">
          <button
            type="button"
            onClick={onSorting}
            className="inline-flex h-10 items-center justify-center gap-2 rounded-full ring-1 ring-ink/25 text-sm font-semibold text-ink hover:ring-gold/70 cursor-pointer"
          >
            <RotateCcw className="h-4 w-4" />
            Refazer a seleção
          </button>
          <button
            type="button"
            onClick={onOfficial}
            className="inline-flex h-10 items-center justify-center gap-2 rounded-full ring-1 ring-ink/25 text-sm font-semibold text-ink hover:ring-gold/70 cursor-pointer"
          >
            <ScrollText className="h-4 w-4" />
            {result.source === "oficial" ? "Editar o oficial" : "Guardar o resultado oficial"}
          </button>
          <button
            type="button"
            onClick={onRemove}
            className={`inline-flex h-10 items-center justify-center gap-2 rounded-full text-sm font-semibold transition-colors cursor-pointer ${
              "text-mute hover:text-[#a6192e]"
            }`}
          >
            <Trash2 className="h-4 w-4" />
            Apagar
          </button>
        </div>
        )}
      </div>

      <div className="grid content-start gap-6">
        <div className="grid grid-cols-1 gap-6 pt-12 sm:grid-cols-3 sm:gap-4">
          {/* Casa */}
          <Card label="Casa" medallion={<HouseCrest house={result.house} className="h-28 w-24 drop-shadow-[0_10px_18px_rgb(0_0_0/0.45)]" />}>
            <Title href={`/hogwarts/casas/${result.house}`}>{house.name}</Title>
            <p className="mt-3 text-sm text-mute">{house.values.join(", ")}</p>
            <p className="mt-1 text-xs text-mute/80">
              {house.animal} · {house.element}
            </p>
          </Card>

          {/* Patrono */}
          <Card label="Patrono" medallion={<PatronusMedallion name={result.patronus} />}>
            {result.patronus ? (
              <>
                <Title href={patronoForma(result.patronus) ? `/hogwarts/patronos/${slug(patronoForma(result.patronus)!.name)}` : undefined}>{nomePatrono(result.patronus)}</Title>
                {patronusHint(result.patronus) && <p className="mt-3 text-sm text-mute first-letter:uppercase">{patronusHint(result.patronus)}</p>}
                {patronoDe(result.patronus) && <p className="mt-1 text-xs text-mute/80">Mesmo patrono de {patronoDe(result.patronus)}</p>}
                {!somenteLeitura && <CardLink onClick={onPatronus}>Conjurar de novo</CardLink>}
              </>
            ) : somenteLeitura ? (
              <p className="text-sm text-mute">Ainda não conjurou o patrono.</p>
            ) : (
              <CardButton onClick={onPatronus} icon={<Sparkles className="h-4 w-4" />}>
                Conjurar meu patrono
              </CardButton>
            )}
          </Card>

          {/* Varinha */}
          <Card label="Varinha" medallion={<WandMedallion wood={wand.wood} length={wand.length} />}>
            {hasWand ? (
              <>
                <Title href={WOODS.some((w) => w.name === wand.wood) ? `/hogwarts/varinhas/${slug(wand.wood!)}` : undefined}>{wand.wood}</Title>
                <p className="mt-3 text-sm leading-relaxed text-mute">
                  {[wand.core, wand.length, wand.flexibility].filter(Boolean).map((line) => (
                    <span key={line} className="flex items-center gap-1.5">
                      {line === wand.core && coreImage(line) && (
                        <span className="relative block h-6 w-6 flex-none overflow-hidden rounded-full">
                          <Image src={coreImage(line)!} alt="" fill sizes="24px" className="object-cover" />
                        </span>
                      )}
                      {line === wand.core && CORES.some((c) => c.name === line) ? (
                        <Link href={`/hogwarts/nucleos/${slug(line ?? "")}`} className="underline decoration-dotted underline-offset-4 hover:text-ink">
                          {line}
                        </Link>
                      ) : (
                        line
                      )}
                    </span>
                  ))}
                </p>
                {(woodHint(wand.wood) || coreHint(wand.core)) && <p className="mt-2 text-xs text-mute/80">{woodHint(wand.wood) ?? coreHint(wand.core)}</p>}
                {!somenteLeitura && <CardLink onClick={onWand}>Visitar o artesão de novo</CardLink>}
              </>
            ) : somenteLeitura ? (
              <p className="text-sm text-mute">Ainda não escolheu a varinha.</p>
            ) : (
              <CardButton onClick={onWand} icon={<Wand2 className="h-4 w-4" />}>
                Visitar o artesão
              </CardButton>
            )}
          </Card>
        </div>

        {/* Mascote */}
        <div className="flex flex-col items-center gap-5 rounded-2xl bg-surface-2/60 p-5 ring-1 ring-gold/20 sm:flex-row">
          <PetMedallion name={result.pet} />
          <div className="flex-1 text-center sm:text-left">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-mute">Mascote</p>
            {result.pet ? (
              <>
                <p className="font-serif text-3xl text-ink">{result.pet}</p>
                {!somenteLeitura && (
                  <button type="button" onClick={() => onPet("")} className="text-xs font-semibold text-gold hover:underline cursor-pointer">
                    trocar mascote
                  </button>
                )}
              </>
            ) : somenteLeitura ? (
              <p className="font-serif text-2xl text-ink">Ainda sem mascote.</p>
            ) : (
              <>
                <p className="font-serif text-2xl text-ink">Quem vai com você para a escola?</p>
                <div className="mt-3 flex flex-wrap justify-center gap-2 sm:justify-start">
                  {PETS.map((p) => {
                    const thumb = petImage(p.name);
                    return (
                      <button
                        key={p.name}
                        type="button"
                        onClick={() => onPet(p.name)}
                        className="group flex items-center gap-2 rounded-full py-1 pl-1 pr-4 text-sm font-semibold text-ink ring-1 ring-gold/40 transition-colors hover:bg-gold/10 cursor-pointer"
                      >
                        {thumb && (
                          <span className="relative h-9 w-9 overflow-hidden rounded-full ring-1 ring-gold/50">
                            <Image src={thumb} alt="" fill sizes="36px" className="object-cover transition-transform group-hover:scale-110" />
                          </span>
                        )}
                        {p.name}
                      </button>
                    );
                  })}
                </div>
              </>
            )}
          </div>
        </div>

        {/* Personagem e família (aparecem quando os testes saem do "Em breve") */}
        {(personagem !== null || familia !== null) && (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            {personagem !== null && (
              <QuadroTeste rotulo="Personagem" resumo={personagem} fazer="/hogwarts/personagem" convite="Quem você seria na história?" somenteLeitura={somenteLeitura} />
            )}
            {familia !== null && (
              <QuadroTeste rotulo="Família" resumo={familia} fazer="/hogwarts/familia" convite="De qual família bruxa você seria?" somenteLeitura={somenteLeitura} />
            )}
          </div>
        )}
      </div>
    </motion.div>
  );
}

/** Quadro do personagem ou da família: o resultado (levando à página dele) ou o convite para fazer o teste. */
function QuadroTeste({ rotulo, resumo, fazer, convite, somenteLeitura }: { rotulo: string; resumo?: ResumoTeste; fazer: string; convite: string; somenteLeitura: boolean }) {
  return (
    <div className="flex items-center gap-4 rounded-2xl bg-surface-2/60 p-5 ring-1 ring-gold/20">
      <span className="relative h-20 w-20 flex-none overflow-hidden rounded-full ring-2 ring-gold/50" style={resumo ? { boxShadow: `0 10px 30px -12px ${resumo.cor}` } : undefined}>
        {resumo?.imagem ? (
          <Image src={resumo.imagem} alt="" fill sizes="80px" className="object-cover" />
        ) : (
          <span className="flex h-full w-full items-center justify-center bg-gold/10">
            <Sparkles className="h-7 w-7 text-gold/70" strokeWidth={1.5} />
          </span>
        )}
      </span>
      <div className="min-w-0 flex-1">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-mute">{rotulo}</p>
        {resumo ? (
          <>
            <Link href={resumo.href} className="block font-serif text-2xl leading-tight text-ink hover:underline">
              {resumo.nome}
            </Link>
            {resumo.sub && <p className="mt-0.5 text-sm text-mute">{resumo.sub}</p>}
          </>
        ) : somenteLeitura ? (
          <p className="font-serif text-xl text-ink">Ainda não fez.</p>
        ) : (
          <>
            <p className="font-serif text-xl leading-tight text-ink">{convite}</p>
            <Link href={fazer} className="mt-1 inline-block text-xs font-semibold uppercase tracking-[0.15em] text-gold hover:underline">
              Fazer o teste ›
            </Link>
          </>
        )}
      </div>
    </div>
  );
}

function Card({ label, medallion, children }: { label: string; medallion: React.ReactNode; children: React.ReactNode }) {
  return (
    <div className="relative flex flex-col items-center rounded-2xl bg-surface-2/60 px-5 pb-6 pt-20 text-center ring-1 ring-gold/20">
      <div className="absolute -top-12 left-1/2 flex h-28 -translate-x-1/2 items-center justify-center">{medallion}</div>
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-mute">{label}</p>
      <div className="mt-3 flex w-full flex-1 flex-col items-center">{children}</div>
    </div>
  );
}

/** Título do cartão; com `href`, leva à página do guia (casa, varinha, patrono). */
function Title({ children, href }: { children: React.ReactNode; href?: string }) {
  const classe = "font-serif text-[1.75rem] font-semibold leading-tight text-ink";
  if (!href) return <p className={classe}>{children}</p>;
  return (
    <Link href={href} className={`${classe} underline decoration-gold/40 decoration-1 underline-offset-[6px] transition-colors hover:decoration-gold`} title="Ver no guia">
      {children}
    </Link>
  );
}

function CardLink({ onClick, children }: { onClick: () => void; children: React.ReactNode }) {
  return (
    <button type="button" onClick={onClick} className="mt-auto pt-4 text-xs font-semibold uppercase tracking-[0.15em] text-gold hover:underline cursor-pointer">
      {children} ›
    </button>
  );
}

function CardButton({ onClick, icon, children }: { onClick: () => void; icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="mt-2 inline-flex h-10 items-center gap-2 rounded-full bg-gold px-5 text-sm font-semibold text-[#1b1208] cursor-pointer"
    >
      {icon}
      {children}
    </button>
  );
}

/** Personagem dos livros com o mesmo patrono (as formas que só existem no teste do Grimório não contam). */
function patronoDe(name?: string): string | undefined {
  const de = patronoForma(name)?.de;
  return de && !de.startsWith("só ") ? de : undefined;
}

/** Círculo azul com o patrono prateado (ilustração, se houver; senão a silhueta brilhante). */
function PatronusMedallion({ name }: { name?: string }) {
  const src = patronusImage(name);
  return (
    <div className="relative h-28 w-28 overflow-hidden rounded-full bg-[radial-gradient(circle_at_50%_40%,#4f86cf,#152c5c_62%,#0a1430)] ring-1 ring-white/15 shadow-[0_0_40px_rgb(120_180_255/0.35)]">
      {src ? (
        <Image src={src} alt={`Patrono: ${name}`} fill sizes="112px" className="object-cover" />
      ) : (
        <div className="flex h-full w-full items-center justify-center text-[#e6f4ff]">
          <Sparkles className="h-10 w-10 drop-shadow-[0_0_12px_rgb(180_220_255/0.9)]" strokeWidth={1.3} />
        </div>
      )}
    </div>
  );
}

/** Círculo roxo com a varinha atravessada na diagonal, como no site oficial. */
function WandMedallion({ wood, length }: { wood?: string; length?: string }) {
  const src = wandImage(wood);
  return (
    <div className="relative flex h-28 w-28 items-center justify-center">
      <div className="absolute inset-2 rounded-full bg-[radial-gradient(circle_at_45%_40%,#8b5bd6,#4a2486_60%,#2a1450)] ring-1 ring-white/15" />
      {src ? (
        // a ilustração já vem na diagonal, com fundo transparente
        <div className="relative h-32 w-32">
          <Image src={src} alt={`Varinha de ${wood}`} fill sizes="128px" className="object-contain drop-shadow-[0_8px_10px_rgb(0_0_0/0.5)]" />
        </div>
      ) : (
        <div className="relative w-40 -rotate-[32deg]">
          <WandArt length={length} />
        </div>
      )}
    </div>
  );
}

/** Mascote em medalhão dourado: ilustração, se houver; senão um ícone fino. */
function PetMedallion({ name }: { name?: string }) {
  const src = petImage(name);
  const Icon = (name && PET_ICONS[name]) || PawPrint;
  return (
    <div className="relative h-28 w-28 flex-none overflow-hidden rounded-full bg-[radial-gradient(circle_at_50%_40%,#3a2c18,#1a130b)] ring-2 ring-gold/60 shadow-[0_10px_30px_-10px_rgb(0_0_0/0.6)]">
      {src ? (
        <Image src={src} alt={`Mascote: ${name}`} fill sizes="112px" className="object-cover" />
      ) : (
        <div className="flex h-full w-full items-center justify-center text-gold">
          <Icon className="h-10 w-10" strokeWidth={1.3} />
        </div>
      )}
    </div>
  );
}
