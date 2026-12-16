import type { Metadata } from "next";
import { cookies } from "next/headers";
import { notFound } from "next/navigation";
import TesteApp from "@/components/testes/TesteApp";
import TesteConvite from "@/components/testes/TesteConvite";
import TesteEmBreve from "@/components/testes/TesteEmBreve";
import OfflineNotice from "@/components/OfflineNotice";
import { CURRENT_COOKIE } from "@/lib/constants";
import { readSession } from "@/lib/session";
import { getPeople, getQuizResults } from "@/lib/serverApi";
import { INDISPONIVEIS, TESTES, isTesteId, type TesteResult } from "@/lib/testes";

interface Props {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  return { title: isTesteId(id) ? TESTES[id].titulo : "Testes" };
}

/** Um teste: visitantes veem a apresentação (TesteConvite); quem entrou faz o teste e vê os amigos (TesteApp). */
export default async function TestePage({ params }: Props) {
  const { id } = await params;
  if (!isTesteId(id)) notFound();
  if (INDISPONIVEIS.has(id)) return <TesteEmBreve titulo={TESTES[id].titulo} />;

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
