import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import Signos from "@/components/Signos";

export const metadata: Metadata = { title: "Signos · Astros" };

/** Índice dos 12 signos: aberto a todos. */
export default function SignosPage() {
  return (
    <main className="relative flex-grow bg-bg pt-24 text-ink">
      <div className="mx-auto mb-8 max-w-6xl px-5 md:px-8">
        <Link href="/astros" className="inline-flex items-center gap-2 text-sm text-mute hover:text-ink">
          <ArrowLeft className="h-4 w-4" />
          Astros
        </Link>
      </div>
      <Signos />
    </main>
  );
}
