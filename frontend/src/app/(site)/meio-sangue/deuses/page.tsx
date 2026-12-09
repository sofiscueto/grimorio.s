import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import GradeDeuses from "@/components/guia/GradeDeuses";
import { GODS } from "@/lib/semideuses";

export const metadata: Metadata = { title: "Deuses · Meio-Sangue" };

/** Índice dos deuses: aberto a todos. */
export default function DeusesPage() {
  return (
    <main className="relative flex-grow bg-bg pt-24 text-ink">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <Link href="/meio-sangue" className="inline-flex items-center gap-2 text-sm text-mute hover:text-ink">
          <ArrowLeft className="h-4 w-4" />
          Meio-Sangue
        </Link>
        <h1 className="mt-6 text-center font-greek text-4xl font-semibold sm:text-5xl">Os deuses do Acampamento</h1>
        <p className="mx-auto mt-3 mb-10 max-w-2xl text-center text-mute">
          São {GODS.length} divindades: os doze olímpicos, os deuses menores que ganharam chalé depois da guerra e algumas que entraram no teste por curiosidade.
        </p>
      </div>
      <GradeDeuses comTitulo={false} />
    </main>
  );
}
