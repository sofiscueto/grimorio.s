"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { BACKEND_URL, FLASH_COOKIE, SESSION_COOKIE, SESSION_MAX_AGE, safeReturnPath } from "@/lib/constants";
import type { ToastTone } from "@/components/Feedback";

export interface AuthState {
  error?: string;
  errors?: Record<string, string>;
}

/** Deixa um aviso para a próxima tela (o FeedbackProvider mostra e apaga). */
async function flash(tone: ToastTone, title: string, message?: string) {
  (await cookies()).set(FLASH_COOKIE, JSON.stringify({ tone, title, message }), {
    sameSite: "lax",
    path: "/",
    maxAge: 60,
  });
}

const firstName = (name?: string) => name?.trim().split(/\s+/)[0] ?? "";

async function authenticate(path: "login" | "register", body: Record<string, string>): Promise<AuthState | { name?: string }> {
  let res: Response;
  try {
    res = await fetch(`${BACKEND_URL}/auth/${path}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
      cache: "no-store",
    });
  } catch {
    return { error: "Não consegui falar com o servidor. Confira a conexão e tente de novo." };
  }

  const json = await res.json().catch(() => ({}));
  if (!res.ok) return { error: json.message ?? "Não deu certo. Tente de novo.", errors: json.errors };

  // Token num cookie httpOnly: o JavaScript da página não consegue ler (mesmo padrão da Locadora)
  (await cookies()).set(SESSION_COOKIE, json.data.token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: SESSION_MAX_AGE,
  });
  return { name: json.data.user?.name };
}

export async function loginAction(_prev: AuthState, formData: FormData): Promise<AuthState> {
  const result = await authenticate("login", {
    email: String(formData.get("email") ?? ""),
    password: String(formData.get("password") ?? ""),
  });
  if ("error" in result) return result;
  const name = firstName((result as { name?: string }).name);
  await flash("magic", name ? `Que bom te ver de novo, ${name}` : "Que bom te ver de novo", "Seu grimório está do jeitinho que você deixou.");
  redirect(safeReturnPath(formData.get("voltar")) ?? "/");
}

export async function registerAction(_prev: AuthState, formData: FormData): Promise<AuthState> {
  const password = String(formData.get("password") ?? "");
  if (password !== String(formData.get("confirm") ?? "")) {
    return { error: "As senhas não são iguais.", errors: { confirm: "As senhas não são iguais" } };
  }
  const result = await authenticate("register", {
    name: String(formData.get("name") ?? ""),
    username: String(formData.get("username") ?? ""),
    email: String(formData.get("email") ?? ""),
    password,
  });
  if ("error" in result) return result;
  const name = firstName((result as { name?: string }).name);
  await flash("magic", name ? `Boas-vindas, ${name}!` : "Boas-vindas!", "Sua conta foi criada. Agora é só escolher um teste e chamar os amigos.");
  // A pessoa "você" já nasce com a conta: sem página de volta, começa pela página inicial
  redirect(safeReturnPath(formData.get("voltar")) ?? "/");
}

export async function logoutAction() {
  const store = await cookies();
  const token = store.get(SESSION_COOKIE)?.value;
  let name = "";
  if (token) {
    try {
      const res = await fetch(`${BACKEND_URL}/auth/me`, { headers: { Authorization: `Bearer ${token}` }, cache: "no-store" });
      if (res.ok) name = firstName((await res.json()).data?.name);
    } catch {}
  }
  store.delete(SESSION_COOKIE);
  await flash("success", name ? `Até logo, ${name}!` : "Até logo!", "Você saiu da sua conta. Tudo fica guardado para a próxima vez.");
  redirect("/");
}
