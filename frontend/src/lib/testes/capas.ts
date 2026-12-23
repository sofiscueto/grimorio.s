/** Arquivo leve: o menu do topo (que roda no navegador) usa as capas sem carregar os testes. */

import type { TesteId } from "./comum";
import { ESTUDIOS, FILMES_DREAMWORKS, FILMES_PIXAR } from "./animacoes/lista";

/**
 * Capa de cada teste (public/images/testes): aparece no cartão do catálogo e no topo da página do teste.
 * Teste sem capa usa a cor dele. Faltando uma das versões, a outra é recortada no lugar (pelo meio).
 */
/** Filmes com todos os medalhões e recortes: saem do "Em breve". Ao completar um, acrescente aqui. */
const FILMES_PRONTOS = new Set<TesteId>(["pixar-inseto"]);

/**
 * Testes ainda não prontos (sem imagens nos resultados, sem capa ou com nomes a revisar): aparecem
 * apagados com "Em breve" no catálogo e no menu, e a página deles não abre. Quando um ficar pronto, tire daqui.
 */
export const INDISPONIVEIS = new Set<TesteId>([
  // onda 4: falta a foto da maior parte dos personagens (a capa é o fundo de Hogwarts)
  "hp-personagem",
  // onda 4: os filmes em que ainda falta o medalhão ou o recorte de algum personagem
  ...[...FILMES_PIXAR, ...FILMES_DREAMWORKS].filter((f) => !FILMES_PRONTOS.has(f)),
]);

/** Cálculos do grupo Místico (/mistico/<id>) ainda não prontos, mesma regra dos testes acima. */
export const MISTICOS_INDISPONIVEIS = new Set<string>([]);

/**
 * Testes que moram dentro de um mundo (os de Harry Potter em /hogwarts, os filmes em /animacoes/<estúdio>): não
 * aparecem soltos no catálogo nem no menu, e o "voltar" leva ao mundo. Com `href`, o teste tem endereço próprio e
 * /testes/<id> leva para lá; sem ele, continua em /testes/<id>.
 */
export const DENTRO_DE_MUNDO: Partial<Record<TesteId, { href?: string; mundo: { href: string; texto: string } }>> = {
  "hp-personagem": { href: "/hogwarts/personagem", mundo: { href: "/hogwarts", texto: "Hogwarts" } },
  "hp-familia": { href: "/hogwarts/familia", mundo: { href: "/hogwarts", texto: "Hogwarts" } },
  ...Object.fromEntries(FILMES_PIXAR.map((id) => [id, { mundo: { href: ESTUDIOS.pixar.href, texto: ESTUDIOS.pixar.nome } }])),
  ...Object.fromEntries(FILMES_DREAMWORKS.map((id) => [id, { mundo: { href: ESTUDIOS.dreamworks.href, texto: ESTUDIOS.dreamworks.nome } }])),
};

/** Endereço da página de um teste (e, com `resultado`, da página daquele resultado). */
export function hrefTeste(id: TesteId, resultado?: string): string {
  const base = DENTRO_DE_MUNDO[id]?.href ?? `/testes/${id}`;
  return resultado ? `${base}/${resultado}` : base;
}

/** Para onde o "voltar" do topo de um teste leva: o mundo dele ou a lista de todos os testes. */
export const voltarDoTeste = (id: TesteId) => DENTRO_DE_MUNDO[id]?.mundo ?? { href: "/testes", texto: "Todos os testes" };

/** Endereço de um teste ou cálculo místico indisponível (/testes/<id>, /mistico/<id> ou uma página dentro deles)? */
export function hrefIndisponivel(href: string): boolean {
  for (const [id, d] of Object.entries(DENTRO_DE_MUNDO)) {
    if (d?.href && (href === d.href || href.startsWith(`${d.href}/`))) return INDISPONIVEIS.has(id as TesteId);
  }
  const t = href.match(/^\/testes\/([^/?#]+)/);
  if (t) return INDISPONIVEIS.has(t[1] as TesteId);
  const m = href.match(/^\/mistico\/([^/?#]+)/);
  return !!m && MISTICOS_INDISPONIVEIS.has(m[1]);
}

export type Capa = { desktop: string; mobile?: string } | { desktop?: string; mobile: string };

/** Capa do mundo Animações: cartão do catálogo, menu e topo de /animacoes. */
export const CAPA_ANIMACOES = { desktop: "/images/animacoes-bg.webp", mobile: "/images/animacoes-bg-mobile.webp" };

export const CAPAS: Partial<Record<TesteId, Capa>> = {
  // Testes de Harry Potter (dentro de /hogwarts): sem capa própria, usam o fundo de Hogwarts.
  "hp-personagem": { desktop: "/images/hogwarts-bg.webp", mobile: "/images/hogwarts-bg-mobile.webp" },
  "hp-familia": { desktop: "/images/hogwarts-bg.webp", mobile: "/images/hogwarts-bg-mobile.webp" },
  ...Object.fromEntries([...FILMES_PIXAR, ...FILMES_DREAMWORKS].map((id) => [id, { desktop: `/images/testes/${id}-bg.webp`, mobile: `/images/testes/${id}-bg-mobile.webp` }])),
  narnia: { desktop: "/images/testes/narnia-bg.webp", mobile: "/images/testes/narnia-bg-mobile.webp" },
  avatar: { desktop: "/images/testes/avatar-bg.webp", mobile: "/images/testes/avatar-bg-mobile.webp" },
  fadas: { desktop: "/images/testes/fadas-bg.webp", mobile: "/images/testes/fadas-bg-mobile.webp" },
  vorazes: { desktop: "/images/testes/vorazes-bg.webp", mobile: "/images/testes/vorazes-bg-mobile.webp" },
  divergente: { desktop: "/images/testes/divergente-bg.webp", mobile: "/images/testes/divergente-bg-mobile.webp" },
  mbti: { desktop: "/images/testes/mbti-bg.webp", mobile: "/images/testes/mbti-bg-mobile.webp" },
  wandinha: { desktop: "/images/testes/wandinha-bg.webp", mobile: "/images/testes/wandinha-bg-mobile.webp" },
  cyberpunk: { desktop: "/images/testes/cyberpunk-bg.webp", mobile: "/images/testes/cyberpunk-bg-mobile.webp" },
  ursinhos: { desktop: "/images/testes/ursinhos-bg.webp", mobile: "/images/testes/ursinhos-bg-mobile.webp" },
  "mbti-cognitivo": { desktop: "/images/testes/mbti-cognitivo-bg.webp", mobile: "/images/testes/mbti-cognitivo-bg-mobile.webp" },
  amor: { desktop: "/images/testes/amor-bg.webp", mobile: "/images/testes/amor-bg-mobile.webp" },
  "terra-media": { desktop: "/images/testes/terra-media-bg.webp", mobile: "/images/testes/terra-media-bg-mobile.webp" },
  winx: { desktop: "/images/testes/winx-bg.webp", mobile: "/images/testes/winx-bg-mobile.webp" },
  cacadores: { desktop: "/images/testes/cacadores-bg.webp", mobile: "/images/testes/cacadores-bg-mobile.webp" },
  poneis: { desktop: "/images/testes/poneis-bg.webp", mobile: "/images/testes/poneis-bg-mobile.webp" },
  pokemon: { desktop: "/images/testes/pokemon-bg.webp", mobile: "/images/testes/pokemon-bg-mobile.webp" },
  eneagrama: { desktop: "/images/testes/eneagrama-bg.webp", mobile: "/images/testes/eneagrama-bg-mobile.webp" },
  descendentes: { desktop: "/images/testes/descendentes-bg.webp", mobile: "/images/testes/descendentes-bg-mobile.webp" },
  crepusculo: { desktop: "/images/testes/crepusculo-bg.webp", mobile: "/images/testes/crepusculo-bg-mobile.webp" },
  monster: { desktop: "/images/testes/monster-bg.webp", mobile: "/images/testes/monster-bg-mobile.webp" },
  temperamentos: { desktop: "/images/testes/temperamentos-bg.webp", mobile: "/images/testes/temperamentos-bg-mobile.webp" },
  emocoes: { desktop: "/images/testes/emocoes-bg.webp", mobile: "/images/testes/emocoes-bg-mobile.webp" },
  vingadores: { desktop: "/images/testes/vingadores-bg.webp", mobile: "/images/testes/vingadores-bg-mobile.webp" },
  xmen: { desktop: "/images/testes/xmen-bg.webp", mobile: "/images/testes/xmen-bg-mobile.webp" },
  liga: { desktop: "/images/testes/liga-bg.webp", mobile: "/images/testes/liga-bg-mobile.webp" },
  gotham: { desktop: "/images/testes/gotham-bg.webp", mobile: "/images/testes/gotham-bg-mobile.webp" },
  alinhamento: { desktop: "/images/testes/alinhamento-bg.webp", mobile: "/images/testes/alinhamento-bg-mobile.webp" },
  bridgerton: { desktop: "/images/testes/bridgerton-bg.webp", mobile: "/images/testes/bridgerton-bg-mobile.webp" },
  dere: { desktop: "/images/testes/dere-bg.webp", mobile: "/images/testes/dere-bg-mobile.webp" },
  disney: { desktop: "/images/testes/disney-bg.webp", mobile: "/images/testes/disney-bg-mobile.webp" },
  estetica: { desktop: "/images/testes/estetica-bg.webp", mobile: "/images/testes/estetica-bg-mobile.webp" },
  fnaf: { desktop: "/images/testes/fnaf-bg.webp", mobile: "/images/testes/fnaf-bg-mobile.webp" },
  originals: { desktop: "/images/testes/originals-bg.webp", mobile: "/images/testes/originals-bg-mobile.webp" },
  sanrio: { desktop: "/images/testes/sanrio-bg.webp", mobile: "/images/testes/sanrio-bg-mobile.webp" },
  stranger: { desktop: "/images/testes/stranger-bg.webp", mobile: "/images/testes/stranger-bg-mobile.webp" },
  tarot: { desktop: "/images/testes/tarot-bg.webp", mobile: "/images/testes/tarot-bg-mobile.webp" },
  tvd: { desktop: "/images/testes/tvd-bg.webp", mobile: "/images/testes/tvd-bg-mobile.webp" },
  barbie: { desktop: "/images/testes/barbie-bg.webp", mobile: "/images/testes/barbie-bg-mobile.webp" },
  scream: { desktop: "/images/testes/scream-bg.webp", mobile: "/images/testes/scream-bg-mobile.webp" },
  mitologia: { desktop: "/images/testes/mitologia-bg.webp", mobile: "/images/testes/mitologia-bg-mobile.webp" },
  nordica: { desktop: "/images/testes/nordica-bg.webp", mobile: "/images/testes/nordica-bg-mobile.webp" },
  bigfive: { desktop: "/images/testes/bigfive-bg.webp", mobile: "/images/testes/bigfive-bg-mobile.webp" },
  disc: { desktop: "/images/testes/disc-bg.webp", mobile: "/images/testes/disc-bg-mobile.webp" },
  arquetipos: { desktop: "/images/testes/arquetipos-bg.webp", mobile: "/images/testes/arquetipos-bg-mobile.webp" },
  inteligencias: { desktop: "/images/testes/inteligencias-bg.webp", mobile: "/images/testes/inteligencias-bg-mobile.webp" },
  virtudes: { desktop: "/images/testes/virtudes-bg.webp", mobile: "/images/testes/virtudes-bg-mobile.webp" },
  pecados: { desktop: "/images/testes/pecados-bg.webp", mobile: "/images/testes/pecados-bg-mobile.webp" },
  futebol: { desktop: "/images/testes/futebol-bg.webp", mobile: "/images/testes/futebol-bg-mobile.webp" },
  basquete: { desktop: "/images/testes/basquete-bg.webp", mobile: "/images/testes/basquete-bg-mobile.webp" },
  apego: { desktop: "/images/testes/apego-bg.webp", mobile: "/images/testes/apego-bg-mobile.webp" },
  defesa: { desktop: "/images/testes/defesa-bg.webp", mobile: "/images/testes/defesa-bg-mobile.webp" },
  sombra: { desktop: "/images/testes/sombra-bg.webp", mobile: "/images/testes/sombra-bg-mobile.webp" },
  comunicacao: { desktop: "/images/testes/comunicacao-bg.webp", mobile: "/images/testes/comunicacao-bg-mobile.webp" },
  conflito: { desktop: "/images/testes/conflito-bg.webp", mobile: "/images/testes/conflito-bg-mobile.webp" },
  necessidades: { desktop: "/images/testes/necessidades-bg.webp", mobile: "/images/testes/necessidades-bg-mobile.webp" },
  papel: { desktop: "/images/testes/papel-bg.webp", mobile: "/images/testes/papel-bg-mobile.webp" },
  flags: { desktop: "/images/testes/flags-bg.webp", mobile: "/images/testes/flags-bg-mobile.webp" },
  trope: { desktop: "/images/testes/trope-bg.webp", mobile: "/images/testes/trope-bg-mobile.webp" },
  romance: { desktop: "/images/testes/romance-bg.webp", mobile: "/images/testes/romance-bg-mobile.webp" },
  estacao: { desktop: "/images/testes/estacao-bg.webp", mobile: "/images/testes/estacao-bg-mobile.webp" },
  flor: { desktop: "/images/testes/flor-bg.webp", mobile: "/images/testes/flor-bg-mobile.webp" },
  pedra: { desktop: "/images/testes/pedra-bg.webp", mobile: "/images/testes/pedra-bg-mobile.webp" },
  cor: { desktop: "/images/testes/cor-bg.webp", mobile: "/images/testes/cor-bg-mobile.webp" },
  perfume: { desktop: "/images/testes/perfume-bg.webp", mobile: "/images/testes/perfume-bg-mobile.webp" },
  criatura: { desktop: "/images/testes/criatura-bg.webp", mobile: "/images/testes/criatura-bg-mobile.webp" },
  poder: { desktop: "/images/testes/poder-bg.webp", mobile: "/images/testes/poder-bg-mobile.webp" },
  elemento: { desktop: "/images/testes/elemento-bg.webp", mobile: "/images/testes/elemento-bg-mobile.webp" },
  maldicao: { desktop: "/images/testes/maldicao-bg.webp", mobile: "/images/testes/maldicao-bg-mobile.webp" },
  stopmotion: { desktop: "/images/testes/stopmotion-bg.webp", mobile: "/images/testes/stopmotion-bg-mobile.webp" },
  starwars: { desktop: "/images/testes/starwars-bg.webp", mobile: "/images/testes/starwars-bg-mobile.webp" },
  got: { desktop: "/images/testes/got-bg.webp", mobile: "/images/testes/got-bg-mobile.webp" },
};
