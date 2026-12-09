import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import GradePosicoes from "@/components/guia/GradePosicoes";

export const metadata: Metadata = { title: "Posições do mapa · Astros" };

/** Índice das posições do mapa astral: aberto a todos. */
export default function PosicoesPage() {
  return (
    <main className="relative flex-grow bg-bg pt-24 text-ink">
      <div className="mx-auto mb-8 max-w-6xl px-5 md:px-8">
        <Link href="/astros" className="inline-flex items-center gap-2 text-sm text-mute hover:text-ink">
          <ArrowLeft className="h-4 w-4" />
          Astros
        </Link>
      </div>
      <GradePosicoes />
    </main>
  );
}
