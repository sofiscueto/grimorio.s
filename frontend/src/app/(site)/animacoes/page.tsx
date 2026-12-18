import type { Metadata } from "next";
import { Info } from "lucide-react";
import { CatalogoCard } from "@/components/Catalogo";
import FundoCapa from "@/components/FundoCapa";
import { SectionTitle } from "@/components/Ornament";
import { ESTUDIOS, FILMES_DREAMWORKS, FILMES_PIXAR, type Estudio } from "@/lib/testes/animacoes/lista";
import { AVISO_FA, CAPA_ANIMACOES } from "@/lib/testes";

export const metadata: Metadata = { title: "Animações" };

const QUANTOS: Record<Estudio, number> = { pixar: FILMES_PIXAR.length + 1, dreamworks: FILMES_DREAMWORKS.length };

/** Escolha do estúdio: Pixar ou DreamWorks. Cada um leva à lista dos seus filmes. */
export default function AnimacoesPage() {
  return (
    <main className="sky relative flex-grow overflow-hidden text-ink">
      <section className="relative overflow-hidden">
        <FundoCapa capa={CAPA_ANIMACOES} />
        {/* a tela do cinema é clara: escurece mais um pouco para o texto */}
        <div aria-hidden className="absolute inset-0 bg-linear-to-b from-black/60 via-black/40 to-transparent" />
        <div className="dark relative mx-auto max-w-4xl px-5 pb-64 pt-28 md:px-8 md:pt-32">
          <SectionTitle
            title="Animações"
            subtitle={<span className="text-ink/90">Escolha o estúdio e depois o filme: em cada um, descubra qual personagem você seria.</span>}
            titleClass="font-serif text-5xl font-medium sm:text-6xl"
            accentClass="text-[#3a8fd0]"
          />
        </div>
      </section>
      <section className="relative mx-auto -mt-44 max-w-4xl px-5 pb-16 md:px-8">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {(Object.keys(ESTUDIOS) as Estudio[]).map((e) => (
            <CatalogoCard
              key={e}
              item={{
                key: e,
                href: ESTUDIOS[e].href,
                titulo: ESTUDIOS[e].nome,
                pergunta: `${QUANTOS[e]} filmes`,
                descricao: ESTUDIOS[e].texto,
                emoji: "",
                cor: ESTUDIOS[e].cor,
                grupo: "universo",
                imagem: ESTUDIOS[e].capa.desktop,
                acao: "Ver os filmes",
              }}
            />
          ))}
        </div>
        <p className="mx-auto mt-14 flex max-w-2xl items-start justify-center gap-2 text-center text-xs text-mute">
          <Info className="mt-0.5 h-3.5 w-3.5 flex-none" />
          {AVISO_FA} Sem relação com a Disney, a Pixar ou a DreamWorks Animation. Os personagens pertencem aos seus donos.
        </p>
      </section>
    </main>
  );
}
