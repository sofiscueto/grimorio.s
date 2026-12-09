/**
 * Catálogo do Grimório: os mundos principais (Astros, Hogwarts, Meio-Sangue) e todos os testes juntos,
 * separados em "Universos" (fandoms) e "Personalidade". Usado pela página inicial e por /testes.
 */

import type { QuizKind } from "@/types";
import { MUNDO_BY_KEY } from "./mundos";
import { CAPAS, TESTES_LISTA, type Grupo } from "./testes";

export interface ItemCatalogo {
  key: string;
  href: string;
  titulo: string;
  pergunta: string;
  descricao: string;
  emoji: string;
  cor: string;
  grupo: Grupo;
  /** Mundos principais e testes com capa: aparecem com a imagem do cenário. */
  imagem?: string;
  /** Teste guardado no backend (para contar quantos da turma já fizeram). */
  quiz?: QuizKind;
}

const mundo = (key: "astros" | "hogwarts" | "meio", grupo: Grupo, emoji: string, quiz?: QuizKind): ItemCatalogo => {
  const m = MUNDO_BY_KEY[key];
  return { key, href: m.href, titulo: m.nome, pergunta: m.titulo, descricao: m.descricao, emoji, cor: m.accent, grupo, imagem: m.bg.desktop, quiz };
};

export const CATALOGO: ItemCatalogo[] = [
  mundo("hogwarts", "universo", "🏰", "hogwarts"),
  mundo("meio", "universo", "⚡", "semideus"),
  mundo("astros", "personalidade", "🌙"),
  ...TESTES_LISTA.map((t) => ({
    key: t.id,
    href: `/testes/${t.id}`,
    titulo: t.titulo,
    pergunta: t.pergunta,
    descricao: t.descricao,
    emoji: t.emoji,
    cor: t.cor,
    grupo: t.grupo,
    imagem: CAPAS[t.id]?.desktop ?? CAPAS[t.id]?.mobile,
    quiz: t.id,
  })),
];

export const GRUPOS: { key: Grupo; titulo: string; subtitulo: string }[] = [
  { key: "universo", titulo: "Universos", subtitulo: "Quem você seria nos seus fandoms favoritos: casas, facções, distritos, elementos e muito mais." },
  { key: "personalidade", titulo: "Personalidade", subtitulo: "Mapa astral e testes para se conhecer melhor e entender a turma." },
];
