import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import GrimoireMark from "@/components/GrimoireMark";
import Starfield from "@/components/Starfield";

/**
 * Página de um teste que ainda não está pronto (INDISPONIVEIS em lib/testes/capas.ts).
 * `voltar`: para onde o botão leva (o mundo do teste); sem ele, a lista de testes.
 */
export default function TesteEmBreve({ titulo, voltar }: { titulo: string; voltar?: { href: string; texto: string } }) {
  return (
    <main className="sky relative flex min-h-svh flex-grow flex-col items-center justify-center overflow-hidden px-6 pt-16 text-center">
      <Starfield />
      <div className="relative flex flex-col items-center">
        <GrimoireMark className="h-24 w-24" animated />
        <p className="mt-5 text-xs font-semibold uppercase tracking-[0.3em] text-mute">Em breve</p>
        <h1 className="mt-3 font-serif text-4xl font-medium text-ink sm:text-5xl">{titulo}</h1>
        <p className="mx-auto mt-4 max-w-md text-mute">Esse teste ainda está sendo preparado. Logo ele fica disponível por aqui.</p>
        <Link
          href={voltar?.href ?? "/#catalogo"}
          className="mt-8 inline-flex h-11 items-center gap-2 rounded-full bg-[#b79bff] px-6 text-sm font-semibold text-[#160b2c] transition-transform hover:-translate-y-0.5"
        >
          <ArrowLeft className="h-4 w-4" />
          {voltar ? `Voltar para ${voltar.texto}` : "Ver os testes disponíveis"}
        </Link>
      </div>
    </main>
  );
}
