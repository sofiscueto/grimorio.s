import Image from "next/image";
import Link from "next/link";
import { SectionTitle } from "../Ornament";
import { godImage } from "../meio/GodIcon";
import { GODS } from "@/lib/semideuses";

/** Todos os deuses do Meio-Sangue, cada um levando à sua página. Aparece para visitantes e para quem entrou. */
export default function GradeDeuses({ titulo = "Conheça os deuses", comTitulo = true }: { titulo?: string; comTitulo?: boolean }) {
  return (
    <section className="relative px-5 pb-20 md:px-8">
      <div className="mx-auto max-w-6xl">
        {comTitulo && (
          <SectionTitle
            title={titulo}
            subtitle="Clique em um deus para ver quem é, como costumam ser os filhos, os dons e quem da turma foi reconhecido por ele."
            titleClass="font-greek text-3xl sm:text-4xl"
            accentClass="text-bronze"
          />
        )}
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {GODS.map((g) => {
            const img = godImage(g.key);
            return (
              <li key={g.key}>
                <Link
                  href={`/meio-sangue/deuses/${g.key}`}
                  className="group flex h-full items-center gap-3 rounded-2xl bg-glass p-3 ring-1 ring-glass-line backdrop-blur-xl transition-transform hover:-translate-y-0.5"
                  style={{ boxShadow: `inset 0 -3px 0 ${g.color}` }}
                >
                  {img && (
                    <span className="relative block h-14 w-14 flex-none overflow-hidden rounded-full">
                      <Image src={img} alt="" fill sizes="56px" className="object-cover" />
                    </span>
                  )}
                  <span className="min-w-0">
                    <span className="block font-greek text-base font-semibold text-ink">{g.name}</span>
                    <span className="block text-xs text-mute">{g.cabin ? `Chalé ${g.cabin}` : "Sem chalé"}</span>
                    <span className="mt-0.5 line-clamp-2 block text-xs text-mute/90">{g.domain}</span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
