import type { Amizades, ContaEncontrada, Notificacoes, ApiResponse, Person, PersonInput, Placements, QuizKind, QuizResult, Reading, TimeAdicionado, TimePendente, User } from "@/types";

/**
 * Chamadas feitas pelo navegador. Vão para /api (rota do próprio site), que acrescenta o token da sessão
 * e repassa ao backend: o token fica num cookie httpOnly e nunca aparece para o JavaScript da página.
 * As buscas feitas pelo servidor ficam em serverApi.ts.
 */
const API_URL = "/api";

/** Sessão vencida no meio do uso: volta para a tela de entrar. */
function handleExpired(res: Response) {
  if (res.status === 401 && typeof window !== "undefined") window.location.href = `/entrar?expirou=1&voltar=${encodeURIComponent(window.location.pathname)}`;
}

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${API_URL}${path}`, { cache: "no-store", ...init });
  handleExpired(res);
  if (res.status === 204) return undefined as T;
  const json = (await res.json().catch(() => ({}))) as Partial<ApiResponse<T>>;
  if (!res.ok) throw new Error(json.message ?? "Não deu para falar com o servidor agora.");
  return json.data as T;
}

const jsonInit = (method: string, body: unknown): RequestInit => ({
  method,
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify(body),
});

/** Campos de texto vazios vão como null para o backend. */
function toPayload(input: PersonInput) {
  return {
    name: input.name.trim(),
    relation: input.relation.trim() || null,
    birth_info: input.birth_info.trim() || null,
    birth_name: input.birth_name.trim() || null,
    placements: input.placements,
  };
}


export const createPerson = (input: PersonInput) => request<Person>("/people", jsonInit("POST", toPayload(input)));
export const updatePerson = (id: number, input: PersonInput) =>
  request<Person>(`/people/${id}`, jsonInit("PUT", toPayload(input)));
export const deletePerson = (id: number) => request<void>(`/people/${id}`, { method: "DELETE" });
/** Marca a pessoa como "você" (a dona da conta). */
export const markSelf = (id: number) => request<Person>(`/people/${id}/self`, { method: "PUT" });

export const getFriends = () => request<Amizades>("/friends");

export const getNotificacoes = () => request<Notificacoes>("/notifications");

/** Contas cujo @ começa com o que foi digitado (a partir de 2 letras). */
export const buscarContas = (q: string, signal?: AbortSignal) => request<ContaEncontrada[]>(`/users/search?q=${encodeURIComponent(q)}`, { signal });

/** Foto de perfil: uma imagem do site (caminho /images/...) ou null para tirar. */
export const setAvatarDoSite = (imagem: string | null) => request<User>("/auth/avatar", jsonInit("PUT", { imagem }));

/** Foto de perfil enviada do aparelho (até 2 MB; o servidor recorta em 400x400). */
export function enviarAvatar(foto: File) {
  const body = new FormData();
  body.append("foto", foto);
  return request<User>("/auth/avatar", { method: "POST", body });
}

export const setNome = (name: string) => request<User>("/auth/nome", jsonInit("PUT", { name }));
export const setEmailAvisos = (ligado: boolean) => request<User>("/auth/preferencias", jsonInit("PUT", { email_avisos: ligado }));
/** Pede amizade pelo nome de usuário. "accepted" quando a outra pessoa já tinha pedido (vira amizade na hora). */
export const requestFriend = (username: string) => request<{ status: "pending" | "accepted" }>("/friends", jsonInit("POST", { username }));
export const usernameDisponivel = (username: string) =>
  request<{ disponivel: boolean; motivo: string | null }>(`/auth/username/${encodeURIComponent(username)}`);
export const setUsername = (username: string) => request<User>("/auth/username", jsonInit("PUT", { username }));
export const acceptFriend = (id: number) => request<void>(`/friends/${id}/accept`, { method: "POST" });
/** Recusa um pedido, cancela um pedido enviado ou desfaz a amizade. */
export const removeFriend = (id: number) => request<void>(`/friends/${id}`, { method: "DELETE" });

/** Times adicionados de um esporte: os aprovados e os que esta conta adicionou (ainda esperando). */
export const listarTimes = (esporte: TimeAdicionado["esporte"]) => request<TimeAdicionado[]>(`/times?esporte=${esporte}`);
/** Um time pelo id (para o brasão de um resultado salvo). */
export const buscarTime = (id: number) => request<TimeAdicionado>(`/times/${id}`);

/** Adiciona um time (o brasão precisa ser PNG ou WebP sem fundo). Ele entra na fila de aprovação. */
export function adicionarTime(dados: { esporte: TimeAdicionado["esporte"]; nome: string; sigla: string; cidade: string; cor: string }, brasao: File) {
  const body = new FormData();
  for (const [k, v] of Object.entries(dados)) body.append(k, v);
  body.append("brasao", brasao);
  return request<TimeAdicionado>("/times", { method: "POST", body });
}

/** Só para quem cuida do site: a fila de aprovação, aprovar e recusar (ou tirar do site). */
export const timesPendentes = () => request<TimePendente[]>("/times/pendentes");
export const aprovarTime = (id: number) => request<void>(`/times/${id}/aprovar`, { method: "POST" });
export const removerTime = (id: number) => request<void>(`/times/${id}`, { method: "DELETE" });

export const createReading = (body: { question: string; answer: string; person_ids: number[] }) =>
  request<Reading>("/readings", jsonInit("POST", body));
export const deleteReading = (id: number) => request<void>(`/readings/${id}`, { method: "DELETE" });

export async function importChart(files: File[]): Promise<Placements> {
  const form = new FormData();
  files.forEach((f) => form.append("images", f));
  const data = await request<{ placements: Placements }>("/chart-import", { method: "POST", body: form });
  return data.placements;
}

/**
 * Pergunta ao Claude. O texto chega aos poucos em `onText` (texto acumulado até agora).
 * Devolve a resposta completa.
 */
export async function askClaude(
  body: { question: string; person_ids: number[] },
  onText: (textSoFar: string) => void,
  signal: AbortSignal
): Promise<string> {
  const res = await fetch(`${API_URL}/ask`, { ...jsonInit("POST", body), signal });
  handleExpired(res);
  if (!res.ok || !res.body) {
    const json = (await res.json().catch(() => ({}))) as { message?: string };
    throw new Error(json.message ?? "Não deu para responder agora. Tente de novo.");
  }
  const reader = res.body.getReader();
  const decoder = new TextDecoder();
  let text = "";
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    text += decoder.decode(value, { stream: true });
    onText(text);
  }
  text += decoder.decode();
  onText(text);
  return text;
}

export const saveQuizResult = <T,>(personId: number, quiz: QuizKind, result: T) =>
  request<QuizResult<T>>(`/people/${personId}/quiz/${quiz}`, jsonInit("PUT", result));
export const deleteQuizResult = (personId: number, quiz: QuizKind) =>
  request<void>(`/people/${personId}/quiz/${quiz}`, { method: "DELETE" });
