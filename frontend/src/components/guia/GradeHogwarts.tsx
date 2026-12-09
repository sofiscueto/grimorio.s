import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionTitle } from "../Ornament";
import HouseCrest from "../hogwarts/HouseCrest";
import { CORES, HOUSES, HOUSE_ORDER, WOODS, coreImage, houseText, patronusImage, slug, wandImage } from "@/lib/hogwarts";
import { PATRONO_FORMAS } from "@/lib/patronos";

const cartao = "group flex h-full items-center gap-3 rounded-2xl bg-glass p-3 ring-1 ring-glass-line backdrop-blur-xl transition-transform hover:-translate-y-0.5";

/** As quatro casas, cada uma levando à sua página. */
export function GradeCasas({ comTitulo = true }: { comTitulo?: boolean }) {
  return (
    <div>
      {comTitulo && <Subtitulo titulo="As quatro casas" texto="Quem é de cada uma, fundador, fantasma, sala comunal e quem da turma foi selecionado." />}
      <ul className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {HOUSE_ORDER.map((k) => {
          const h = HOUSES[k];
          return (
            <li key={k}>
              <Link href={`/hogwarts/casas/${k}`} className={`${cartao} flex-col p-5 text-center`} style={{ boxShadow: `inset 0 -3px 0 ${h.color}` }}>
                <HouseCrest house={k} className="h-24 w-20" />
                <span className="house-text font-serif text-2xl font-semibold" style={houseText(k)}>
                  {h.name}
                </span>
                <span className="text-xs text-mute">{h.values.join(" · ")}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

/** As 22 madeiras e os 3 núcleos. */
export function GradeVarinhas({ comTitulo = true }: { comTitulo?: boolean }) {
  return (
    <div className="grid gap-8">
      <div>
        {comTitulo && <Subtitulo titulo="Os núcleos" texto="O coração da varinha: cada um tem um temperamento." />}
        <ul className="grid gap-3 sm:grid-cols-3">
          {CORES.map((c) => (
            <li key={c.name}>
              <Link href={`/hogwarts/nucleos/${slug(c.name)}`} className={cartao}>
                {coreImage(c.name) && (
                  <span className="relative block h-14 w-14 flex-none overflow-hidden rounded-full">
                    <Image src={coreImage(c.name)!} alt="" fill sizes="56px" className="object-cover" />
                  </span>
                )}
                <span className="min-w-0">
                  <span className="block font-serif text-lg font-semibold leading-tight text-ink">{c.name}</span>
                  <span className="block text-xs text-mute">{c.hint}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <div>
        {comTitulo && <Subtitulo titulo="As madeiras" texto="Cada madeira escolhe um tipo de bruxo. Clique para ver qual." />}
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {WOODS.map((w) => (
            <li key={w.name}>
              <Link href={`/hogwarts/varinhas/${slug(w.name)}`} className={cartao}>
                <span className="relative block h-14 w-10 flex-none">
                  <Image src={wandImage(w.name)!} alt="" fill sizes="56px" className="object-contain" />
                </span>
                <span className="min-w-0">
                  <span className="block font-serif text-lg font-semibold leading-tight text-ink">{w.name}</span>
                  <span className="line-clamp-2 block text-xs text-mute">{w.hint}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/** Algumas formas de patrono (as que já têm ilustração) e o link para todas. */
export function AmostraPatronos() {
  const comImagem = PATRONO_FORMAS.filter((f) => patronusImage(f.name));
  const unicas = [...new Map(comImagem.map((f) => [f.image, f])).values()].slice(0, 12);
  return (
    <div>
      <Subtitulo titulo="Os patronos" texto={`São ${PATRONO_FORMAS.length} formas. Cada uma diz algo sobre quem a conjura.`} />
      <ul className="grid grid-cols-3 gap-3 sm:grid-cols-4 lg:grid-cols-6">
        {unicas.map((f) => (
          <li key={f.name}>
            <Link href={`/hogwarts/patronos/${slug(f.name)}`} className="group block text-center">
              <span className="relative mx-auto block aspect-square w-full overflow-hidden rounded-2xl ring-1 ring-glass-line">
                <Image src={patronusImage(f.name)!} alt="" fill sizes="160px" className="object-cover transition-transform duration-500 group-hover:scale-105" />
              </span>
              <span className="mt-2 block text-sm font-semibold text-ink">{f.name}</span>
            </Link>
          </li>
        ))}
      </ul>
      <div className="mt-5 text-center">
        <Link href="/hogwarts/patronos" className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold text-ink ring-1 ring-glass-line hover:bg-glass">
          Ver todos os patronos
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}

function Subtitulo({ titulo, texto }: { titulo: string; texto: string }) {
  return (
    <>
      <p className="font-serif text-2xl font-semibold text-ink">{titulo}</p>
      <p className="mb-3 text-sm text-mute">{texto}</p>
    </>
  );
}

/** O guia de Hogwarts inteiro: casas, varinhas e patronos. Aparece para visitantes e embaixo do caderno. */
export default function GradeHogwarts({ titulo = "Guia de Hogwarts" }: { titulo?: string }) {
  return (
    <section className="relative px-5 pb-20 md:px-8">
      <div className="mx-auto grid max-w-6xl gap-12">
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
