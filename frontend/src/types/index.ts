import type { PointKey } from "@/lib/astro";
import type { TesteId } from "@/lib/testes/comum";

export interface Placement {
  /** 0 = Áries … 11 = Peixes */
  sign: number;
  degree: number | null;
  retrograde: boolean;
}

export type Placements = Partial<Record<PointKey, Placement>>;

export interface Person {
  id: number;
  /** A pessoa que é a dona da conta ("você"). */
  is_self: boolean;
  /** "me": da minha conta (edito e faço os testes); "friend": a pessoa de uma conta amiga (só ver). */
  owner: "me" | "friend";
  /** Nome da conta dona, quando é de um amigo. */
  owner_name: string | null;
  name: string;
  relation: string | null;
  birth_info: string | null;
  /** Nome completo de nascimento (opcional), para a Numerologia. */
  birth_name: string | null;
  placements: Placements;
}

export interface PersonInput {
  name: string;
  relation: string;
  birth_info: string;
  birth_name: string;
  placements: Placements;
}

export interface Reading {
  id: number;
  question: string;
  answer: string;
  created_at: string;
  person_ids: number[];
}

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
}

export type QuizKind = "hogwarts" | "semideus" | TesteId;

export interface QuizResult<T = unknown> {
  person_id: number;
  quiz: QuizKind;
  result: T;
  updated_at: string;
}

/** Outra conta, na lista de amigos ou num pedido de amizade. */
export interface Contato {
  /** id da amizade (para aceitar, recusar, cancelar ou desfazer). */
  id: number;
  user_id: number;
  name: string;
  /** Nome de usuário (o e-mail não aparece para os outros). */
  username: string | null;
  /** Foto da conta (Cloudinary ou imagem do site). */
  avatar_url: string | null;
  /** A pessoa "você" dessa conta (é ela que aparece nos testes), se já foi marcada. */
  person_id: number | null;
}

export interface Amizades {
  friends: Contato[];
  incoming: Contato[];
  outgoing: Contato[];
}

/** Central de notificações do cabeçalho. */
export interface Notificacoes {
  /** Pedidos de amizade que chegaram (dá para aceitar ou recusar dali). */
  pedidos: Contato[];
  /** Conta antiga sem nome de usuário. */
  semUsername: boolean;
  /** Conta sem a pessoa marcada como "você". */
  semPessoa: boolean;
  /** Só para quem cuida do site: times adicionados esperando aprovação. */
  timesParaAprovar: number;
}

export interface User {
  id: number;
  name: string;
  email: string;
  /** Nome de usuário único (sem o @). Contas antigas podem ainda não ter. */
  username: string | null;
  /** Foto: endereço do Cloudinary (enviada) ou caminho de uma imagem do site (/images/...). */
  avatar_url: string | null;
  /** Recebe os e-mails de aviso (pedidos de amizade e resultados dos amigos). */
  email_avisos: boolean;
  /** Cuida do site: aprova os times adicionados pelas pessoas. */
  admin: boolean;
}

/** Um time adicionado por alguém nos testes de time do coração (futebol e basquete). */
export interface TimeAdicionado {
  id: number;
  esporte: "futebol" | "basquete";
  nome: string;
  sigla: string | null;
  cidade: string | null;
  cor: string;
  /** Brasão sem fundo, no Cloudinary (400x400, fundo transparente). */
  brasao_url: string;
  /** Já aprovado (aparece para todo mundo). Sem aprovação, só quem adicionou vê. */
  aprovado: boolean;
  /** Foi esta conta que adicionou. */
  meu: boolean;
}

/** Na fila de aprovação: o time e quem adicionou. */
export interface TimePendente extends TimeAdicionado {
  autor: string | null;
  criado_em: string;
}

/** Uma conta achada na busca de @. */
export interface ContaEncontrada {
  username: string;
  name: string;
  avatar_url: string | null;
  /** Como ela está ligada à minha conta. */
  relacao: "amigo" | "enviado" | "recebido" | null;
  /** id da amizade (para aceitar o pedido que ela mandou). */
  amizade_id: number | null;
}
