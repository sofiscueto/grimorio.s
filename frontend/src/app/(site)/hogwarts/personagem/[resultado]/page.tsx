import type { Metadata } from "next";
import PaginaResultado from "@/components/testes/PaginaResultado";
import { TESTES, categoriaDe } from "@/lib/testes";

interface Props {
  params: Promise<{ resultado: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { resultado } = await params;
  const c = categoriaDe(TESTES["hp-personagem"], resultado);
  return { title: c ? `${c.name} · Hogwarts` : "Personagem · Hogwarts" };
}

/** Um personagem de Harry Potter: o que ele diz sobre quem o tira e quem dos seus amigos tirou. */
export default async function PersonagemResultadoPage({ params }: Props) {
  const { resultado } = await params;
  return <PaginaResultado id="hp-personagem" resultado={resultado} />;
}
