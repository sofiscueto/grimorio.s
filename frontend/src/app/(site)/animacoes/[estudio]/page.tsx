import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Info } from "lucide-react";
import { CatalogoCard } from "@/components/Catalogo";
import FundoCapa from "@/components/FundoCapa";
import { SectionTitle } from "@/components/Ornament";
import { ESTUDIOS, FILMES_DREAMWORKS, FILMES_PIXAR, type Estudio } from "@/lib/testes/animacoes/lista";
import { AVISO_FA, CAPAS, INDISPONIVEIS, TESTES, type TesteId } from "@/lib/testes";

interface Props {
  params: Promise<{ estudio: string }>;
}

const ehEstudio = (e: string): e is Estudio => e in ESTUDIOS;

/** Os filmes de cada estúdio. Divertida Mente (o teste "emocoes", que já existia) aparece junto com a Pixar. */
const FILMES: Record<Estudio, TesteId[]> = { pixar: [...FILMES_PIXAR, "emocoes"], dreamworks: [...FILMES_DREAMWORKS] };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { estudio } = await params;
  return { title: ehEstudio(estudio) ? `${ESTUDIOS[estudio].nome} · Animações` : "Animações" };
}

export default async function EstudioPage({ params }: Props) {
  const { estudio } = await params;
  if (!ehEstudio(estudio)) notFound();
  const e = ESTUDIOS[estudio];
  // os prontos primeiro, os "Em breve" no fim
  const filmes = [...FILMES[estudio]].sort((a, b) => Number(INDISPONIVEIS.has(a)) - Number(INDISPONIVEIS.has(b)));

  return (
    <main className="sky relative flex-grow overflow-hidden text-ink">
      <section className="relative overflow-hidden">
        <FundoCapa capa={e.capa} />
        <div className="dark relative mx-auto max-w-6xl px-5 pb-64 pt-28 text-center md:px-8 md:pt-32">
          <Link href="/animacoes" className="inline-flex items-center gap-1.5 text-sm font-semibold text-mute hover:text-ink">
            <ArrowLeft className="h-4 w-4" />
            Animações
          </Link>
          <SectionTitle title={e.nome} subtitle={<span className="text-ink/90">Escolha um filme e descubra qual personagem você seria.</span>} titleClass="font-serif text-5xl font-medium sm:text-6xl" accentClass="text-mute" />
        </div>
      </section>
      <section className="relative mx-auto -mt-52 max-w-6xl px-5 pb-16 md:px-8">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filmes.map((id) => {
            const t = TESTES[id];
            return (
              <CatalogoCard
                key={id}
                item={{
                  key: id,
                  href: `/testes/${id}`,
                  // Divertida Mente: o teste se chama "Emoções", mas aqui aparece pelo nome do filme
                  titulo: id === "emocoes" ? "Divertida Mente" : t.titulo,
                  pergunta: t.pergunta,
                  descricao: t.descricao,
                  emoji: "",
                  cor: t.cor,
                  grupo: t.grupo,
                  imagem: CAPAS[id]?.desktop ?? CAPAS[id]?.mobile,
                  quiz: id,
                  indisponivel: INDISPONIVEIS.has(id),
                }}
              />
            );
          })}
        </div>
        <p className="mx-auto mt-14 flex max-w-2xl items-start justify-center gap-2 text-center text-xs text-mute">
          <Info className="mt-0.5 h-3.5 w-3.5 flex-none" />
          {AVISO_FA} Sem relação com a {estudio === "pixar" ? "Disney ou a Pixar" : "DreamWorks Animation"}. Os personagens pertencem aos seus donos.
        </p>
      </section>
    </main>
  );
}
