import "server-only";
import type { Amizades, ApiResponse, Person, QuizKind, QuizResult, Reading } from "@/types";
import { BACKEND_URL } from "@/lib/constants";

/** Busca no backend pelo servidor do site, com o token da sessão. */
async function get<T>(path: string, token: string): Promise<T> {
  const res = await fetch(`${BACKEND_URL}${path}`, { headers: { Authorization: `Bearer ${token}` }, cache: "no-store" });
  if (!res.ok) throw new Error(`Falha ao buscar ${path}: ${res.status}`);
  const json: ApiResponse<T> = await res.json();
  return json.data;
}

export const getPeople = (token: string) => get<Person[]>("/people", token);
export const getReadings = (token: string) => get<Reading[]>("/readings", token);
export const getFriends = (token: string) => get<Amizades>("/friends", token);
export const getQuizResults = <T,>(quiz: QuizKind, token: string) => get<QuizResult<T>[]>(`/quiz-results?quiz=${quiz}`, token);
/** Resultados de todos os testes de uma vez (grade da aba Testes). */
export const getAllQuizResults = (token: string) => get<QuizResult[]>("/quiz-results", token);
