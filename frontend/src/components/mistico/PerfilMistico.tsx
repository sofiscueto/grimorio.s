import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Person } from "@/types";
import { MISTICOS_LISTA } from "@/lib/mistico";
import { MISTICOS_INDISPONIVEIS } from "@/lib/testes/capas";
import { dataDeNascimento, horaDeNascimento } from "@/lib/mistico/data";
import { destaquesDoNascimento } from "@/lib/mistico/horas";
import { SectionTitle } from "../Ornament";
import ResultadoMistico from "./ResultadoMistico";

/** O lado Místico do perfil de uma pessoa (no Astros): arcano, números, signo chinês e números especiais da data. */
export default function PerfilMistico({ person }: { person: Person }) {
  const data = dataDeNascimento(person.birth_info);
  const hora = horaDeNascimento(person.birth_info);
  const temDestaque = !!data && destaquesDoNascimento(data, hora).length > 0;
  // só os cálculos prontos; com todos em "Em breve" a seção some
  const prontos = MISTICOS_LISTA.filter((m) => !MISTICOS_INDISPONIVEIS.has(m.id));
  if (prontos.length === 0) return null;
  const itens = prontos.filter((m) => m.id !== "horas" || temDestaque);

  return (
    <section id="mistico" className="relative px-5 pb-16 md:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionTitle title="Místico" subtitle={`O que a data de nascimento de ${person.name} diz além do mapa.`} accentClass="text-[#9a6cf0]" />
        {data ? (
          <div className={`grid grid-cols-1 gap-4 sm:grid-cols-2 ${itens.length === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"}`}>
            {itens.map((m) => (
              <div key={m.id} className="flex flex-col rounded-3xl bg-glass p-5 ring-1 ring-glass-line backdrop-blur-xl" style={{ boxShadow: `inset 0 3px 0 ${m.cor}` }}>
                <p className="mb-4 text-xs font-semibold uppercase tracking-[0.22em]" style={{ color: m.cor }}>
                  {m.titulo}
                </p>
                <div className="flex-1">
                  <ResultadoMistico id={m.id} data={data} hora={hora} nome={person.birth_name} compacto />
                </div>
                <Link href={`/mistico/${m.id}`} className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold hover:underline" style={{ color: m.cor }}>
                  Ver o significado
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            ))}
          </div>
        ) : (
          <p className="mx-auto max-w-xl rounded-3xl bg-glass p-6 text-center text-mute ring-1 ring-glass-line backdrop-blur-xl">
            Escreva a data de nascimento no formato dd/mm/aaaa em &quot;Editar pessoa&quot; para ver o Arcano de nascimento, a Numerologia e o signo chinês.
          </p>
        )}
      </div>
    </section>
  );
}
