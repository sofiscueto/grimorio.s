import "server-only";
import { cache } from "react";
import { cookies } from "next/headers";
import type { ApiResponse, User } from "@/types";
import { BACKEND_URL, SESSION_COOKIE } from "@/lib/constants";

export interface Session {
  token: string;
  user: User;
}

/** Sessão atual (token + usuário), conferida no backend. Uma consulta por requisição, graças ao `cache`. */
export const getSession = cache(async (): Promise<Session | null> => {
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  if (!token) return null;
  const res = await fetch(`${BACKEND_URL}/auth/me`, { headers: { Authorization: `Bearer ${token}` }, cache: "no-store" }).catch(() => null);
  if (!res) throw new Error("backend fora do ar");
  if (!res.ok) return null;
  const json: ApiResponse<User> = await res.json();
  return { token, user: json.data };
});

/**
 * O site é aberto a visitantes: as páginas mostram a apresentação de cada mundo para quem não entrou
 * e o caderno para quem entrou. "offline" = havia sessão, mas o backend não respondeu.
 */
export async function readSession(): Promise<Session | null | "offline"> {
  try {
    return await getSession();
  } catch {
    return "offline";
  }
}
