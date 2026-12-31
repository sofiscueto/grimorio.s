import { notFound } from "next/navigation";
import FichaResultado from "@/components/testes/FichaResultado";
import TesteEmBreve from "@/components/testes/TesteEmBreve";
import { GUIA_TESTES } from "@/lib/guia/testes";
import { amigosDoGuia } from "@/lib/guia/amigos";
import { genderizeAmbos } from "@/lib/semideuses";
import { DENTRO_DE_MUNDO, INDISPONIVEIS, TESTES, hrefTeste, polosDoResultado, resultadosDe, type TesteId, type TesteResult } from "@/lib/testes";

/** Um resultado possível de um teste: o que ele quer dizer, fortes, desafios, dia a dia e quem dos seus amigos tirou (ver FichaResultado). */
export default async function PaginaResultado({ id, resultado }: { id: TesteId; resultado: string }) {
  if (INDISPONIVEIS.has(id)) return <TesteEmBreve titulo={TESTES[id].titulo} voltar={DENTRO_DE_MUNDO[id]?.mundo} />;
  const def = TESTES[id];
  const lista = resultadosDe(def);
  const c = lista.find((r) => r.key === resultado);
  const guia = GUIA_TESTES[id][resultado];
  if (!c || !guia) notFound();
  const n = genderizeAmbos;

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
    <FichaResultado
      teste={{ titulo: def.titulo, href: hrefTeste(id), hrefDe: (key) => hrefTeste(id, key) }}
      c={c}
      lista={lista}
      sub={c.sub ? n(c.sub) : undefined}
      descricao={n(c.description)}
      fortes={guia.fortes.map(n)}
      desafios={guia.desafios.map(n)}
      diaADia={n(guia.diaADia)}
      historia={guia.historia ? n(guia.historia) : undefined}
      eixos={
        def.eixos
          ? {
              titulo: def.eixos.length === 4 ? "As quatro letras" : "Os eixos",
              itens: polosDoResultado(def, c.key).map((polo) => `${polo.sigla ?? polo.key}: ${polo.name}. ${n(polo.description)}`),
            }
          : undefined
      }
      tiraram={tiraram}
      perto={perto}
    />
  );
}

function pct(r: TesteResult, key: string) {
  const v = r.scores[key];
  return typeof v === "number" && !Number.isNaN(v) ? `${v}%` : undefined;
}
