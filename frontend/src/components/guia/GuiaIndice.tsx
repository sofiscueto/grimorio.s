import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import type { ReactNode } from "react";

/** Molde dos índices do guia (todas as casas, todos os patronos…): voltar, título, texto e a grade. */
export default function GuiaIndice({
  voltar,
  titulo,
  texto,
  fonte = "font-serif",
  children,
}: {
  voltar: { href: string; texto: string };
  titulo: string;
  texto: string;
  fonte?: string;
  children: ReactNode;
}) {
  return (
    <main className="relative flex-grow bg-bg px-5 pb-20 pt-24 text-ink md:px-8">
      <div className="mx-auto max-w-6xl">
        <Link href={voltar.href} className="inline-flex items-center gap-2 text-sm text-mute hover:text-ink">
          <ArrowLeft className="h-4 w-4" />
          {voltar.texto}
        </Link>
        <h1 className={`mt-6 text-center ${fonte} text-4xl font-semibold sm:text-5xl`}>{titulo}</h1>
        <p className="mx-auto mt-3 mb-10 max-w-2xl text-center text-mute">{texto}</p>
        {children}
      </div>
    </main>
  );
}
