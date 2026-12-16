import type { Metadata } from "next";
import { cookies } from "next/headers";
import { notFound } from "next/navigation";
import MisticoApp from "@/components/mistico/MisticoApp";
import Significados from "@/components/mistico/Significados";
import OfflineNotice from "@/components/OfflineNotice";
import TesteEmBreve from "@/components/testes/TesteEmBreve";
import { CURRENT_COOKIE } from "@/lib/constants";
import { MISTICOS, isMisticoId } from "@/lib/mistico";
import { MISTICOS_INDISPONIVEIS } from "@/lib/testes";
import { readSession } from "@/lib/session";
import { getPeople } from "@/lib/serverApi";
import type { Person } from "@/types";

interface Props {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  return { title: isMisticoId(id) ? MISTICOS[id].titulo : "Místico" };
}

/** Um cálculo do grupo Místico (aberto a visitantes, que usam só a calculadora). Quem entrou vê cada pessoa, lado a lado com os amigos. */
export default async function MisticoPage({ params }: Props) {
  const { id } = await params;
  if (!isMisticoId(id)) notFound();
  if (MISTICOS_INDISPONIVEIS.has(id)) return <TesteEmBreve titulo={MISTICOS[id].titulo} />;

  const session = await readSession();
  if (session === "offline") return <OfflineNotice />;

  let people: Person[] | null = null;
  if (session) {
    people = await getPeople(session.token).catch(() => null);
    if (!people) return <OfflineNotice />;
  }
  const savedId = session ? Number((await cookies()).get(CURRENT_COOKIE)?.value) || null : null;

  return (
    <MisticoApp key={id} id={id} people={people} initialCurrentId={savedId}>
      <Significados id={id} />
    </MisticoApp>
  );
}
