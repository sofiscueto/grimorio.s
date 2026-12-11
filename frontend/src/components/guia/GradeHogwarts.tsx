import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionTitle } from "../Ornament";
import HouseCrest from "../hogwarts/HouseCrest";
import { CabecalhoSecao, GradeLadrilhos, Ladrilho } from "./Ladrilhos";
import { CORES, HOUSES, HOUSE_ORDER, WOODS, coreImage, patronusImage, slug, wandImage } from "@/lib/hogwarts";
import { PATRONO_FORMAS } from "@/lib/patronos";

const OURO = "#d9b24a";

/** As quatro casas, cada uma levando à sua página. */
export function GradeCasas({ comTitulo = true }: { comTitulo?: boolean }) {
  return (
    <div>
      {comTitulo && <CabecalhoSecao titulo="As quatro casas" texto="Quem é de cada uma, fundador, fantasma, sala comunal e quem, entre você e seus amigos, foi selecionado." tamanho="pequeno" />}
      <GradeLadrilhos>
        {HOUSE_ORDER.map((h) => (
          <Ladrilho
            key={h}
            href={`/hogwarts/casas/${h}`}
            visual={<HouseCrest house={h} className="h-full w-full" />}
            nome={HOUSES[h].name}
            sub={HOUSES[h].values.join(" · ")}
            forma="livre"
            cor={HOUSES[h].color}
            largura="largo"
          />
        ))}
      </GradeLadrilhos>
    </div>
  );
}

/** Os 3 núcleos e as 22 madeiras. */
export function GradeVarinhas({ comTitulo = true }: { comTitulo?: boolean }) {
  return (
    <div className="grid gap-12">
      <div>
        <CabecalhoSecao titulo="Os núcleos" texto={comTitulo ? "O coração da varinha: cada um tem um temperamento." : undefined} tamanho="pequeno" />
        <GradeLadrilhos>
          {CORES.map((c) => (
            <Ladrilho key={c.name} href={`/hogwarts/nucleos/${slug(c.name)}`} imagem={coreImage(c.name)} nome={c.name} sub={c.hint} cor={OURO} />
          ))}
        </GradeLadrilhos>
      </div>
      <div>
        <CabecalhoSecao titulo="As madeiras" texto={comTitulo ? "Cada madeira escolhe um tipo de bruxo. Clique para ver qual." : undefined} tamanho="pequeno" />
        <GradeLadrilhos>
          {WOODS.map((w) => (
            <Ladrilho key={w.name} href={`/hogwarts/varinhas/${slug(w.name)}`} imagem={wandImage(w.name)} nome={w.name} sub={w.hint} forma="livre" cor={OURO} />
          ))}
        </GradeLadrilhos>
      </div>
    </div>
  );
}

/** Algumas formas de patrono (as que já têm ilustração) e o link para todas. */
export function AmostraPatronos() {
  const unicas = [...new Map(PATRONO_FORMAS.filter((f) => patronusImage(f.name)).map((f) => [f.image, f])).values()].slice(0, 12);
  return (
    <div>
      <CabecalhoSecao titulo="Os patronos" texto={`São ${PATRONO_FORMAS.length} formas. Cada uma diz algo sobre quem a conjura.`} tamanho="pequeno" />
      <GradeLadrilhos>
        {unicas.map((f) => (
          <Ladrilho key={f.name} href={`/hogwarts/patronos/${slug(f.name)}`} imagem={patronusImage(f.name)} nome={f.name} forma="quadrada" cor="#8fb3ff" />
        ))}
      </GradeLadrilhos>
      <div className="mt-6 text-center">
        <Link href="/hogwarts/patronos" className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold text-ink ring-1 ring-glass-line hover:bg-glass">
          Ver todos os patronos
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}

/** O guia de Hogwarts inteiro: casas, varinhas e patronos. Aparece para visitantes e embaixo do caderno. */
export default function GradeHogwarts({ titulo = "Guia de Hogwarts" }: { titulo?: string }) {
  return (
    <section className="relative px-4 pb-20 sm:px-6 md:px-8">
      <div className="mx-auto grid max-w-6xl gap-14">
        <SectionTitle
          title={titulo}
          subtitle="Tudo o que as cerimônias podem dar: as casas, as madeiras e os núcleos das varinhas e os patronos. Clique em qualquer um para saber mais."
          titleClass="font-serif text-3xl sm:text-4xl"
          accentClass="text-gold"
        />
        <GradeCasas />
        <GradeVarinhas />
        <AmostraPatronos />
      </div>
    </section>
  );
}
