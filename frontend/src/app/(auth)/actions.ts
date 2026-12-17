"use server";

import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { BACKEND_URL, FLASH_COOKIE, SESSION_COOKIE, SESSION_MAX_AGE, safeReturnPath } from "@/lib/constants";
import type { ToastTone } from "@/components/Feedback";

export interface AuthState {
  error?: string;
  errors?: Record<string, string>;
  /** "Esqueci minha senha": o pedido foi recebido (aparece igual, exista o e-mail ou não). */
  enviado?: string;
}

/**
 * IP de quem está no navegador, para o limite de tentativas do backend contar por pessoa. Sem isso, todo
 * login chega do mesmo endereço (o servidor do site) e um único abusado travaria o login de todo mundo.
 */
async function ipDoVisitante(): Promise<Record<string, string>> {
  const h = await headers();
  const ip = h.get("x-forwarded-for") ?? h.get("x-real-ip");
  return ip ? { "X-Forwarded-For": ip } : {};
}

/** Token num cookie httpOnly: o JavaScript da página não consegue ler (mesmo padrão da Locadora). */
async function guardarSessao(token: string) {
  (await cookies()).set(SESSION_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: SESSION_MAX_AGE,
  });
}

interface RespostaAuth {
  message?: string;
  errors?: Record<string, string>;
  data?: { token?: string; user?: { name?: string } };
}

async function postAuth(path: string, body: Record<string, string>): Promise<{ ok: boolean; json: RespostaAuth } | null> {
  try {
    const res = await fetch(`${BACKEND_URL}/auth/${path}`, {
      method: "POST",
      headers: { "Content-Type": "application/json", ...(await ipDoVisitante()) },
      body: JSON.stringify(body),
      cache: "no-store",
    });
    return { ok: res.ok, json: await res.json().catch(() => ({})) };
  } catch {
    return null;
  }
}

const SEM_SERVIDOR = "Não consegui falar com o servidor. Confira a conexão e tente de novo.";

/** Deixa um aviso para a próxima tela (o FeedbackProvider mostra e apaga). */
async function flash(tone: ToastTone, title: string, message?: string) {
  (await cookies()).set(FLASH_COOKIE, JSON.stringify({ tone, title, message }), {
    sameSite: "lax",
    path: "/",
    maxAge: 60,
  });
}

const firstName = (name?: string) => name?.trim().split(/\s+/)[0] ?? "";

async function authenticate(path: "login" | "register" | "reset", body: Record<string, string>): Promise<AuthState | { name?: string }> {
  const r = await postAuth(path, body);
  if (!r) return { error: SEM_SERVIDOR };
  if (!r.ok) return { error: r.json.message ?? "Não deu certo. Tente de novo.", errors: r.json.errors };
  if (!r.json.data?.token) return { error: "Não deu certo. Tente de novo." };
  await guardarSessao(r.json.data.token);
  return { name: r.json.data.user?.name };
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

/** "Esqueci minha senha": pede o link. A resposta na tela é sempre a mesma, exista a conta ou não. */
export async function forgotAction(_prev: AuthState, formData: FormData): Promise<AuthState> {
  const email = String(formData.get("email") ?? "").trim();
  const r = await postAuth("forgot", { email });
  if (!r) return { error: SEM_SERVIDOR };
  if (!r.ok) return { error: r.json.message ?? "Não deu certo. Tente de novo.", errors: r.json.errors };
  return { enviado: email };
}

/** Nova senha pelo link do e-mail: troca, derruba as sessões antigas e já entra com a nova. */
export async function resetAction(_prev: AuthState, formData: FormData): Promise<AuthState> {
  const password = String(formData.get("password") ?? "");
  if (password !== String(formData.get("confirm") ?? "")) {
    return { error: "As senhas não são iguais.", errors: { confirm: "As senhas não são iguais" } };
  }
  const result = await authenticate("reset", { token: String(formData.get("token") ?? ""), password });
  if ("error" in result) return result;
  const name = firstName((result as { name?: string }).name);
  await flash("magic", name ? `Senha nova guardada, ${name}` : "Senha nova guardada", "Você já entrou com ela. Nos outros aparelhos, é só entrar de novo.");
  redirect("/");
}

export interface SenhaState {
  error?: string;
  errors?: Record<string, string>;
  ok?: boolean;
}

/**
 * Trocar a senha em Configurações (precisa da atual). O backend derruba as sessões dos outros aparelhos e devolve
 * uma sessão nova, que fica guardada aqui: este aparelho continua logado.
 */
export async function mudarSenhaAction(_prev: SenhaState, formData: FormData): Promise<SenhaState> {
  const password = String(formData.get("password") ?? "");
  if (password !== String(formData.get("confirm") ?? "")) {
    return { error: "As senhas não são iguais.", errors: { confirm: "As senhas não são iguais" } };
  }
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  if (!token) return { error: "Sua sessão acabou. Entre de novo." };
  try {
    const res = await fetch(`${BACKEND_URL}/auth/senha`, {
      method: "PUT",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}`, ...(await ipDoVisitante()) },
      body: JSON.stringify({ atual: String(formData.get("atual") ?? ""), password }),
      cache: "no-store",
    });
    const json: RespostaAuth = await res.json().catch(() => ({}));
    if (!res.ok) return { error: json.message ?? "Não deu certo. Tente de novo.", errors: json.errors };
    if (json.data?.token) await guardarSessao(json.data.token);
    return { ok: true };
  } catch {
    return { error: SEM_SERVIDOR };
  }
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
