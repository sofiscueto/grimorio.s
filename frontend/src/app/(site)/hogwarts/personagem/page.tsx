import type { Metadata } from "next";
import PaginaTeste from "@/components/testes/PaginaTeste";

export const metadata: Metadata = { title: "Personagem · Hogwarts" };

/** Teste "Qual personagem de Harry Potter você seria?", dentro de Hogwarts. */
export default function PersonagemPage() {
  return <PaginaTeste id="hp-personagem" />;
}
