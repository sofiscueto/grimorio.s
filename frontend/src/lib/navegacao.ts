/**
 * O que aparece no menu de cima: todos os mundos (os três principais e cada teste) e as seções do guia.
 * Arquivo leve de propósito (o cabeçalho roda no navegador): não importa os testes inteiros.
 * Ao criar um teste novo, acrescente-o em MUNDOS_NAV e, se tiver página de resultados, em GUIA_NAV.
 * A capa dos testes vem de CAPAS (lib/testes/capas.ts); aqui só vai imagem do que não é teste.
 */

import { CAPAS, hrefIndisponivel } from "./testes/capas";
import type { TesteId } from "./testes/comum";

export interface ItemMundo {
  titulo: string;
  href: string;
  /** Linha curta abaixo do título. */
  sub: string;
  cor: string;
  /** Capa; nos testes vem de CAPAS. Sem ela o menu mostra a cor do mundo. */
  imagem?: string;
  /** Teste ainda não pronto: aparece apagado, com "Em breve", sem link. */
  indisponivel?: boolean;
}

const GRUPOS: { titulo: string; itens: ItemMundo[] }[] = [
  {
    titulo: "Universos",
    itens: [
      { titulo: "Hogwarts", href: "/hogwarts", sub: "Casa, varinha e patrono", cor: "#d9b24a", imagem: "/images/hogwarts-bg.webp" },
      { titulo: "Meio-Sangue", href: "/meio-sangue", sub: "Quem é seu parente divino?", cor: "#e0ab4a", imagem: "/images/meio-sangue-bg.webp" },
      { titulo: "Nárnia", href: "/testes/narnia", sub: "Qual irmão Pevensie você seria?", cor: "#e0a526" },
      { titulo: "Avatar", href: "/testes/avatar", sub: "Qual elemento você dobraria?", cor: "#7a5cf0" },
      { titulo: "Tinker Bell", href: "/testes/fadas", sub: "Qual seria o seu talento de fada?", cor: "#3f9d4a" },
      { titulo: "Jogos Vorazes", href: "/testes/vorazes", sub: "De qual distrito você seria?", cor: "#c0392b" },
      { titulo: "Divergente", href: "/testes/divergente", sub: "Qual seria a sua facção?", cor: "#e0482d" },
      { titulo: "Senhor dos Anéis", href: "/testes/terra-media", sub: "Qual povo da Terra-média seria o seu?", cor: "#c9a227" },
      { titulo: "Winx", href: "/testes/winx", sub: "Qual fada Winx você seria?", cor: "#e85aa8" },
      { titulo: "Caçadores de Sombras", href: "/testes/cacadores", sub: "Qual seria o seu lugar no Mundo das Sombras?", cor: "#5b6fd6" },
      { titulo: "My Little Pony", href: "/testes/poneis", sub: "Qual pônei você seria?", cor: "#c26fe0" },
      { titulo: "Pokémon", href: "/testes/pokemon", sub: "Qual seria o seu tipo de Pokémon?", cor: "#e3350d" },
      { titulo: "Descendentes", href: "/testes/descendentes", sub: "Qual descendente você seria?", cor: "#8e3fbf" },
      { titulo: "Crepúsculo", href: "/testes/crepusculo", sub: "Quem você seria em Crepúsculo?", cor: "#8b1a2b" },
      { titulo: "Monster High", href: "/testes/monster", sub: "Qual monstro de Monster High você seria?", cor: "#d6297a" },
      { titulo: "Marvel: Vingadores", href: "/testes/vingadores", sub: "Qual Vingador você seria?", cor: "#e23636" },
      { titulo: "Marvel: X-Men", href: "/testes/xmen", sub: "Qual X-Men você seria?", cor: "#e0b020" },
      { titulo: "DC: Liga da Justiça", href: "/testes/liga", sub: "Qual herói da Liga da Justiça você seria?", cor: "#0476f2" },
      { titulo: "DC: Vilões de Gotham", href: "/testes/gotham", sub: "Qual vilão de Gotham você seria?", cor: "#6a3fa0" },
      { titulo: "Stranger Things", href: "/testes/stranger", sub: "Quem você seria em Stranger Things?", cor: "#d62f2f" },
      { titulo: "The Vampire Diaries", href: "/testes/tvd", sub: "Quem você seria em Mystic Falls?", cor: "#8b1a2b" },
      { titulo: "The Originals", href: "/testes/originals", sub: "Quem você seria em Nova Orleans?", cor: "#7a1c2e" },
      { titulo: "Bridgerton", href: "/testes/bridgerton", sub: "Quem você seria em Bridgerton?", cor: "#5b7fc7" },
      { titulo: "Princesas Disney", href: "/testes/disney", sub: "Qual princesa Disney você seria?", cor: "#d65fa0" },
      { titulo: "Sanrio", href: "/testes/sanrio", sub: "Qual personagem da Sanrio você seria?", cor: "#f06292" },
      { titulo: "FNAF", href: "/testes/fnaf", sub: "Qual animatrônico você seria?", cor: "#8b5a2b" },
      { titulo: "Pânico", href: "/testes/scream", sub: "Quem você seria em Pânico?", cor: "#b3121b" },
      { titulo: "Barbie", href: "/testes/barbie", sub: "Quem você seria no mundo da Barbie?", cor: "#e0218a" },
      { titulo: "Criatura mitológica", href: "/testes/mitologia", sub: "Qual criatura mitológica você seria?", cor: "#c9702b" },
      { titulo: "Mitologia nórdica", href: "/testes/nordica", sub: "Qual deus nórdico seria o seu patrono?", cor: "#4a6a9a" },
    ],
  },
  {
    titulo: "Personalidade",
    itens: [
      { titulo: "Astros", href: "/astros", sub: "O mapa astral de cada um", cor: "#a68cff", imagem: "/images/astros-bg.webp" },
      { titulo: "MBTI", href: "/testes/mbti", sub: "Qual é o seu tipo de personalidade?", cor: "#8e6cf0" },
      { titulo: "Linguagem do amor", href: "/testes/amor", sub: "Qual é a sua linguagem do amor?", cor: "#e8608a" },
      { titulo: "Dere", href: "/testes/dere", sub: "Qual é o seu tipo de dere?", cor: "#ff7eb6" },
      { titulo: "Eneagrama", href: "/testes/eneagrama", sub: "Qual é o seu tipo no Eneagrama?", cor: "#3aa89a" },
      { titulo: "Temperamentos", href: "/testes/temperamentos", sub: "Qual é o seu temperamento?", cor: "#c98a3b" },
      { titulo: "Emoções", href: "/testes/emocoes", sub: "Qual emoção comanda a sua cabeça?", cor: "#f5c518" },
      { titulo: "Alinhamento moral", href: "/testes/alinhamento", sub: "Leal, Neutro ou Caótico? Bom ou Mau?", cor: "#5a7fb0" },
      { titulo: "Big Five", href: "/testes/bigfive", sub: "Os cinco grandes traços, em %", cor: "#5a7fd0" },
      { titulo: "DISC", href: "/testes/disc", sub: "Dominância, Influência, Estabilidade ou Conformidade?", cor: "#c0562b" },
      { titulo: "Arquétipos de Jung", href: "/testes/arquetipos", sub: "Qual é o seu arquétipo?", cor: "#8a6cb0" },
      { titulo: "Inteligências múltiplas", href: "/testes/inteligencias", sub: "Quais são as suas inteligências mais fortes?", cor: "#3a8fb0" },
      { titulo: "Sua maior virtude", href: "/testes/virtudes", sub: "Qual é a sua maior virtude?", cor: "#c9a227" },
      { titulo: "Sete pecados capitais", href: "/testes/pecados", sub: "Qual pecado capital é o seu?", cor: "#8a1f2a" },
    ],
  },
  {
    titulo: "Místico",
    itens: [
      { titulo: "Carta do Tarot", href: "/testes/tarot", sub: "Qual carta combina com você?", cor: "#7a5cc8" },
      { titulo: "Arcano de nascimento", href: "/mistico/arcano", sub: "A carta da sua data de nascimento", cor: "#9a6cf0" },
      { titulo: "Numerologia", href: "/mistico/numerologia", sub: "Caminho de vida e os números do nome", cor: "#c9a227" },
      { titulo: "Astrologia chinesa", href: "/mistico/chines", sub: "Seu animal e elemento", cor: "#d9482b" },
      { titulo: "Horas iguais", href: "/mistico/horas", sub: "O que quer dizer 11:11?", cor: "#5a9ae0" },
    ],
  },
  {
    titulo: "Esportes",
    itens: [
      { titulo: "Time de futebol", href: "/testes/futebol", sub: "Qual é o seu time do coração?", cor: "#2f8a3a" },
      { titulo: "Time da NBA", href: "/testes/basquete", sub: "Qual é o seu time da NBA?", cor: "#d9581f" },
    ],
  },
  {
    titulo: "Estética",
    itens: [{ titulo: "Qual sua estética", href: "/testes/estetica", sub: "30 estéticas: Dark Academia, Coquette, Y2K…", cor: "#c98aa8" }],
  },
];

/** Todos os grupos, com a capa de cada teste tirada de CAPAS (inclui os "Em breve"). */
const COMPLETO = GRUPOS.map((g) => ({
  ...g,
  itens: g.itens.map((m) => {
    const capa = m.href.startsWith("/testes/") ? CAPAS[m.href.slice("/testes/".length) as TesteId] : undefined;
    return { ...m, imagem: m.imagem ?? capa?.desktop ?? capa?.mobile, indisponivel: hrefIndisponivel(m.href) };
  }),
}));

/**
 * O que o menu mostra: só o que já está pronto, em ordem alfabética (nenhum universo vem na frente dos outros).
 * Os "Em breve" continuam no catálogo da página inicial; grupos sem nada pronto somem.
 */
export const MUNDOS_NAV = COMPLETO.map((g) => ({
  ...g,
  itens: g.itens.filter((m) => !m.indisponivel).sort((a, b) => a.titulo.localeCompare(b.titulo, "pt-BR")),
})).filter((g) => g.itens.length > 0);

export const TODOS_MUNDOS: ItemMundo[] = COMPLETO.flatMap((g) => g.itens);

export interface SecaoGuia {
  titulo: string;
  cor: string;
  links: { texto: string; href: string }[];
}

/** Guia no menu: o que cada resultado quer dizer, em seções por tipo (nenhum universo tem seção própria). */
export const GUIA_NAV: SecaoGuia[] = [
  {
    titulo: "Universos",
    cor: "#b79bff",
    links: [
      { texto: "Casas de Hogwarts", href: "/hogwarts/casas" },
      { texto: "Deuses do Olimpo", href: "/meio-sangue/deuses" },
      { texto: "Distritos de Panem", href: "/guia#vorazes" },
      { texto: "Facções de Divergente", href: "/guia#divergente" },
      { texto: "Patronos", href: "/hogwarts/patronos" },
      { texto: "Varinhas", href: "/hogwarts/varinhas" },
    ],
  },
  {
    titulo: "Personalidade",
    cor: "#b79bff",
    links: [
      { texto: "Os 12 signos", href: "/astros/signos" },
      { texto: "Posições do mapa", href: "/astros/posicoes" },
      { texto: "Os 16 tipos do MBTI", href: "/guia#mbti" },
    ],
  },
  {
    titulo: "Místico",
    cor: "#b79bff",
    links: [{ texto: "Os 22 Arcanos do Tarot", href: "/guia#tarot" }],
  },
];

/** O mundo da página atual (o de caminho mais longo que combina), para a cor do cabeçalho. */
export function mundoAtual(pathname: string): ItemMundo | undefined {
  return TODOS_MUNDOS.filter((m) => pathname === m.href || pathname.startsWith(`${m.href}/`)).sort((a, b) => b.href.length - a.href.length)[0];
}
