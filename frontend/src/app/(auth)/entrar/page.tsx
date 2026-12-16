import type { Metadata } from "next";
import { safeReturnPath } from "@/lib/constants";
import AuthView from "./AuthView";

export const metadata: Metadata = { title: "Entrar" };

/**
 * Tela de entrar e criar conta. `?modo=criar` abre o cadastro e `?modo=esqueci` o pedido de senha nova; `?voltar=/testes/mbti` leva de volta à página
 * que pediu o login. Os avisos (saiu, sessão expirou) chegam pelo FeedbackProvider.
 */
export default async function EntrarPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const params = await searchParams;
  const modo = params.modo === "criar" || params.modo === "esqueci" ? params.modo : "entrar";
  return <AuthView initialMode={modo} voltar={safeReturnPath(params.voltar) ?? undefined} />;
}
