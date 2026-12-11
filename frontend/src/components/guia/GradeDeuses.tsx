import { SectionTitle } from "../Ornament";
import { godImage } from "../meio/GodIcon";
import { GradeLadrilhos, Ladrilho } from "./Ladrilhos";
import { GODS } from "@/lib/semideuses";

/** Todos os deuses do Meio-Sangue, cada um levando à sua página. Aparece para visitantes e para quem entrou. */
export default function GradeDeuses({ titulo = "Conheça os deuses", comTitulo = true }: { titulo?: string; comTitulo?: boolean }) {
  return (
    <section className="relative px-4 pb-20 sm:px-6 md:px-8">
      <div className="mx-auto max-w-6xl">
        {comTitulo && (
          <SectionTitle
            title={titulo}
            subtitle="Clique em um deus para ver quem é, como costumam ser os filhos, os dons e quem, entre você e seus amigos, foi reconhecido por ele."
            titleClass="font-greek text-3xl sm:text-4xl"
            accentClass="text-bronze"
          />
        )}
        <GradeLadrilhos>
          {GODS.map((g) => (
            <Ladrilho key={g.key} href={`/meio-sangue/deuses/${g.key}`} imagem={godImage(g.key)} nome={g.name} sub={g.cabin ? `Chalé ${g.cabin}` : "Sem chalé"} cor={g.color} fonteNome="font-greek" />
          ))}
        </GradeLadrilhos>
      </div>
    </section>
  );
}
