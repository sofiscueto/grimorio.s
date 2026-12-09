import type { Metadata } from "next";
import { notFound } from "next/navigation";
import GuiaPagina, { Bloco, Lado, Lista, NaTurma } from "@/components/guia/GuiaPagina";
import HouseCrest from "@/components/hogwarts/HouseCrest";
import { GUIA_CASAS } from "@/lib/guia/hogwarts";
import { turmaHogwarts } from "@/lib/guia/hogwarts-turma";
import { HOUSES, HOUSE_ORDER, type House } from "@/lib/hogwarts";

interface Props {
  params: Promise<{ casa: string }>;
}

const isCasa = (k: string): k is House => k in HOUSES;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { casa } = await params;
  return { title: isCasa(casa) ? `${HOUSES[casa].name} · Hogwarts` : "Hogwarts" };
}

/** Uma casa de Hogwarts: como são os alunos, fundador, fantasma, sala comunal e quem da turma é dela. */
export default async function CasaPage({ params }: Props) {
  const { casa } = await params;
  if (!isCasa(casa)) notFound();
  const h = HOUSES[casa];
  const guia = GUIA_CASAS[casa];
  const i = HOUSE_ORDER.indexOf(casa);
  const anterior = HOUSES[HOUSE_ORDER[(i + 3) % 4]];
  const proximo = HOUSES[HOUSE_ORDER[(i + 1) % 4]];
  const cor = "var(--gc)";

  const pessoas = await turmaHogwarts((r) => r.house === casa && (r.source === "oficial" ? "pelo site oficial" : ""));

  return (
    <GuiaPagina
      voltar={{ href: "/hogwarts/casas", texto: "As quatro casas" }}
      eyebrow="Hogwarts · Casas"
      titulo={h.name}
      subtitulo={h.description}
      visual={<HouseCrest house={casa} className="h-44 w-40 flex-none sm:h-52 sm:w-44" />}
      corTema={{ claro: h.color, escuro: h.light }}
      etiquetas={[`Animal: ${h.animal}`, `Elemento: ${h.element}`, ...h.values]}
      anterior={{ href: `/hogwarts/casas/${anterior.key}`, texto: anterior.name }}
      proximo={{ href: `/hogwarts/casas/${proximo.key}`, texto: proximo.name }}
    >
      <Bloco titulo="Quem é dessa casa" cor={cor}>
        <p>{guia.quem}</p>
      </Bloco>
      <Lado>
        <Bloco titulo="Pontos fortes" cor={cor}>
          <Lista itens={guia.fortes} cor={cor} />
        </Bloco>
        <Bloco titulo="Desafios" cor={cor}>
          <Lista itens={guia.desafios} cor={cor} />
        </Bloco>
      </Lado>
      <Lado>
        <Bloco titulo="Fundador" cor={cor}>
          <p>{guia.fundador}</p>
          <p className="mt-3 text-sm text-mute">Fantasma da casa: {guia.fantasma}</p>
        </Bloco>
        <Bloco titulo="Sala comunal" cor={cor}>
          <p>{guia.salaComunal}</p>
        </Bloco>
      </Lado>
      <Lado>
        <Bloco titulo="Quem foi dessa casa" cor={cor}>
          <Lista itens={guia.famosos} cor={cor} />
        </Bloco>
        <Bloco titulo="Curiosidade" cor={cor}>
          <p>{guia.curiosidade}</p>
        </Bloco>
      </Lado>
      <NaTurma titulo={`Da ${h.name} na sua turma`} pessoas={pessoas} vazio="Ninguém da sua turma foi selecionado para essa casa ainda." voltarPara={`/hogwarts/casas/${casa}`} cor={cor} />
    </GuiaPagina>
  );
}
