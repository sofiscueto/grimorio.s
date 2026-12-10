/**
 * Todos os testes da aba "Testes", na ordem do catálogo.
 * Para criar um teste: um arquivo novo nesta pasta exportando um TesteDef, o id em TESTE_IDS (comum.ts)
 * e em TESTES no backend (src/schemas/quiz.schema.ts).
 */

import type { TesteDef, TesteId } from "./comum";
import { NARNIA } from "./narnia";
import { AVATAR } from "./avatar";
import { FADAS } from "./fadas";
import { VORAZES } from "./vorazes";
import { DIVERGENTE } from "./divergente";
import { AMOR } from "./amor";
import { MBTI } from "./mbti";
import { TERRA_MEDIA } from "./terra-media";
import { WINX } from "./winx";
import { CACADORES } from "./cacadores";
import { DERE } from "./dere";
import { PONEIS } from "./poneis";
import { POKEMON } from "./pokemon";
import { ENEAGRAMA } from "./eneagrama";
import { DESCENDENTES } from "./descendentes";
import { CREPUSCULO } from "./crepusculo";
import { MONSTER } from "./monster";
import { TEMPERAMENTOS } from "./temperamentos";
import { EMOCOES } from "./emocoes";
import { VINGADORES } from "./vingadores";
import { XMEN } from "./xmen";
import { LIGA } from "./liga";
import { GOTHAM } from "./gotham";
import { STRANGER } from "./stranger";
import { TVD } from "./tvd";
import { ORIGINALS } from "./originals";
import { BRIDGERTON } from "./bridgerton";
import { DISNEY } from "./disney";
import { SANRIO } from "./sanrio";
import { FNAF } from "./fnaf";
import { ALINHAMENTO } from "./alinhamento";
import { ESTETICA } from "./estetica";
import { TAROT } from "./tarot";
import { SCREAM } from "./scream";
import { BARBIE } from "./barbie";
import { MITOLOGIA } from "./mitologia";
import { NORDICA } from "./nordica";
import { BIGFIVE } from "./bigfive";
import { DISC } from "./disc";
import { ARQUETIPOS } from "./arquetipos";
import { INTELIGENCIAS } from "./inteligencias";
import { VIRTUDES } from "./virtudes";
import { PECADOS } from "./pecados";
import { FUTEBOL } from "./futebol";
import { BASQUETE } from "./basquete";

export * from "./comum";
export { OUTRO, nomeDaEscolha } from "./escolha";

export const TESTES: Record<TesteId, TesteDef> = {
  narnia: NARNIA,
  avatar: AVATAR,
  fadas: FADAS,
  vorazes: VORAZES,
  divergente: DIVERGENTE,
  "terra-media": TERRA_MEDIA,
  winx: WINX,
  cacadores: CACADORES,
  poneis: PONEIS,
  pokemon: POKEMON,
  descendentes: DESCENDENTES,
  crepusculo: CREPUSCULO,
  monster: MONSTER,
  vingadores: VINGADORES,
  xmen: XMEN,
  liga: LIGA,
  gotham: GOTHAM,
  stranger: STRANGER,
  tvd: TVD,
  originals: ORIGINALS,
  bridgerton: BRIDGERTON,
  disney: DISNEY,
  sanrio: SANRIO,
  fnaf: FNAF,
  mbti: MBTI,
  amor: AMOR,
  dere: DERE,
  eneagrama: ENEAGRAMA,
  temperamentos: TEMPERAMENTOS,
  emocoes: EMOCOES,
  alinhamento: ALINHAMENTO,
  estetica: ESTETICA,
  tarot: TAROT,
  scream: SCREAM,
  barbie: BARBIE,
  mitologia: MITOLOGIA,
  nordica: NORDICA,
  bigfive: BIGFIVE,
  disc: DISC,
  arquetipos: ARQUETIPOS,
  inteligencias: INTELIGENCIAS,
  virtudes: VIRTUDES,
  pecados: PECADOS,
  futebol: FUTEBOL,
  basquete: BASQUETE,
};

export const TESTES_LISTA: TesteDef[] = Object.values(TESTES);

/**
 * Capa de cada teste (public/images/testes): aparece no cartão do catálogo e no topo da página do teste.
 * Teste sem capa usa a cor dele. Faltando uma das versões, a outra é recortada no lugar (pelo meio).
 */
export type Capa = { desktop: string; mobile?: string } | { desktop?: string; mobile: string };

export const CAPAS: Partial<Record<TesteId, Capa>> = {
  narnia: { desktop: "/images/testes/narnia-bg.webp", mobile: "/images/testes/narnia-bg-mobile.webp" },
  avatar: { desktop: "/images/testes/avatar-bg.webp", mobile: "/images/testes/avatar-bg-mobile.webp" },
  fadas: { desktop: "/images/testes/fadas-bg.webp", mobile: "/images/testes/fadas-bg-mobile.webp" },
  vorazes: { desktop: "/images/testes/vorazes-bg.webp", mobile: "/images/testes/vorazes-bg-mobile.webp" },
  divergente: { desktop: "/images/testes/divergente-bg.webp", mobile: "/images/testes/divergente-bg-mobile.webp" },
  mbti: { desktop: "/images/testes/mbti-bg.webp", mobile: "/images/testes/mbti-bg-mobile.webp" },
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
};

/** Primeira parte do aviso de fã, igual ao README. */
export const AVISO_FA = "Projeto de fã, feito por diversão e sem fins comerciais.";
