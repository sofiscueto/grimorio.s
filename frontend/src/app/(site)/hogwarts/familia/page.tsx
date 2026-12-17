import type { Metadata } from "next";
import PaginaTeste from "@/components/testes/PaginaTeste";

export const metadata: Metadata = { title: "Família · Hogwarts" };

/** Teste "Qual família bruxa você seria?", dentro de Hogwarts. */
export default function FamiliaPage() {
  return <PaginaTeste id="hp-familia" />;
}
