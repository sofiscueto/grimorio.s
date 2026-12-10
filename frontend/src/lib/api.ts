import type { ApiResponse, Person, PersonInput, Placements, QuizKind, QuizResult, Reading } from "@/types";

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
