import type { Metadata } from "next";
import { safeReturnPath } from "@/lib/constants";
import AuthView from "./AuthView";

export const metadata: Metadata = { title: "Entrar" };

/**
 * Tela de entrar e criar conta. `?modo=criar` abre o cadastro; `?voltar=/testes/mbti` leva de volta à página
 * que pediu o login. Os avisos (saiu, sessão expirou) chegam pelo FeedbackProvider.
 */
export default async function EntrarPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const params = await searchParams;
  return <AuthView initialMode={params.modo === "criar" ? "criar" : "entrar"} voltar={safeReturnPath(params.voltar) ?? undefined} />;
}
