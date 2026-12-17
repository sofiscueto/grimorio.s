import { cookies } from "next/headers";
import TesteApp from "@/components/testes/TesteApp";
import TesteConvite from "@/components/testes/TesteConvite";
import TesteEmBreve from "@/components/testes/TesteEmBreve";
import OfflineNotice from "@/components/OfflineNotice";
import { CURRENT_COOKIE } from "@/lib/constants";
import { readSession } from "@/lib/session";
import { getPeople, getQuizResults } from "@/lib/serverApi";
import { DENTRO_DE_MUNDO, INDISPONIVEIS, TESTES, type TesteId, type TesteResult } from "@/lib/testes";

/**
 * Um teste: visitantes veem a apresentação (TesteConvite); quem entrou faz o teste e vê os amigos (TesteApp).
 * Usada por /testes/<id> e pelos testes que moram dentro de um mundo (ex.: /hogwarts/personagem).
 */
export default async function PaginaTeste({ id }: { id: TesteId }) {
  if (INDISPONIVEIS.has(id)) return <TesteEmBreve titulo={TESTES[id].titulo} voltar={DENTRO_DE_MUNDO[id]?.mundo} />;

  const session = await readSession();
  if (session === "offline") return <OfflineNotice />;
  if (!session) return <TesteConvite def={TESTES[id]} />;

  const savedId = Number((await cookies()).get(CURRENT_COOKIE)?.value) || null;
  const data = await Promise.all([getPeople(session.token), getQuizResults<TesteResult>(id, session.token)]).then(
    ([people, results]) => ({ people, results }),
    () => null
  );
  if (!data) return <OfflineNotice />;
  return <TesteApp key={id} testeId={id} people={data.people} initialResults={data.results} initialCurrentId={savedId} />;
}
