import { SectionTitle } from "../Ornament";
import { CabecalhoSecao, GradeLadrilhos, Ladrilho } from "./Ladrilhos";
import { POINTS, pointImage } from "@/lib/astro";
import { GRUPOS_PONTOS, GUIA_PONTOS } from "@/lib/guia/astros";

/** Os 16 pontos do mapa astral, agrupados, cada um levando à página que explica o que ele é. */
export default function GradePosicoes({ comTitulo = true }: { comTitulo?: boolean }) {
  return (
    <section className="relative px-4 pb-20 sm:px-6 md:px-8">
      <div className="mx-auto max-w-6xl">
        {comTitulo && (
          <SectionTitle
            title="O que cada posição do mapa quer dizer"
            subtitle="Sol, Lua e Ascendente são só o começo. Clique em cada um para entender o que ele influencia, de Mercúrio à Lilith e ao Meio do Céu."
            titleClass="font-serif text-3xl sm:text-4xl"
            accentClass="text-mute"
          />
        )}
        <div className="grid gap-12">
          {GRUPOS_PONTOS.map((grupo) => (
            <div key={grupo.key}>
              <CabecalhoSecao titulo={grupo.titulo} texto={grupo.texto} tamanho="pequeno" />
              <GradeLadrilhos>
                {POINTS.filter((p) => GUIA_PONTOS[p.key].grupo === grupo.key).map((p) => (
                  <Ladrilho key={p.key} href={`/astros/posicoes/${p.key}`} imagem={pointImage(p.key)} nome={p.label} sub={GUIA_PONTOS[p.key].resumo} forma="livre" cor="#a68cff" />
                ))}
              </GradeLadrilhos>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
