import { db } from "../config/database";
import { env } from "../config/env";
import nomesTestes from "../data/nomes-testes.json";
import type { Quiz } from "../schemas/quiz.schema";
import { friendIds } from "./friendship.service";
import { emailAmizadeAceita, emailPedidoAmizade, emailResultadoAmigo, sendEmail } from "./email.service";

/**
 * E-mails de aviso entre amigos: pedido recebido, pedido aceito e "um amigo fez um teste que você também fez".
 * Só para quem deixou os avisos ligados (users.email_avisos). Tudo roda depois da resposta ao site:
 * quem chama não espera, e um erro aqui nunca atrapalha a amizade ou o teste.
 */

interface ContaRow {
  id: number;
  name: string;
  username: string | null;
  email: string;
  email_avisos: number | boolean;
}

const contas = (ids: number[]) => db<ContaRow>("users").whereIn("id", ids).select("id", "name", "username", "email", "email_avisos");

/** Roda em segundo plano e só registra o erro. */
const emSegundoPlano = (tarefa: () => Promise<unknown>) => {
  setImmediate(() => tarefa().catch((error) => console.error("[avisos]", error)));
};

/** `de` mandou pedido de amizade para `para`. */
export function avisarPedido(paraId: number, deId: number) {
  emSegundoPlano(async () => {
    const [para, de] = await Promise.all([contas([paraId]).first(), contas([deId]).first()]);
    if (para?.email_avisos && de) await sendEmail({ to: para.email, ...emailPedidoAmizade(para, de) });
  });
}

/** `de` aceitou o pedido que `para` tinha mandado. */
export function avisarAceite(paraId: number, deId: number) {
  emSegundoPlano(async () => {
    const [para, de] = await Promise.all([contas([paraId]).first(), contas([deId]).first()]);
    if (para?.email_avisos && de) await sendEmail({ to: para.email, ...emailAmizadeAceita(para, de) });
  });
}

type Nomes = Record<string, { titulo: string; caminho: string; resultados: Record<string, string> }>;

/** A chave do resultado guardado, em cada formato (Hogwarts: casa; Meio-Sangue: parente; testes: result). */
export function chaveDoResultado(quiz: Quiz, result: unknown): string | null {
  const r = (result ?? {}) as Record<string, unknown>;
  const chave = quiz === "hogwarts" ? r.house : quiz === "semideus" ? r.parent : r.result;
  return typeof chave === "string" && chave ? chave : null;
}

/**
 * A pessoa "você" de `deId` acabou de tirar um resultado novo em `quiz`: avisa os amigos que também fizeram
 * esse teste (com a pessoa "você" deles). Quem chama só pede o aviso quando o resultado mudou, para refazer o
 * teste e tirar a mesma coisa não mandar e-mail de novo.
 */
export function avisarResultado(deId: number, quiz: Quiz, result: unknown) {
  emSegundoPlano(async () => {
    const amigos = await friendIds(deId);
    if (!amigos.length) return;
    // amigos que fizeram o mesmo teste com a pessoa "você" e deixaram os avisos ligados
    const ids: number[] = await db("people")
      .join("quiz_results", "quiz_results.person_id", "people.id")
      .join("users", "users.id", "people.user_id")
      .whereIn("people.user_id", amigos)
      .andWhere({ "people.is_self": true, "quiz_results.quiz": quiz, "users.email_avisos": true })
      .distinct()
      .pluck("people.user_id");
    if (!ids.length) return;
    const [de, ...destinos] = await Promise.all([contas([deId]).first(), ...ids.map((id) => contas([id]).first())]);
    if (!de) return;

    const info = (nomesTestes as Nomes)[quiz];
    const chave = chaveDoResultado(quiz, result);
    const nome = chave ? (info?.resultados[chave] ?? (chave.length <= 30 ? chave : null)) : null;
    const link = `${env.SITE_URL}${info?.caminho ?? "/testes"}`;
    for (const para of destinos) {
      if (para) await sendEmail({ to: para.email, ...emailResultadoAmigo(para, de, info?.titulo ?? "do Grimório", nome, link) });
    }
  });
}
