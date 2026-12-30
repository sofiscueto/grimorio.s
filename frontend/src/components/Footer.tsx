import Link from "next/link";
import { Heart } from "lucide-react";
import GrimoireMark from "./GrimoireMark";
import Wordmark from "./Wordmark";

const LINKS = [
  { href: "/", texto: "Início" },
  { href: "/testes", texto: "Todos os testes" },
  { href: "/guia", texto: "Guia" },
  { href: "/amigos", texto: "Amigos" },
];

/** Rodapé. No celular tudo fica centralizado, com espaço embaixo para o botão da Lunar (fixo no canto) não cobrir o texto. */
export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-line/60 px-5 pb-28 pt-10 sm:pb-10 md:px-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-5 text-center text-sm text-mute">
        <GrimoireMark className="-mb-1 h-12 w-12" />
        <Wordmark className="text-xl text-ink" />
        <nav aria-label="Rodapé" className="flex flex-wrap justify-center gap-x-6 gap-y-1">
          {LINKS.map((l) => (
            <Link key={l.href} href={l.href} className="py-1.5 font-semibold transition-colors hover:text-ink">
              {l.texto}
            </Link>
          ))}
        </nav>
        <div className="max-w-md space-y-1 text-balance">
          <p>
            Feito com <Heart className="inline h-3.5 w-3.5 fill-coral align-[-0.125em] text-coral" aria-label="amor" /> por fã, para fãs de livros, filmes e
            mundos de fantasia.
          </p>
          <p className="text-xs">Projeto sem fins comerciais. Os personagens pertencem aos seus donos.</p>
        </div>
      </div>
    </footer>
  );
}
