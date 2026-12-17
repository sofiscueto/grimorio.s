import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import PaginaResultado from "@/components/testes/PaginaResultado";
import { DENTRO_DE_MUNDO, TESTES, categoriaDe, hrefTeste, isTesteId } from "@/lib/testes";

interface Props {
  params: Promise<{ id: string; resultado: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id, resultado } = await params;
  if (!isTesteId(id)) return { title: "Testes" };
  const c = categoriaDe(TESTES[id], resultado);
  return { title: c ? `${c.name} · ${TESTES[id].titulo}` : TESTES[id].titulo };
}

export default async function ResultadoPage({ params }: Props) {
  const { id, resultado } = await params;
  if (!isTesteId(id)) notFound();
  if (DENTRO_DE_MUNDO[id]?.href) redirect(hrefTeste(id, resultado));
  return <PaginaResultado id={id} resultado={resultado} />;
}
