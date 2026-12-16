import type { Metadata } from "next";
import { notFound } from "next/navigation";
import GuiaPagina, { Bloco, Lado, EntreAmigos } from "@/components/guia/GuiaPagina";
import { GUIA_NUCLEOS } from "@/lib/guia/hogwarts";
import { amigosHogwarts } from "@/lib/guia/hogwarts-amigos";
import { TRAIT_NOMES } from "@/lib/guia/hogwarts-nomes";
import { CORES, coreImage, slug } from "@/lib/hogwarts";

interface Props {
  params: Promise<{ nucleo: string }>;
}

const COR = "#d9b24a";
const achar = (k: string) => CORES.find((c) => slug(c.name) === k);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const c = achar((await params).nucleo);
  return { title: c ? `${c.name} · Hogwarts` : "Hogwarts" };
}

/** Um núcleo de varinha: como ele é, com quem combina e quem dos seus amigos tem um. */
export default async function NucleoPage({ params }: Props) {
  const { nucleo } = await params;
  const c = achar(nucleo);
  if (!c) notFound();
  const guia = GUIA_NUCLEOS[nucleo];
  const i = CORES.indexOf(c);
  const anterior = CORES[(i + CORES.length - 1) % CORES.length];
  const proximo = CORES[(i + 1) % CORES.length];
  const amigos = await amigosHogwarts((r) => (slug(r.wand?.core ?? "") === nucleo ? (r.wand?.wood ? `madeira de ${r.wand.wood}` : "") : false));

  return (
    <GuiaPagina
      voltar={{ href: "/hogwarts/varinhas", texto: "Todas as madeiras e núcleos" }}
      eyebrow="Hogwarts · Núcleos"
      titulo={c.name}
      subtitulo={`Um núcleo ${c.hint}.`}
      imagem={coreImage(c.name)}
      cor={COR}
      etiquetas={c.traits.map((t) => TRAIT_NOMES[t])}
      anterior={{ href: `/hogwarts/nucleos/${slug(anterior.name)}`, texto: anterior.name }}
      proximo={{ href: `/hogwarts/nucleos/${slug(proximo.name)}`, texto: proximo.name }}
    >
      <Lado>
        <Bloco titulo="Como é esse núcleo" cor={COR}>
          <p>{guia.sobre}</p>
        </Bloco>
        <Bloco titulo="Com quem combina" cor={COR}>
          <p>{guia.quem}</p>
        </Bloco>
      </Lado>
      <Bloco titulo="Curiosidade" cor={COR}>
        <p>{guia.curiosidade}</p>
      </Bloco>
      <EntreAmigos titulo="Entre você e seus amigos" pessoas={amigos} vazio="Ninguém entre você e seus amigos tem uma varinha com esse núcleo ainda." voltarPara={`/hogwarts/nucleos/${nucleo}`} cor={COR} />
    </GuiaPagina>
  );
}
