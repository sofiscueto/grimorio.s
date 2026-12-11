import type { Person } from "@/types";

/**
 * Quem aparece selecionado ao abrir uma página: a última pessoa escolhida (cookie), senão você,
 * senão a primeira pessoa da sua conta, senão a primeira da lista (um amigo).
 */
export function pessoaInicial(people: Person[], salvo: number | null): number | null {
  if (salvo && people.some((p) => p.id === salvo)) return salvo;
  return (people.find((p) => p.owner === "me" && p.is_self) ?? people.find((p) => p.owner === "me") ?? people[0])?.id ?? null;
}

/** A pessoa é de uma conta amiga: dá para ver, mas não para fazer teste, editar ou apagar. */
export const ehAmigo = (p: Person | null | undefined) => p?.owner === "friend";
