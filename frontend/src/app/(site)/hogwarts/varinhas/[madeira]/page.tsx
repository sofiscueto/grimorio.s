import type { Metadata } from "next";
import { notFound } from "next/navigation";
import GuiaPagina, { Bloco, Lado, EntreAmigos } from "@/components/guia/GuiaPagina";
import { GUIA_MADEIRAS } from "@/lib/guia/hogwarts";
import { amigosHogwarts } from "@/lib/guia/hogwarts-amigos";
import { TRAIT_NOMES } from "@/lib/guia/hogwarts-nomes";
import { WOODS, slug, wandImage } from "@/lib/hogwarts";

interface Props {
  params: Promise<{ madeira: string }>;
}

const COR = "#c58b4c";
const achar = (k: string) => WOODS.find((w) => slug(w.name) === k);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const w = achar((await params).madeira);
  return { title: w ? `Varinha de ${w.name} · Hogwarts` : "Hogwarts" };
}

/** Uma madeira de varinha: como ela é, quem ela escolhe e quem dos seus amigos tem uma. */
export default async function MadeiraPage({ params }: Props) {
  const { madeira } = await params;
  const w = achar(madeira);
  if (!w) notFound();
  const guia = GUIA_MADEIRAS[madeira];
  const i = WOODS.indexOf(w);
  const anterior = WOODS[(i - 1 + WOODS.length) % WOODS.length];
  const proximo = WOODS[(i + 1) % WOODS.length];

  const amigos = await amigosHogwarts((r) =>
    slug(r.wand?.wood ?? "") === madeira ? [r.wand?.core, r.wand?.length].filter(Boolean).join(", ") : false
  );

  return (
    <GuiaPagina
      voltar={{ href: "/hogwarts/varinhas", texto: "Todas as madeiras e núcleos" }}
      eyebrow="Hogwarts · Varinhas"
      titulo={w.name}
      subtitulo={`Madeira de ${w.hint}.`}
      imagem={wandImage(w.name)}
      imagemRedonda={false}
      cor={COR}
      etiquetas={w.traits.map((t) => TRAIT_NOMES[t])}
      anterior={{ href: `/hogwarts/varinhas/${slug(anterior.name)}`, texto: anterior.name }}
      proximo={{ href: `/hogwarts/varinhas/${slug(proximo.name)}`, texto: proximo.name }}
    >
      <Lado>
        <Bloco titulo="Como é essa madeira" cor={COR}>
          <p>{guia.sobre}</p>
        </Bloco>
        <Bloco titulo="Quem ela escolhe" cor={COR}>
          <p>{guia.quem}</p>
        </Bloco>
      </Lado>
      <Bloco titulo="Na cerimônia da varinha" cor={COR}>
        <p>
          No teste do Grimório, essa madeira aparece para quem responde com mais {TRAIT_NOMES[w.traits[0]].toLowerCase()} e{" "}
          {TRAIT_NOMES[w.traits[1]].toLowerCase()}. Lembrando a regra de Olivaras: é a varinha que escolhe o bruxo.
        </p>
      </Bloco>
      <EntreAmigos titulo={`Varinhas de ${w.name} entre você e seus amigos`} pessoas={amigos} vazio="Ninguém entre você e seus amigos tem uma varinha dessa madeira ainda." voltarPara={`/hogwarts/varinhas/${madeira}`} cor={COR} />
    </GuiaPagina>
  );
}
