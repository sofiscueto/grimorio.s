import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import GuiaPagina, { Bloco, Lado, EntreAmigos } from "@/components/guia/GuiaPagina";
import { ELEMENT_TEXT, POINTS, POINT_BY_KEY, SIGNS, elementOf, formatDegree, hasPlacement, pointImage, type PointKey } from "@/lib/astro";
import { GRUPOS_PONTOS, GUIA_PONTOS } from "@/lib/guia/astros";
import { amigosDoGuia } from "@/lib/guia/amigos";
import { SIGNOS } from "@/lib/signos";

interface Props {
  params: Promise<{ ponto: string }>;
}

const isPonto = (k: string): k is PointKey => k in POINT_BY_KEY;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { ponto } = await params;
  return { title: isPonto(ponto) ? `${POINT_BY_KEY[ponto].label} · Astros` : "Astros" };
}

/** Página de um ponto do mapa (Sol, Lua, Lilith, Meio do Céu…): o que é, o que influencia e como ler em cada signo. */
export default async function PontoPage({ params }: Props) {
  const { ponto } = await params;
  if (!isPonto(ponto)) notFound();
  const p = POINT_BY_KEY[ponto];
  const g = GUIA_PONTOS[ponto];
  const grupo = GRUPOS_PONTOS.find((x) => x.key === g.grupo)!;
  const i = POINTS.findIndex((x) => x.key === ponto);
  const anterior = POINTS[(i - 1 + POINTS.length) % POINTS.length];
  const proximo = POINTS[(i + 1) % POINTS.length];
  const href = `/astros/posicoes/${ponto}`;
  const cor = "var(--color-violet)";

  const amigos = await amigosDoGuia();
  const pessoas = amigos
    ? amigos.people
        .filter((pe) => hasPlacement(pe.placements[ponto]))
        .map((pe) => {
          const pl = pe.placements[ponto]!;
          return { nome: pe.name, detalhe: `${SIGNS[pl.sign]} ${formatDegree(pl)}${pl.retrograde ? " ℞" : ""}`.trim(), href: `/astros/signos/${SIGNOS[pl.sign].key}` };
        })
    : null;

  return (
    <GuiaPagina
      voltar={{ href: "/astros/posicoes", texto: "Todas as posições" }}
      eyebrow={`Astros · ${grupo.titulo}`}
      titulo={p.label}
      subtitulo={`${g.resumo.charAt(0).toUpperCase()}${g.resumo.slice(1)}. ${g.pergunta}`}
      imagem={pointImage(ponto)}
      imagemRedonda={false}
      cor={cor}
      etiquetas={g.palavras}
      anterior={{ href: `/astros/posicoes/${anterior.key}`, texto: anterior.label }}
      proximo={{ href: `/astros/posicoes/${proximo.key}`, texto: proximo.label }}
    >
      <Lado>
        <Bloco titulo="O que é" cor={cor}>
          <p>{g.oque}</p>
        </Bloco>
        <Bloco titulo="O que influencia" cor={cor}>
          <p>{g.influencia}</p>
          <p className="mt-3 text-sm text-mute">{grupo.texto}</p>
        </Bloco>
      </Lado>

      <EntreAmigos
        titulo={`${p.label}: você e seus amigos`}
        pessoas={pessoas}
        vazio={`Ninguém entre você e seus amigos tem ${p.label} cadastrado ainda. Dá para preencher em Astros, em "Editar pessoa".`}
        voltarPara={href}
        cor={cor}
      />

      <Bloco titulo={`${p.label} em cada signo`} cor={cor}>
        <p className="mb-4 text-mute">{g.comoLer} Algumas pistas:</p>
        <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          {SIGNOS.map((s) => (
            <li key={s.key}>
              <Link href={`/astros/signos/${s.key}`} className="flex items-baseline gap-2 rounded-xl px-3 py-2 transition-colors hover:bg-surface/70">
                <span className={`font-serif text-lg font-semibold ${ELEMENT_TEXT[elementOf(s.index)]}`}>
                  {p.label} em {s.nome}
                </span>
                <span className="text-sm text-mute">{s.palavras.join(", ")}</span>
              </Link>
            </li>
          ))}
        </ul>
      </Bloco>
    </GuiaPagina>
  );
}
