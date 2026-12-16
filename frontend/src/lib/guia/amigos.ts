import "server-only";
import type { Person, QuizKind, QuizResult } from "@/types";
import { readSession } from "../session";
import { getPeople, getQuizResults } from "../serverApi";

/**
 * Você e seus amigos, para as páginas do guia. `null` = a pessoa não entrou (a página mostra o convite).
 * Se o backend falhar, devolve listas vazias: o guia continua funcionando sem a parte dos amigos.
 */
export async function amigosDoGuia<T = never>(quiz?: QuizKind): Promise<{ people: Person[]; results: QuizResult<T>[] } | null> {
  const session = await readSession();
  if (!session || session === "offline") return null;
  try {
    const [people, results] = await Promise.all([getPeople(session.token), quiz ? getQuizResults<T>(quiz, session.token) : Promise.resolve([])]);
    return { people, results };
  } catch {
    return { people: [], results: [] };
  }
}
