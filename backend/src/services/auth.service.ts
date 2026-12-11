import { db } from "../config/database";
import { env } from "../config/env";
import { ApiError } from "../utils/ApiError";
import { comparePassword, hashPassword, signToken } from "../utils/auth";
import { createPerson } from "./person.service";

export interface PublicUser {
  id: number;
  name: string;
  /** Nulo nas contas antigas, até a pessoa escolher um. */
  username: string | null;
  email: string;
}

interface UserRow extends PublicUser {
  password_hash: string;
  created_at: Date;
}

const toPublic = (u: UserRow): PublicUser => ({ id: u.id, name: u.name, username: u.username, email: u.email });

const EM_USO = { username: "Nome de usuário: já está em uso, escolha outro" };

/** O nome de usuário está livre (para outra conta que não `exceto`)? */
export async function usernameLivre(username: string, exceto?: number): Promise<boolean> {
  const row = await db<UserRow>("users").where({ username }).first("id");
  return !row || row.id === exceto;
}

/** Escolhe ou troca o nome de usuário da conta. */
export async function setUsername(id: number, username: string): Promise<PublicUser> {
  if (!(await usernameLivre(username, id))) throw ApiError.conflict("Esse nome de usuário já está em uso.", EM_USO);
  await db("users").where({ id }).update({ username });
  return getUser(id);
}

export async function register(name: string, username: string, email: string, password: string) {
  const exists = await db<UserRow>("users").where({ email }).first();
  if (exists) throw ApiError.conflict("Já existe uma conta com esse e-mail. Tente entrar.", { email: "E-mail: já cadastrado" });
  if (!(await usernameLivre(username))) throw ApiError.conflict("Esse nome de usuário já está em uso.", EM_USO);

  const password_hash = await hashPassword(password);
  const id = await db.transaction(async (trx) => {
    const [newId] = await trx("users").insert({ name, username, email, password_hash });
    // A dona do site herda os mapas, leituras e testes criados antes das contas existirem
    if (env.OWNER_EMAIL && email === env.OWNER_EMAIL) {
      await trx("people").whereNull("user_id").update({ user_id: newId });
      await trx("readings").whereNull("user_id").update({ user_id: newId });
    }
    // toda conta nova já começa com a pessoa "você": é ela que faz os testes e que os amigos veem
    if (!(await trx("people").where({ user_id: newId, is_self: true }).first())) {
      await createPerson(newId, { name, relation: null, birth_info: null, birth_name: null, placements: {} }, true, trx);
    }
    return newId;
  });

  const user: PublicUser = { id, name, username, email };
  return { token: signToken({ sub: id, email }), user };
}

export async function login(email: string, password: string) {
  const user = await db<UserRow>("users").where({ email }).first();
  // Mesma mensagem para e-mail inexistente e senha errada, para não revelar quem tem conta
  if (!user || !(await comparePassword(password, user.password_hash))) {
    throw ApiError.unauthorized("E-mail ou senha incorretos.");
  }
  return { token: signToken({ sub: user.id, email: user.email }), user: toPublic(user) };
}

export async function getUser(id: number): Promise<PublicUser> {
  const user = await db<UserRow>("users").where({ id }).first();
  if (!user) throw ApiError.unauthorized("Conta não encontrada. Entre de novo.");
  return toPublic(user);
}
