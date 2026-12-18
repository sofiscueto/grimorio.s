import "dotenv/config";
import { z } from "zod";

const envSchema = z.object({
  PORT: z.coerce.number().default(3334),
  NODE_ENV: z.enum(["development", "production", "test"]).default("development"),
  CORS_ORIGIN: z.string().default("http://localhost:3000"),

  DB_HOST: z.string().min(1, "DB_HOST é obrigatório"),
  DB_PORT: z.coerce.number().default(3306),
  DB_USER: z.string().min(1, "DB_USER é obrigatório"),
  DB_PASSWORD: z.string().default(""),
  DB_NAME: z.string().min(1, "DB_NAME é obrigatório"),

  JWT_SECRET: z.string().min(32, "JWT_SECRET precisa ter pelo menos 32 caracteres"),
  JWT_EXPIRES_IN: z.string().default("30d"),
  // Quem criar a conta com este e-mail herda os dados que já existiam antes das contas (pessoas sem dono).
  OWNER_EMAIL: z.string().trim().toLowerCase().email().optional().or(z.literal("").transform(() => undefined)),

  // "Esqueci minha senha": e-mails pela API transacional do Brevo. Sem chave, em desenvolvimento o link aparece no terminal do backend;
  // em produção o pedido é aceito, mas nenhum e-mail sai (e o erro fica no log).
  BREVO_API_KEY: z.string().trim().optional(),
  // Remetente verificado no Brevo (Senders), "Nome <email>" ou só o e-mail.
  EMAIL_FROM: z.string().optional(),
  // Endereço público do site, para montar o link do e-mail (sem barra no fim).
  SITE_URL: z.string().url().default("http://localhost:3000").transform((v) => v.replace(/\/+$/, "")),

  // Fotos de perfil enviadas pelas pessoas (Cloudinary, plano grátis). Sem as três, o envio fica desligado
  // e dá para escolher só as imagens do próprio site.
  CLOUDINARY_CLOUD_NAME: z.string().optional(),
  CLOUDINARY_API_KEY: z.string().optional(),
  CLOUDINARY_API_SECRET: z.string().optional(),

  // Contas que aprovam os times adicionados pelas pessoas: nomes de usuário (sem o @), separados por vírgula.
  ADMIN_USERNAMES: z
    .string()
    .default("")
    .transform((v) => v.split(",").map((s) => s.trim().replace(/^@/, "").toLowerCase()).filter(Boolean)),

  // Opcional: sem chave, as rotas do Claude respondem 503 e o resto da API segue normal.
  ANTHROPIC_API_KEY: z.string().optional(),
  ANTHROPIC_MODEL: z.string().default("claude-opus-5-5"),
});

export const env = envSchema.parse(process.env);
