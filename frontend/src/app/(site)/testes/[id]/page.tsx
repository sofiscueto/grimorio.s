import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import PaginaTeste from "@/components/testes/PaginaTeste";
import { DENTRO_DE_MUNDO, TESTES, hrefTeste, isTesteId } from "@/lib/testes";

interface Props {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  return { title: isTesteId(id) ? TESTES[id].titulo : "Testes" };
}

export default async function TestePage({ params }: Props) {
  const { id } = await params;
  if (!isTesteId(id)) notFound();
  // teste que mora dentro de um mundo: o endereço dele é lá
  if (DENTRO_DE_MUNDO[id]?.href) redirect(hrefTeste(id));
  return <PaginaTeste id={id} />;
}
