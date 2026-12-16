import type { Metadata } from "next";
import { notFound } from "next/navigation";
import GuiaPagina, { Bloco, Lado, Lista, EntreAmigos } from "@/components/guia/GuiaPagina";
import { godImage } from "@/components/meio/GodIcon";
import type { SemideusResult } from "@/components/meio/SemideusTest";
import { GUIA_DEUSES } from "@/lib/guia/deuses";
import { amigosDoGuia } from "@/lib/guia/amigos";
import { GODS, GOD_BY_KEY, genderize, type GodKey } from "@/lib/semideuses";

interface Props {
  params: Promise<{ deus: string }>;
}

const isGod = (k: string): k is GodKey => k in GOD_BY_KEY;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { deus } = await params;
  return { title: isGod(deus) ? `${GOD_BY_KEY[deus].name} · Meio-Sangue` : "Meio-Sangue" };
}

/** A página de um deus: quem é, como são os filhos, dons e quem dos seus amigos foi reconhecido por ele. */
export default async function DeusPage({ params }: Props) {
  const { deus } = await params;
  if (!isGod(deus)) notFound();
  const god = GOD_BY_KEY[deus];
  const guia = GUIA_DEUSES[deus];
  const i = GODS.findIndex((g) => g.key === deus);
  const anterior = GODS[(i - 1 + GODS.length) % GODS.length];
  const proximo = GODS[(i + 1) % GODS.length];
  const href = `/meio-sangue/deuses/${deus}`;

  const amigos = await amigosDoGuia<SemideusResult>("semideus");
  const nomes = new Map(amigos?.people.map((p) => [p.id, p.name]));
  const filhos = amigos
    ? amigos.results.filter((r) => r.result.parent === deus && nomes.has(r.person_id)).map((r) => ({ nome: nomes.get(r.person_id)!, detalhe: `${r.result.scores[deus] ?? 0}%` }))
    : null;
  // Quem tem esse deus entre os três mais fortes, sem ter sido reconhecido por ele
  const parecidos = amigos
    ? amigos.results
        .filter((r) => r.result.parent !== deus && nomes.has(r.person_id))
        .filter((r) => Object.entries(r.result.scores).sort((a, b) => b[1] - a[1]).slice(0, 3).some(([k]) => k === deus))
        .map((r) => ({ nome: nomes.get(r.person_id)!, detalhe: `${r.result.scores[deus] ?? 0}%` }))
    : null;

  const etiquetas = [god.cabin ? `Chalé ${god.cabin}` : "Sem chalé", ...(god.traits.length ? [`${god.traits.length} frases no teste`] : ["Fora da pontuação"])];

  return (
    <GuiaPagina
      voltar={{ href: "/meio-sangue/deuses", texto: "Todos os deuses" }}
      eyebrow="Meio-Sangue · Deuses"
      titulo={god.name}
      subtitulo={god.domain}
      imagem={godImage(deus)}
      cor={god.color}
      fonteTitulo="font-greek"
      etiquetas={etiquetas}
      anterior={{ href: `/meio-sangue/deuses/${anterior.key}`, texto: anterior.name }}
      proximo={{ href: `/meio-sangue/deuses/${proximo.key}`, texto: proximo.name }}
    >
      <Bloco titulo="Quem é" cor={god.color}>
        <p>{guia.quem}</p>
        <p className="mt-3 text-sm text-mute">Símbolos: {guia.simbolos.join(" · ")}</p>
      </Bloco>

      <Bloco titulo={god.note ? "Quem combina com essa divindade" : "Como são os filhos"} cor={god.color}>
        <p>{guia.filhos}</p>
        {god.note && <p className="mt-3 text-sm text-mute">{god.note}</p>}
      </Bloco>

      <Lado>
        <Bloco titulo="Pontos fortes" cor={god.color}>
          <Lista itens={guia.fortes} cor={god.color} />
        </Bloco>
        <Bloco titulo="Desafios" cor={god.color}>
          <Lista itens={guia.desafios} cor={god.color} />
        </Bloco>
      </Lado>

      <Lado>
        {guia.dons.length > 0 && (
          <Bloco titulo="Dons dos filhos" cor={god.color}>
            <Lista itens={guia.dons} cor={god.color} />
          </Bloco>
        )}
        <Bloco titulo="Curiosidade" cor={god.color}>
          <p>{guia.curiosidade}</p>
          {guia.conhecidos && <p className="mt-3 text-sm text-mute">Nos livros: {guia.conhecidos.join(", ")}.</p>}
        </Bloco>
      </Lado>

      {god.traits.length > 0 && (
        <Bloco titulo="Algumas frases do teste" cor={god.color}>
          <p className="mb-3 text-sm text-mute">No teste, quem se identifica com frases assim soma pontos para {god.name}:</p>
          <Lista itens={god.traits.slice(0, 6).map((t) => genderize(t, "n"))} cor={god.color} />
        </Bloco>
      )}

      <EntreAmigos
        titulo={`Filhos de ${god.name}: você e seus amigos`}
        pessoas={filhos}
        vazio={god.traits.length ? "Ninguém entre você e seus amigos foi reconhecido por essa divindade ainda." : "Essa divindade não reconhece semideuses no teste."}
        voltarPara={href}
        cor={god.color}
      />
      {parecidos && parecidos.length > 0 && <EntreAmigos titulo="Também têm um pouco dessa divindade" pessoas={parecidos} vazio="" voltarPara={href} cor={god.color} />}
    </GuiaPagina>
  );
}
