import type { Metadata } from "next";
import PaginaResultado from "@/components/testes/PaginaResultado";
import { TESTES, categoriaDe } from "@/lib/testes";

interface Props {
  params: Promise<{ resultado: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { resultado } = await params;
  const c = categoriaDe(TESTES["hp-familia"], resultado);
  return { title: c ? `${c.name} · Hogwarts` : "Família · Hogwarts" };
}

/** Uma família bruxa: o que ela diz sobre quem a tira e quem dos seus amigos tirou. */
export default async function FamiliaResultadoPage({ params }: Props) {
  const { resultado } = await params;
  return <PaginaResultado id="hp-familia" resultado={resultado} />;
}
