/**
 * Os três mundos principais do Grimório (os outros universos ficam na aba Testes).
 * Usado pela página inicial e pela apresentação que visitantes veem antes de entrar.
 */

import { Castle, Flame, Landmark, Moon, Sparkles, Target, WandSparkles, Zap, type LucideIcon } from "lucide-react";

export type MundoKey = "astros" | "hogwarts" | "meio";

export interface Mundo {
  key: MundoKey;
  href: string;
  nome: string;
  /** Linha pequena acima do título. */
  eyebrow: string;
  titulo: string;
  descricao: string;
  accent: string;
  /** Classe da fonte do título. */
  fonte: string;
  bg: { desktop: string; mobile: string; desktopPosition?: string };
  /** O que tem dentro (cartões da apresentação). */
  destaques: { icone: LucideIcon; titulo: string; texto: string }[];
}

export const MUNDOS: Mundo[] = [
  {
    key: "astros",
    href: "/astros",
    nome: "Astros",
    eyebrow: "Mapa astral",
    titulo: "O céu de cada um",
    descricao: "O seu mapa astral e o dos seus amigos, com a roda do mapa, o Big Three, o equilíbrio dos elementos e, em breve, perguntas à Lunar sobre os mapas.",
    accent: "#a68cff",
    fonte: "font-serif",
    bg: { desktop: "/images/astros-bg.webp", mobile: "/images/astros-bg-mobile.webp" },
    destaques: [
      { icone: Moon, titulo: "Big Three", texto: "Sol, Lua e Ascendente de cada pessoa, lado a lado." },
      { icone: Flame, titulo: "Elementos", texto: "Quanto de fogo, terra, ar e água tem em cada mapa." },
      { icone: Sparkles, titulo: "Pergunte à Lunar", texto: "Em breve: \"a gente combina?\" e outras perguntas sobre os mapas." },
    ],
  },
  {
    key: "hogwarts",
    href: "/hogwarts",
    nome: "Hogwarts",
    eyebrow: "Escola de Magia",
    titulo: "Casa, varinha e patrono",
    descricao: "Três cerimônias para cada um: a Seleção da casa, a varinha e o patrono. Ou guarde o resultado que você tirou no site oficial.",
    accent: "#d9b24a",
    fonte: "font-serif",
    bg: { desktop: "/images/hogwarts-bg.webp", mobile: "/images/hogwarts-bg-mobile.webp", desktopPosition: "object-[58%_center]" },
    destaques: [
      { icone: Castle, titulo: "Seleção", texto: "Perguntas sorteadas de um banco grande, diferentes a cada vez." },
      { icone: WandSparkles, titulo: "Varinha", texto: "Madeira, núcleo, tamanho e flexibilidade feitos para você." },
      { icone: Sparkles, titulo: "Patrono", texto: "Escolha palavras contra o relógio e descubra seu patrono." },
    ],
  },
  {
    key: "meio",
    href: "/meio-sangue",
    nome: "Meio-Sangue",
    eyebrow: "Acampamento Meio-Sangue",
    titulo: "Quem é seu parente divino?",
    descricao: "Um teste de personalidade com 516 frases em primeira pessoa para descobrir qual deus grego reconheceria você.",
    accent: "#e0ab4a",
    fonte: "font-greek",
    bg: { desktop: "/images/meio-sangue-bg.webp", mobile: "/images/meio-sangue-bg-mobile.webp" },
    destaques: [
      { icone: Zap, titulo: "26 deuses", texto: "Dos Olimpianos aos deuses menores, cada um com suas características." },
      { icone: Target, titulo: "Dois modos", texto: "Rápido (sim, não, mais ou menos) ou o método dos três pontos." },
      { icone: Landmark, titulo: "Os chalés", texto: "Você e seus amigos divididos nos chalés do acampamento." },
    ],
  },
];

export const MUNDO_BY_KEY = Object.fromEntries(MUNDOS.map((m) => [m.key, m])) as Record<MundoKey, Mundo>;
