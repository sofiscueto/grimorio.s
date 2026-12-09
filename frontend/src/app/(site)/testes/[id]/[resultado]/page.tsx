import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import GuiaPagina, { Bloco, Lado, Lista, NaTurma } from "@/components/guia/GuiaPagina";
import { GUIA_TESTES } from "@/lib/guia/testes";
import { turmaDoGuia } from "@/lib/guia/turma";
import { genderize } from "@/lib/semideuses";
import { TESTES, categoriaDe, isTesteId, resultadosDe, type TesteResult } from "@/lib/testes";

interface Props {
  params: Promise<{ id: string; resultado: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id, resultado } = await params;
  if (!isTesteId(id)) return { title: "Testes" };
  const c = categoriaDe(TESTES[id], resultado);
  return { title: c ? `${c.name} · ${TESTES[id].titulo}` : TESTES[id].titulo };
}

/** Um resultado possível de um teste: o que ele quer dizer, fortes, desafios, dia a dia e quem da turma tirou. */
export default async function ResultadoPage({ params }: Props) {
  const { id, resultado } = await params;
  if (!isTesteId(id)) notFound();
  const def = TESTES[id];
  const lista = resultadosDe(def);
  const c = lista.find((r) => r.key === resultado);
  const guia = GUIA_TESTES[id][resultado];
  if (!c || !guia) notFound();
  const i = lista.indexOf(c);
  const anterior = lista[(i - 1 + lista.length) % lista.length];
  const proximo = lista[(i + 1) % lista.length];
  const n = (t: string) => genderize(t, "n");
  const href = `/testes/${id}/${resultado}`;

  const turma = await turmaDoGuia<TesteResult>(id);
  const nomes = new Map(turma?.people.map((p) => [p.id, p.name]));
  const validos = turma?.results.filter((r) => nomes.has(r.person_id)) ?? [];
  const tiraram = turma ? validos.filter((r) => r.result.result === resultado).map((r) => ({ nome: nomes.get(r.person_id)!, detalhe: pct(r.result, resultado) })) : null;
  // Quem ficou perto: segundo lugar (testes de categorias) ou "entre" duas facções
  const perto =
    turma && !def.eixos
      ? validos
          .filter((r) => r.result.result !== resultado && (r.result.second === resultado || (r.result.extra?.entre ?? "").split(",").includes(resultado)))
          .map((r) => ({ nome: nomes.get(r.person_id)!, detalhe: pct(r.result, resultado) }))
      : [];

  const titulo = def.eixos ? `${c.key}` : c.name;
  return (
    <GuiaPagina
      voltar={{ href: `/testes/${id}`, texto: def.titulo }}
      eyebrow={`${def.titulo} · Resultados`}
      titulo={titulo}
      subtitulo={c.sub ? n(c.sub) : undefined}
      imagem={c.imagem}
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
          <Lista itens={guia.fortes} cor={c.color} />
        </Bloco>
        <Bloco titulo="Desafios" cor={c.color}>
          <Lista itens={guia.desafios} cor={c.color} />
        </Bloco>
      </Lado>
      {guia.historia ? (
        <Lado>
          <Bloco titulo="No dia a dia" cor={c.color}>
            <p>{guia.diaADia}</p>
          </Bloco>
          <Bloco titulo="Na história" cor={c.color}>
            <p>{guia.historia}</p>
          </Bloco>
        </Lado>
      ) : (
        <Bloco titulo="No dia a dia" cor={c.color}>
          <p>{guia.diaADia}</p>
        </Bloco>
      )}
      {def.eixos && (
        <Bloco titulo="As quatro letras" cor={c.color}>
          <Lista
            itens={c.key.split("").map((l) => {
              const polo = categoriaDe(def, l);
              return polo ? `${l}: ${polo.name}. ${n(polo.description)}` : l;
            })}
            cor={c.color}
          />
        </Bloco>
      )}
      <NaTurma titulo="Na sua turma" pessoas={tiraram} vazio="Ninguém da sua turma tirou esse resultado ainda." voltarPara={href} cor={c.color} />
      {perto.length > 0 && <NaTurma titulo="Ficaram perto" pessoas={perto} vazio="" voltarPara={href} cor={c.color} />}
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
