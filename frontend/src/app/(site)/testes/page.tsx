import type { Metadata } from "next";
import { Info } from "lucide-react";
import Catalogo from "@/components/Catalogo";
import OfflineNotice from "@/components/OfflineNotice";
import { SectionTitle } from "@/components/Ornament";
import type { ItemCatalogo } from "@/lib/catalogo";
import { readSession } from "@/lib/session";
import { getAllQuizResults, getPeople } from "@/lib/serverApi";
import { AVISO_FA } from "@/lib/testes";
import type { Person, QuizResult } from "@/types";

export const metadata: Metadata = { title: "Testes" };

/** Todos os testes do Grimório num lugar só (aberto a visitantes). Quem entrou vê quantos da turma já fizeram cada um. */
export default async function TestesPage() {
  const session = await readSession();
  if (session === "offline") return <OfflineNotice />;

  let data: { people: Person[]; results: QuizResult[] } | null = null;
  if (session) {
    data = await Promise.all([getPeople(session.token), getAllQuizResults(session.token)]).then(
      ([people, results]) => ({ people, results }),
      () => null
    );
    if (!data) return <OfflineNotice />;
  }

  const rodape = (item: ItemCatalogo) => {
    if (!data || !item.quiz) return undefined;
    if (!data.people.length) return "Ninguém no caderno ainda";
    const done = new Set(data.results.filter((r) => r.quiz === item.quiz).map((r) => r.person_id)).size;
    return `${done} de ${data.people.length} já fizeram`;
  };

  return (
    <main className="sky relative flex-grow overflow-hidden text-ink">
      <section className="relative mx-auto max-w-6xl px-5 pb-16 pt-28 md:px-8 md:pt-32">
        <SectionTitle
          title="Todos os testes"
          subtitle="Universos e testes de personalidade para fazer com a turma e comparar os resultados lado a lado."
          titleClass="font-serif text-5xl font-medium sm:text-6xl"
          accentClass="text-[#e879b9]"
        />
        <Catalogo rodape={rodape} />
        <p className="mx-auto mt-14 flex max-w-2xl items-start justify-center gap-2 text-center text-xs text-mute">
          <Info className="mt-0.5 h-3.5 w-3.5 flex-none" />
          {AVISO_FA} Não tem relação com os autores, estúdios ou empresas dos universos dos testes, que pertencem aos seus donos.
        </p>
      </section>
    </main>
  );
}
