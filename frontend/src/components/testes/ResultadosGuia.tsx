import Link from "next/link";
import { genderizeAmbos } from "@/lib/semideuses";
import { hrefTeste, resultadosDe, type TesteDef } from "@/lib/testes";
import Simbolo, { temPersonagem } from "./Simbolo";
import GradeResultados from "./GradeResultados";

/** Os resultados possíveis de um teste, cada um levando à página que explica o resultado. */
export default function ResultadosGuia({ def }: { def: TesteDef }) {
  const resultados = resultadosDe(def);
  return (
    <GradeResultados n={resultados.length}>
      {resultados.map((c) => (
        <Link
          key={c.key}
          href={hrefTeste(def.id, c.key)}
          className={`rounded-2xl bg-glass px-4 ${temPersonagem(c, 88) ? "pt-10" : "pt-5"} pb-5 text-center ring-1 ring-glass-line backdrop-blur-xl transition-transform hover:-translate-y-1`}
          style={{ boxShadow: `inset 0 3px 0 ${c.color}` }}
        >
          {/* telas bem estreitas: menor, para um personagem largo não passar da borda do cartão */}
          <Simbolo c={c} px={88} className="mx-auto block max-[359px]:[zoom:0.7] shadow-[0_10px_24px_-10px_rgb(0_0_0/0.8)]" semImagem="nada" />
          <span className="mt-3 block font-serif text-xl font-semibold" style={{ color: c.color }}>
            {c.name}
          </span>
          {c.sub && <span className="block text-xs text-mute">{genderizeAmbos(c.sub)}</span>}
          <span className="mt-2 block text-xs font-semibold text-mute/80">Saber mais</span>
        </Link>
      ))}
    </GradeResultados>
  );
}
