import Image from "next/image";
import { Sparkles } from "lucide-react";
import { LUNA_DISPONIVEL, LUNA_NOME } from "@/lib/luna";

const IDEIAS = ["Me explica esse resultado", "A gente combina?", "Por que eu caí nessa casa?", "Quais os pontos fortes e fracos?", "Resume para eu mandar"];

/**
 * Lunar no fim de todas as páginas do site (testes, mundos, guia...): perguntar sobre você e os amigos.
 * Enquanto ela não existe, aparece apagada e sem responder a cliques (inert), com "em breve".
 */
export default function LunarSecao() {
  if (LUNA_DISPONIVEL) return null; // quando ficar pronta, aqui entra a conversa de verdade

  return (
    <section aria-labelledby="lunar-titulo" className="relative px-5 py-16 text-ink md:px-8 md:py-20">
      <div className="mx-auto max-w-3xl text-center">
        {/* fundo liso da ilustração some com a máscara radial */}
        <div aria-hidden className="relative mx-auto -mb-2 h-32 w-32 [mask-image:radial-gradient(circle,black_45%,transparent_70%)] sm:h-36 sm:w-36">
          <Image src="/images/ilustracoes/bola-de-cristal.webp" alt="" fill sizes="144px" className="object-cover" />
        </div>
        <p className="text-xs font-semibold uppercase tracking-[0.28em] text-violet">Pergunte à {LUNA_NOME} · em breve</p>
        <h2 id="lunar-titulo" className="mt-3 font-serif text-4xl font-medium sm:text-5xl">
          O que a {LUNA_NOME} <span className="text-gradient">diria?</span>
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-mute">
          Pergunte sobre você e seus amigos: signos, casas, resultados dos testes, o que combina e o que não combina.
        </p>
        <p className="mt-6 text-sm font-semibold text-mute">A {LUNA_NOME} ainda está aprendendo. Logo ela responde por aqui.</p>
      </div>

      <div
        inert
        aria-hidden
        className="relative mx-auto mt-5 max-w-3xl select-none rounded-[28px] bg-glass p-5 text-left opacity-40 ring-1 ring-glass-line backdrop-blur-xl grayscale-[60%] sm:p-8"
      >
        <p className="mb-3 text-[0.8125rem] font-semibold uppercase tracking-[0.16em] text-mute">Ideias de pergunta</p>
        <div className="flex flex-wrap gap-2">
          {IDEIAS.map((t) => (
            <span key={t} className="rounded-full border border-line bg-surface/60 px-4 py-2 text-sm text-ink">
              {t}
            </span>
          ))}
        </div>
        <p className="mb-2 mt-7 text-[0.8125rem] font-semibold uppercase tracking-[0.16em] text-mute">Sua pergunta</p>
        <div className="h-24 rounded-2xl border border-line bg-surface/40 px-4 py-3 text-sm text-mute">Ex.: a gente combina como amigos?</div>
        <span className="mt-5 inline-flex h-11 items-center gap-2 rounded-full bg-violet px-6 text-sm font-semibold text-white">
          <Sparkles className="h-4 w-4" />
          Perguntar
        </span>
      </div>
    </section>
  );
}
