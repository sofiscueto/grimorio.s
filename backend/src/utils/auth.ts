import { createHash, randomBytes } from "node:crypto";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { env } from "../config/env";

/** 10 rodadas: no bcryptjs (JavaScript puro), 12 já deixava o login com mais de 1 segundo. */
const SALT_ROUNDS = 10;

export interface JwtPayload {
  /** id do usuário */
  sub: number;
  email: string;
  /** users.token_version quando o token foi criado: se a senha mudar depois, o token deixa de valer. */
  ver: number;
}

export function hashPassword(plain: string): Promise<string> {
  return bcrypt.hash(plain, SALT_ROUNDS);
}

export function comparePassword(plain: string, hash: string): Promise<boolean> {
  return bcrypt.compare(plain, hash);
}

/** Hash de mentira, para o login gastar o mesmo tempo quando o e-mail não existe (não dá para descobrir quem tem conta pelo tempo). */
const HASH_FALSO = bcrypt.hashSync("senha-que-ninguem-tem", SALT_ROUNDS);
export const gastarTempoDeSenha = (plain: string) => bcrypt.compare(plain, HASH_FALSO).then(() => false);

export function signToken(payload: JwtPayload): string {
  return jwt.sign(payload, env.JWT_SECRET, { algorithm: "HS256", expiresIn: env.JWT_EXPIRES_IN } as jwt.SignOptions);
}

export function verifyToken(token: string): JwtPayload {
  // Só HS256: um token com outro algoritmo (ou "none") é recusado
  const decoded = jwt.verify(token, env.JWT_SECRET, { algorithms: ["HS256"] }) as unknown as Partial<JwtPayload>;
  return { sub: Number(decoded.sub), email: String(decoded.email ?? ""), ver: Number(decoded.ver ?? 0) };
}

/** Token aleatório para o link do e-mail (256 bits) e o hash que fica no banco. */
export function novoTokenDeSenha(): { token: string; hash: string } {
  const token = randomBytes(32).toString("base64url");
  return { token, hash: hashDoToken(token) };
}

export const hashDoToken = (token: string) => createHash("sha256").update(token).digest("hex");
