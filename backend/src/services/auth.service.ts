import { db } from "../config/database";
import { env } from "../config/env";
import { ApiError } from "../utils/ApiError";
import { comparePassword, gastarTempoDeSenha, hashDoToken, hashPassword, novoTokenDeSenha, signToken } from "../utils/auth";
import { createPerson } from "./person.service";
import { emailNovaSenha, sendEmail } from "./email.service";
import { esquecerVersao } from "../middlewares/auth.middleware";

export interface PublicUser {
  id: number;
  name: string;
  /** Nulo nas contas antigas, até a pessoa escolher um. */
  username: string | null;
  email: string;
  /** Foto: endereço do Cloudinary ou caminho de uma imagem do site (/images/...). */
  avatar_url: string | null;
  /** Receber e-mails de aviso (pedidos de amizade e resultados dos amigos). */
  email_avisos: boolean;
  /** Pode aprovar os times adicionados pelas pessoas (ADMIN_USERNAMES). */
  admin: boolean;
}

interface UserRow extends Omit<PublicUser, "email_avisos" | "admin"> {
  email_avisos: number | boolean;
  password_hash: string;
  token_version: number;
  created_at: Date;
}

const toPublic = (u: UserRow): PublicUser => ({ id: u.id, name: u.name, username: u.username, email: u.email, avatar_url: u.avatar_url, email_avisos: Boolean(u.email_avisos), admin: ehAdmin(u.username) });

/** A conta aprova os times adicionados? (nome de usuário em ADMIN_USERNAMES) */
export const ehAdmin = (username: string | null) => !!username && env.ADMIN_USERNAMES.includes(username.toLowerCase());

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

  const user: PublicUser = { id, name, username, email, avatar_url: null, email_avisos: true, admin: ehAdmin(username) };
  return { token: signToken({ sub: id, email, ver: 0 }), user };
}

export async function login(email: string, password: string) {
  const user = await db<UserRow>("users").where({ email }).first();
  // Mesma mensagem e o mesmo tempo para e-mail inexistente e senha errada, para não revelar quem tem conta
  const ok = user ? await comparePassword(password, user.password_hash) : await gastarTempoDeSenha(password);
  if (!user || !ok) throw ApiError.unauthorized("E-mail ou senha incorretos.");
  return { token: signToken({ sub: user.id, email: user.email, ver: user.token_version }), user: toPublic(user) };
}

export async function getUser(id: number): Promise<PublicUser> {
  const user = await db<UserRow>("users").where({ id }).first();
  if (!user) throw ApiError.unauthorized("Conta não encontrada. Entre de novo.");
  return toPublic(user);
}

/** Validade do link de nova senha. */
const VALIDADE_MIN = 60;

/**
 * "Esqueci minha senha". A resposta ao site é sempre a mesma, exista o e-mail ou não, e não espera o envio
 * (o tempo de resposta também não entrega quem tem conta). Um pedido novo cancela os links anteriores.
 */
export async function pedirNovaSenha(email: string): Promise<void> {
  const user = await db<UserRow>("users").where({ email }).first();
  if (!user) return;
  const { token, hash } = novoTokenDeSenha();
  await db.transaction(async (trx) => {
    await trx("password_resets").where({ user_id: user.id }).whereNull("used_at").delete();
    await trx("password_resets").insert({
      user_id: user.id,
      token_hash: hash,
      expires_at: trx.raw("DATE_ADD(NOW(), INTERVAL ? MINUTE)", [VALIDADE_MIN]),
    });
  });
  const link = `${env.SITE_URL}/entrar/nova-senha?token=${encodeURIComponent(token)}`;
  void sendEmail({ to: user.email, ...emailNovaSenha(user.name, link) });
}

const LINK_RUIM = "Esse link não vale mais: ele expira em 1 hora e só funciona uma vez. Peça um novo em \"Esqueci minha senha\".";

/** O link ainda vale? (para a tela de nova senha avisar antes de a pessoa digitar) */
export async function linkDeSenhaValido(token: string): Promise<boolean> {
  const row = await db("password_resets").where({ token_hash: hashDoToken(token) }).whereNull("used_at").andWhere("expires_at", ">", db.fn.now()).first("id");
  return Boolean(row);
}

/**
 * Troca a senha com o link do e-mail. O link é gasto na mesma operação (dois cliques ao mesmo tempo: só um passa),
 * e o token_version sobe: todas as sessões abertas, em qualquer aparelho, deixam de valer. Já devolve a sessão nova.
 */
export async function trocarSenha(token: string, password: string) {
  const password_hash = await hashPassword(password);
  const userId = await db.transaction(async (trx) => {
    const row = await trx("password_resets")
      .where({ token_hash: hashDoToken(token) })
      .whereNull("used_at")
      .andWhere("expires_at", ">", trx.fn.now())
      .forUpdate()
      .first("id", "user_id");
    if (!row) throw ApiError.badRequest(LINK_RUIM);
    await trx("password_resets").where({ id: row.id }).update({ used_at: trx.fn.now() });
    // outros links pendentes da mesma conta também deixam de valer
    await trx("password_resets").where({ user_id: row.user_id }).whereNull("used_at").delete();
    await trx("users").where({ id: row.user_id }).update({ password_hash, token_version: trx.raw("token_version + 1") });
    return row.user_id as number;
  });
  esquecerVersao(userId);
  const user = await db<UserRow>("users").where({ id: userId }).first();
  return { token: signToken({ sub: user!.id, email: user!.email, ver: user!.token_version }), user: toPublic(user!) };
}

/**
 * Trocar a senha estando logada (Configurações): precisa da senha atual. Como no link do e-mail, o token_version sobe
 * e as sessões dos outros aparelhos caem; a deste aparelho continua com o token novo que volta daqui.
 */
export async function mudarSenha(id: number, atual: string, nova: string) {
  const user = await db<UserRow>("users").where({ id }).first();
  if (!user) throw ApiError.unauthorized("Conta não encontrada. Entre de novo.");
  if (!(await comparePassword(atual, user.password_hash))) throw ApiError.badRequest("A senha atual não confere.");
  if (await comparePassword(nova, user.password_hash)) throw ApiError.badRequest("A senha nova é igual à atual.");
  await db("users").where({ id }).update({ password_hash: await hashPassword(nova), token_version: db.raw("token_version + 1") });
  esquecerVersao(id);
  const novo = (await db<UserRow>("users").where({ id }).first())!;
  return { token: signToken({ sub: novo.id, email: novo.email, ver: novo.token_version }), user: toPublic(novo) };
}

/** Troca o nome da conta (o que aparece no menu e para os amigos na busca). */
export async function setNome(id: number, name: string): Promise<PublicUser> {
  await db("users").where({ id }).update({ name });
  return getUser(id);
}

/** Imagens do site que podem virar foto: só caminhos de /images, sem subir de pasta, em formatos de imagem. */
export const IMAGEM_DO_SITE = /^\/images\/(?!.*\.\.)[a-z0-9][a-z0-9/_.-]{0,250}\.(webp|png|jpg|jpeg)$/;

/** Troca a foto da conta (null tira). */
export async function setAvatar(id: number, url: string | null): Promise<PublicUser> {
  await db("users").where({ id }).update({ avatar_url: url });
  return getUser(id);
}

/** Liga ou desliga os e-mails de aviso. */
export async function setEmailAvisos(id: number, ligado: boolean): Promise<PublicUser> {
  await db("users").where({ id }).update({ email_avisos: ligado });
  return getUser(id);
}

export interface ContaEncontrada {
  username: string;
  name: string;
  avatar_url: string | null;
  /** Como essa conta está ligada à minha. */
  relacao: "amigo" | "enviado" | "recebido" | null;
  /** id da amizade (para aceitar o pedido que ela me mandou). */
  amizade_id: number | null;
}

/**
 * Busca contas pelo começo do nome de usuário (como no Instagram): até 8, sem a própria conta.
 * O e-mail nunca aparece; só @, nome e foto.
 */
export async function buscarContas(id: number, termo: string): Promise<ContaEncontrada[]> {
  // "_" e "%" valem como curinga no LIKE: escapa para buscar o caractere mesmo
  const prefixo = termo.replace(/[\\%_]/g, (c) => `\\${c}`);
  const rows = await db<UserRow>("users")
    .whereNot({ id })
    .andWhere("username", "like", `${prefixo}%`)
    .orderByRaw("username = ? desc, char_length(username), username", [termo])
    .limit(8)
    .select("id", "username", "name", "avatar_url");
  if (!rows.length) return [];
  const lacos = await db("friendships")
    .where((q) => q.where({ requester_id: id }).whereIn("addressee_id", rows.map((r) => r.id)))
    .orWhere((q) => q.where({ addressee_id: id }).whereIn("requester_id", rows.map((r) => r.id)));
  return rows.map((r) => {
    const f = lacos.find((x) => x.requester_id === r.id || x.addressee_id === r.id);
    const relacao = !f ? null : f.status === "accepted" ? "amigo" : f.requester_id === id ? "enviado" : "recebido";
    return { username: r.username!, name: r.name, avatar_url: r.avatar_url, relacao, amizade_id: f?.id ?? null };
  });
}
