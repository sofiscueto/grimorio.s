import Image from "next/image";
import Link from "next/link";
import { SectionTitle } from "../Ornament";
import { POINTS, pointImage } from "@/lib/astro";
import { GRUPOS_PONTOS, GUIA_PONTOS } from "@/lib/guia/astros";

/** Os 16 pontos do mapa astral, agrupados, cada um levando à página que explica o que ele é. */
export default function GradePosicoes({ comTitulo = true }: { comTitulo?: boolean }) {
  return (
    <section className="relative px-5 pb-20 md:px-8">
      <div className="mx-auto max-w-6xl">
        {comTitulo && (
          <SectionTitle
            title="O que cada posição do mapa quer dizer"
            subtitle="Sol, Lua e Ascendente são só o começo. Clique em cada um para entender o que ele influencia, de Mercúrio à Lilith e ao Meio do Céu."
            titleClass="font-serif text-3xl sm:text-4xl"
            accentClass="text-mute"
          />
        )}
        <div className="grid gap-8">
          {GRUPOS_PONTOS.map((grupo) => {
            const pontos = POINTS.filter((p) => GUIA_PONTOS[p.key].grupo === grupo.key);
            return (
              <div key={grupo.key}>
                <p className="font-serif text-2xl font-semibold text-ink">{grupo.titulo}</p>
                <p className="mb-3 text-sm text-mute">{grupo.texto}</p>
                <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                  {pontos.map((p) => {
                    const img = pointImage(p.key);
                    return (
                      <li key={p.key}>
                        <Link
                          href={`/astros/posicoes/${p.key}`}
                          className="flex h-full items-center gap-3 rounded-2xl bg-glass p-3 ring-1 ring-glass-line backdrop-blur-xl transition-[transform,box-shadow] hover:-translate-y-0.5 hover:ring-violet/50"
                        >
                          {img ? (
                            <span className="relative block h-14 w-14 flex-none">
                              <Image src={img} alt="" fill sizes="56px" className="object-contain" />
                            </span>
                          ) : (
                            <span className="sym flex h-14 w-14 flex-none items-center justify-center rounded-full bg-violet/10 text-xl text-violet">{p.glyph}</span>
                          )}
                          <span className="min-w-0">
                            <span className="block font-serif text-lg font-semibold leading-tight text-ink">{p.label}</span>
                            <span className="block text-xs text-mute">{GUIA_PONTOS[p.key].resumo}</span>
                          </span>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
