import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Simbolo, { SOBRA_PERSONAGEM, temPersonagem } from "@/components/testes/Simbolo";
import TesteEmBreve from "@/components/testes/TesteEmBreve";
import GuiaPagina, { Bloco, Lado, Lista, EntreAmigos } from "@/components/guia/GuiaPagina";
import { GUIA_TESTES } from "@/lib/guia/testes";
import { amigosDoGuia } from "@/lib/guia/amigos";
import { genderizeAmbos } from "@/lib/semideuses";
import { INDISPONIVEIS, TESTES, categoriaDe, isTesteId, polosDoResultado, resultadosDe, type TesteResult } from "@/lib/testes";

interface Props {
  params: Promise<{ id: string; resultado: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id, resultado } = await params;
  if (!isTesteId(id)) return { title: "Testes" };
  const c = categoriaDe(TESTES[id], resultado);
  return { title: c ? `${c.name} · ${TESTES[id].titulo}` : TESTES[id].titulo };
}

/** Um resultado possível de um teste: o que ele quer dizer, fortes, desafios, dia a dia e quem dos seus amigos tirou. */
export default async function ResultadoPage({ params }: Props) {
  const { id, resultado } = await params;
  if (!isTesteId(id)) notFound();
  if (INDISPONIVEIS.has(id)) return <TesteEmBreve titulo={TESTES[id].titulo} />;
  const def = TESTES[id];
  const lista = resultadosDe(def);
  const c = lista.find((r) => r.key === resultado);
  const guia = GUIA_TESTES[id][resultado];
  if (!c || !guia) notFound();
  const i = lista.indexOf(c);
  const anterior = lista[(i - 1 + lista.length) % lista.length];
  const proximo = lista[(i + 1) % lista.length];
  const n = genderizeAmbos;
  const href = `/testes/${id}/${resultado}`;

  const amigos = await amigosDoGuia<TesteResult>(id);
  const nomes = new Map(amigos?.people.map((p) => [p.id, p.name]));
  const validos = amigos?.results.filter((r) => nomes.has(r.person_id)) ?? [];
  // Testes de dois resultados (Red flag e green flag): o segundo resultado também conta como "tirou"
  const tirou = (r: { result: TesteResult }) => r.result.result === resultado || (!!def.par && r.result.second === resultado);
  const tiraram = amigos ? validos.filter(tirou).map((r) => ({ nome: nomes.get(r.person_id)!, detalhe: pct(r.result, resultado) })) : null;
  // Quem ficou perto: segundo lugar (testes de categorias) ou "entre" duas facções
  const perto =
    amigos && !def.eixos && !def.par
      ? validos
          .filter((r) => r.result.result !== resultado && (r.result.second === resultado || (r.result.extra?.entre ?? "").split(",").includes(resultado)))
          .map((r) => ({ nome: nomes.get(r.person_id)!, detalhe: pct(r.result, resultado) }))
      : [];

  return (
    <GuiaPagina
      voltar={{ href: `/testes/${id}`, texto: def.titulo }}
      eyebrow={`${def.titulo} · Resultados`}
      titulo={c.name}
      subtitulo={c.sub ? n(c.sub) : undefined}
      imagem={c.imagem}
      visual={
        temPersonagem(c, 176) ? (
          <span className="flex-none" style={{ paddingTop: Math.round(176 * SOBRA_PERSONAGEM) }}>
            <Simbolo c={c} px={176} className="shadow-[0_24px_60px_-24px_rgb(0_0_0/0.8)]" />
          </span>
        ) : undefined
      }
      cor={c.color}
      etiquetas={[def.pergunta]}
      anterior={{ href: `/testes/${id}/${anterior.key}`, texto: anterior.name }}
      proximo={{ href: `/testes/${id}/${proximo.key}`, texto: proximo.name }}
    >
      <Bloco titulo="O que esse resultado quer dizer" cor={c.color}>
        <p>{n(c.description)}</p>
      </Bloco>
      <Lado>
        <Bloco titulo="Pontos fortes" cor={c.color}>
          <Lista itens={guia.fortes.map(n)} cor={c.color} />
        </Bloco>
        <Bloco titulo="Desafios" cor={c.color}>
          <Lista itens={guia.desafios.map(n)} cor={c.color} />
        </Bloco>
      </Lado>
      {guia.historia ? (
        <Lado>
          <Bloco titulo="No dia a dia" cor={c.color}>
            <p>{n(guia.diaADia)}</p>
          </Bloco>
          <Bloco titulo="Na história" cor={c.color}>
            <p>{n(guia.historia)}</p>
          </Bloco>
        </Lado>
      ) : (
        <Bloco titulo="No dia a dia" cor={c.color}>
          <p>{n(guia.diaADia)}</p>
        </Bloco>
      )}
      {def.eixos && (
        <Bloco titulo={def.eixos.length === 4 ? "As quatro letras" : "Os eixos"} cor={c.color}>
          <Lista
            itens={polosDoResultado(def, c.key).map((polo) => `${polo.sigla ?? polo.key}: ${polo.name}. ${n(polo.description)}`)}
            cor={c.color}
          />
        </Bloco>
      )}
      <EntreAmigos titulo="Entre você e seus amigos" pessoas={tiraram} vazio="Ninguém entre você e seus amigos tirou esse resultado ainda." voltarPara={href} cor={c.color} />
      {perto.length > 0 && <EntreAmigos titulo="Ficaram perto" pessoas={perto} vazio="" voltarPara={href} cor={c.color} />}
      <p className="text-center text-sm text-mute">
        <Link href={`/testes/${id}`} className="underline decoration-dotted underline-offset-4 hover:text-ink">
          Fazer o teste {def.titulo}
        </Link>
      </p>
    </GuiaPagina>
  );
}

function pct(r: TesteResult, key: string) {
  const v = r.scores[key];
  return typeof v === "number" && !Number.isNaN(v) ? `${v}%` : undefined;
}
