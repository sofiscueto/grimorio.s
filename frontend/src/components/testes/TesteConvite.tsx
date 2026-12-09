import Link from "next/link";
import { ArrowLeft, ArrowRight, Info, LogIn } from "lucide-react";
import { genderize } from "@/lib/semideuses";
import { loginHref } from "@/lib/constants";
import { AVISO_FA, type Categoria, type TesteDef } from "@/lib/testes";
import { SectionTitle } from "../Ornament";
import TesteFundo, { temCapa } from "./TesteFundo";
import Simbolo from "./Simbolo";
import GradeResultados from "./GradeResultados";

const FORMATOS: Record<TesteDef["formato"], string> = {
  categorias: "Escolha a opção que mais combina com você",
  pares: "Duas opções por vez: escolha a que mais tem a ver com você",
  escala: "Diga o quanto concorda com cada frase",
};

/** Apresentação de um teste para visitantes: como funciona, os resultados possíveis e o convite para entrar. */
export default function TesteConvite({ def }: { def: TesteDef }) {
  const href = `/testes/${def.id}`;
  const perguntas = def.montar().length;
  // Resultados possíveis: no MBTI, os 16 tipos; nos outros, as categorias (e os especiais, como o Avatar)
  const resultados: Categoria[] = def.eixos ? (def.especiais ?? []) : [...def.categorias, ...(def.especiais ?? [])];

  return (
    <main className="sky relative flex-grow overflow-hidden text-ink">
      <section className="relative overflow-hidden">
        <TesteFundo def={def} />
        {/* com capa: texto claro sobre a imagem e mais espaço embaixo, onde a imagem some no fundo da página */}
        <div className={`relative mx-auto flex max-w-4xl flex-col items-center px-5 pt-28 text-center md:px-8 md:pt-32 ${temCapa(def) ? "dark pb-44" : "pb-16"}`}>
          <Link href="/testes" className="inline-flex items-center gap-1.5 text-sm font-semibold text-mute hover:text-ink">
            <ArrowLeft className="h-4 w-4" />
            Todos os testes
          </Link>
          <p className="mt-4 text-xs font-semibold uppercase tracking-[0.3em]" style={{ color: def.cor }}>
            {def.titulo}
          </p>
          <h1 className="mt-3 font-serif text-5xl font-medium leading-[1.05] text-ink text-balance sm:text-6xl">{def.pergunta}</h1>
          <p className="mx-auto mt-5 max-w-xl text-lg text-mute">{def.descricao}</p>
          <p className="mt-4 text-sm font-semibold text-ink/80">
            {perguntas} perguntas · {FORMATOS[def.formato]}
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              href={loginHref(href, "criar")}
              className="group inline-flex h-12 items-center gap-2 rounded-full px-7 text-[15px] font-semibold text-white transition-transform hover:-translate-y-0.5"
              style={{ background: def.cor, boxShadow: `0 10px 30px -10px ${def.cor}` }}
            >
              Criar conta e fazer o teste
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link href={loginHref(href)} className="inline-flex h-12 items-center gap-2 rounded-full px-6 text-[15px] font-semibold text-ink ring-1 ring-line hover:bg-surface/60">
              <LogIn className="h-4 w-4" />
              Já tenho conta
            </Link>
          </div>
          <p className="mt-4 max-w-md text-sm text-mute">Com a conta, você faz o teste para você e para a turma, e os resultados ficam guardados para comparar.</p>
        </div>
      </section>

      <section className="relative px-5 pb-12 md:px-8">
        <div className="mx-auto max-w-5xl">
          <SectionTitle title="Os resultados possíveis" titleClass="font-serif text-3xl sm:text-4xl" accentClass="text-mute" />
          <GradeResultados n={resultados.length}>
            {resultados.map((c) => (
              <div key={c.key} className="rounded-2xl bg-glass px-4 py-5 text-center ring-1 ring-glass-line backdrop-blur-xl" style={{ boxShadow: `inset 0 3px 0 ${c.color}` }}>
                <Simbolo c={c} px={88} className="mx-auto block shadow-[0_10px_24px_-10px_rgb(0_0_0/0.8)]" semImagem="nada" />
                <p className="mt-3 font-serif text-xl font-semibold" style={{ color: c.color }}>
                  {c.name}
                </p>
                {c.sub && <p className="text-xs text-mute">{genderize(c.sub, "f")}</p>}
              </div>
            ))}
          </GradeResultados>
        </div>
      </section>

      <p className="relative mx-auto flex max-w-2xl items-start justify-center gap-2 px-5 pb-14 text-center text-xs text-mute">
        <Info className="mt-0.5 h-3.5 w-3.5 flex-none" />
        {AVISO_FA} {def.aviso}
      </p>
    </main>
  );
}
