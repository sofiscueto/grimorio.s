/**
 * Catálogo do Grimório: os mundos principais (Astros, Hogwarts, Meio-Sangue), todos os testes e os cálculos
 * do grupo Místico, separados nos grupos de GRUPOS. Usado pela página inicial e por /testes.
 */

import type { QuizKind } from "@/types";
import { MUNDO_BY_KEY } from "./mundos";
import { MISTICOS_LISTA } from "./mistico";
import { CAPA_ANIMACOES, CAPAS, DENTRO_DE_MUNDO, INDISPONIVEIS, MISTICOS_INDISPONIVEIS, TESTES_LISTA, type Grupo } from "./testes";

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
  /** Teste guardado no backend (para contar quantos dos seus amigos já fizeram). */
  quiz?: QuizKind;
  /** Texto do rodapé do cartão, quando não é "Fazer o teste" nem "Entrar em…". */
  acao?: string;
  /** Ainda não pronto (INDISPONIVEIS): cartão apagado, com "Em breve", sem link. */
  indisponivel?: boolean;
}

const mundo = (key: "astros" | "hogwarts" | "meio", grupo: Grupo, emoji: string, quiz?: QuizKind): ItemCatalogo => {
  const m = MUNDO_BY_KEY[key];
  return { key, href: m.href, titulo: m.nome, pergunta: m.titulo, descricao: m.descricao, emoji, cor: m.accent, grupo, imagem: m.bg.desktop, quiz };
};

const TODOS: ItemCatalogo[] = [
  mundo("hogwarts", "universo", "🏰", "hogwarts"),
  mundo("meio", "universo", "⚡", "semideus"),
  mundo("astros", "personalidade", "🌙"),
  // os filmes da Pixar e da DreamWorks ficam dentro de /animacoes
  {
    key: "animacoes",
    href: "/animacoes",
    titulo: "Animações",
    pergunta: "Qual personagem de animação você seria?",
    descricao: "Um teste para cada filme da Pixar e da DreamWorks: Toy Story, Shrek, Kung Fu Panda, Divertida Mente e muitos outros.",
    emoji: "",
    cor: "#3a8fd0",
    grupo: "universo",
    imagem: CAPA_ANIMACOES.desktop,
    acao: "Ver os filmes",
  },
  // testes que moram dentro de um mundo (os de Harry Potter, em /hogwarts) aparecem só lá
  ...TESTES_LISTA.filter((t) => !DENTRO_DE_MUNDO[t.id]).map((t) => ({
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
    indisponivel: INDISPONIVEIS.has(t.id),
  })),
  ...MISTICOS_LISTA.map((m) => ({
    key: m.id,
    href: `/mistico/${m.id}`,
    titulo: m.titulo,
    pergunta: m.pergunta,
    descricao: m.descricao,
    emoji: "",
    cor: m.cor,
    grupo: "mistico" as Grupo,
    imagem: m.capa.desktop,
    acao: m.acao,
    indisponivel: MISTICOS_INDISPONIVEIS.has(m.id),
  })),
];

export const GRUPOS: { key: Grupo; titulo: string; subtitulo: string }[] = [
  { key: "universo", titulo: "Universos", subtitulo: "Quem você seria nos seus fandoms favoritos: casas, facções, distritos, elementos e muito mais." },
  { key: "personalidade", titulo: "Personalidade", subtitulo: "Mapa astral e testes para se conhecer melhor e entender os amigos." },
  { key: "esportes", titulo: "Esportes", subtitulo: "Qual time combina com o seu jeito (sem precisar trocar de torcida)." },
  { key: "emocoes", titulo: "Emoções e relações", subtitulo: "Testes só para diversão sobre como você sente, ama e convive. Não são diagnóstico." },
  { key: "estetica", titulo: "Estética", subtitulo: "O estilo, as cores e o clima que combinam com você." },
  { key: "mistico", titulo: "Místico", subtitulo: "Tarot, numerologia, horóscopo chinês e horas iguais: o que a sua data de nascimento (e o seu jeito) diz." },
];

/**
 * Em cada grupo, ordem alfabética: nenhum universo vem na frente dos outros (Hogwarts e Meio-Sangue
 * entram no meio, como qualquer teste). Os "Em breve" vão para o fim.
 */
export const CATALOGO: ItemCatalogo[] = [...TODOS].sort(
  (a, b) => Number(!!a.indisponivel) - Number(!!b.indisponivel) || a.titulo.localeCompare(b.titulo, "pt-BR")
);
