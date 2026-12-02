import { db } from "../config/database";
import { env } from "../config/env";
import { ApiError } from "../utils/ApiError";
import { comparePassword, hashPassword, signToken } from "../utils/auth";

export interface PublicUser {
  id: number;
  name: string;
  email: string;
}

interface UserRow extends PublicUser {
  password_hash: string;
  created_at: Date;
}

const toPublic = (u: UserRow): PublicUser => ({ id: u.id, name: u.name, email: u.email });

export async function register(name: string, email: string, password: string) {
  const exists = await db<UserRow>("users").where({ email }).first();
  if (exists) throw ApiError.conflict("Já existe uma conta com esse e-mail. Tente entrar.", { email: "E-mail: já cadastrado" });

  const password_hash = await hashPassword(password);
  const id = await db.transaction(async (trx) => {
    const [newId] = await trx("users").insert({ name, email, password_hash });
    // A dona do site herda os mapas, leituras e testes criados antes das contas existirem
    if (env.OWNER_EMAIL && email === env.OWNER_EMAIL) {
      await trx("people").whereNull("user_id").update({ user_id: newId });
      await trx("readings").whereNull("user_id").update({ user_id: newId });
    }
    return newId;
  });

  const user: PublicUser = { id, name, email };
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
