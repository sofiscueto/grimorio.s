import "server-only";
import { cache } from "react";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import type { ApiResponse, User } from "@/types";
import { BACKEND_URL, SESSION_COOKIE } from "@/lib/constants";

/** Sessão atual (token + usuário), conferida no backend. Uma consulta por requisição, graças ao `cache`. */
export const getSession = cache(async (): Promise<{ token: string; user: User } | null> => {
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  if (!token) return null;
  const res = await fetch(`${BACKEND_URL}/auth/me`, { headers: { Authorization: `Bearer ${token}` }, cache: "no-store" }).catch(() => null);
  if (!res) throw new Error("backend fora do ar");
  if (!res.ok) return null;
  const json: ApiResponse<User> = await res.json();
  return { token, user: json.data };
});

/** Exige login; sem sessão válida, manda para a tela de entrar (que apaga o cookie vencido). */
export async function requireSession() {
  const session = await getSession();
  if (!session) redirect("/entrar?expirou=1");
  return session;
}
