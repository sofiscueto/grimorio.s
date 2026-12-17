import type { Metadata } from "next";
import { cookies } from "next/headers";
import GradeHogwarts from "@/components/guia/GradeHogwarts";
import HogwartsApp from "@/components/hogwarts/HogwartsApp";
import MundoConvite from "@/components/MundoConvite";
import OfflineNotice from "@/components/OfflineNotice";
import { CURRENT_COOKIE } from "@/lib/constants";
import { MUNDO_BY_KEY } from "@/lib/mundos";
import { readSession } from "@/lib/session";
import { getPeople, getQuizResults } from "@/lib/serverApi";
import type { HogwartsResult } from "@/lib/hogwarts";
import { genderize, type Gender } from "@/lib/semideuses";
import { INDISPONIVEIS, TESTES, categoriaDe, hrefTeste, type TesteResult } from "@/lib/testes";
import type { ResumoTeste, TestesHogwarts } from "@/components/hogwarts/HogwartsProfile";

/**
 * Personagem e família de cada pessoa (testes que moram em Hogwarts), já resumidos para o cartão do perfil.
 * Teste ainda "Em breve": não aparece (null). Falha ao buscar: o cartão só fica sem o resultado.
 */
async function resumos(id: "hp-personagem" | "hp-familia", token: string): Promise<Record<number, ResumoTeste> | null> {
  if (INDISPONIVEIS.has(id)) return null;
  const lista = await getQuizResults<TesteResult>(id, token).catch(() => []);
  const def = TESTES[id];
  return Object.fromEntries(
    lista.flatMap((r) => {
      const c = categoriaDe(def, r.result.result);
      if (!c) return [];
      const g = (r.result.extra?.genero as Gender | undefined) ?? "f";
      return [[r.person_id, { nome: c.name, sub: c.sub ? genderize(c.sub, g) : undefined, imagem: c.imagemDepois ?? c.imagem, cor: c.color, href: hrefTeste(id, c.key) }]];
    }),
  );
}

export const metadata: Metadata = { title: "Hogwarts" };

export default async function HogwartsPage() {
  const session = await readSession();
  if (session === "offline") return <OfflineNotice />;
  if (!session) return (
      <MundoConvite mundo={MUNDO_BY_KEY.hogwarts}>
        <GradeHogwarts titulo="O que tem em Hogwarts" />
      </MundoConvite>
    );

  const savedId = Number((await cookies()).get(CURRENT_COOKIE)?.value) || null;
  const data = await Promise.all([
    getPeople(session.token),
    getQuizResults<HogwartsResult>("hogwarts", session.token),
    resumos("hp-personagem", session.token),
    resumos("hp-familia", session.token),
  ]).then(
    ([people, results, personagem, familia]) => ({ people, results, testes: { personagem, familia } satisfies TestesHogwarts }),
    () => null
  );
  if (!data) return <OfflineNotice />;
  return (
    <>
      <HogwartsApp people={data.people} initialResults={data.results} initialCurrentId={savedId} testes={data.testes} />
      <div id="guia" className="bg-bg pt-16">
        <GradeHogwarts />
      </div>
    </>
  );
}
