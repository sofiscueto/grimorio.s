import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import LunarMark from "@/components/LunarMark";
import { readSession } from "@/lib/session";

/** Endereço que não existe: o 404 gigante, como o nome dos universos, com a Lunar no lugar do 0. */
export default async function NotFound() {
  const session = await readSession();
  return (
    <>
      <Header user={session && session !== "offline" ? session.user : null} />
      <main
        className="tom-do-universo vitrine relative flex flex-grow flex-col items-center justify-center overflow-x-clip px-5 pb-[calc(3rem+var(--esvai))] pt-32 text-center text-ink [--esvai:8rem]"
        style={{ "--vitrine-cor": "#8b6cff" } as React.CSSProperties}
      >
        <div className="relative w-full max-w-4xl [container-type:inline-size]">
          <h2 aria-label="404" className="ficha-nome flex select-none items-center justify-center font-serif font-medium leading-[0.8] tracking-tight text-[min(22rem,52cqw)]">
            <span aria-hidden className="quatro-lunar">
              4
            </span>
            {/* a Lunar no lugar do 0, com o disco da altura dos 4 e um pouco abaixo do meio da linha, no corpo deles */}
            <span aria-hidden className="mx-[0.02em] inline-flex h-[0.74em] w-[0.74em] flex-none translate-y-[0.21em]">
              <LunarMark className="h-full w-full" />
            </span>
            <span aria-hidden className="quatro-lunar">
              4
            </span>
          </h2>
        </div>

        <p className="ficha-lado mt-16 text-xs font-semibold uppercase tracking-[0.3em] text-mute">Página não encontrada</p>
        <h1 className="ficha-lado mt-3 font-serif text-4xl font-medium text-ink sm:text-5xl">Esse caminho não está no mapa</h1>
        <Link
          href="/"
          className="ficha-lado mt-8 inline-flex h-11 items-center gap-2 rounded-full bg-violet px-6 text-sm font-semibold text-white transition-transform hover:-translate-y-0.5"
        >
          <ArrowLeft className="h-4 w-4" />
          Voltar ao início
        </Link>
      </main>
      <Footer />
    </>
  );
}
