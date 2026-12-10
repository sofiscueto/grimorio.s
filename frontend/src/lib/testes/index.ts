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
  narnia: { desktop: "/images/testes/narnia-bg.png", mobile: "/images/testes/narnia-bg-mobile.png" },
  avatar: { desktop: "/images/testes/avatar-bg.png", mobile: "/images/testes/avatar-bg-mobile.png" },
  fadas: { desktop: "/images/testes/fadas-bg.png", mobile: "/images/testes/fadas-bg-mobile.png" },
  vorazes: { desktop: "/images/testes/vorazes-bg.png", mobile: "/images/testes/vorazes-bg-mobile.png" },
  divergente: { desktop: "/images/testes/divergente-bg.png", mobile: "/images/testes/divergente-bg-mobile.png" },
  mbti: { desktop: "/images/testes/mbti-bg.png", mobile: "/images/testes/mbti-bg-mobile.png" },
  amor: { desktop: "/images/testes/amor-bg.png", mobile: "/images/testes/amor-bg-mobile.png" },
  "terra-media": { desktop: "/images/testes/terra-media-bg.png", mobile: "/images/testes/terra-media-bg-mobile.png" },
  winx: { desktop: "/images/testes/winx-bg.png", mobile: "/images/testes/winx-bg-mobile.png" },
  cacadores: { desktop: "/images/testes/cacadores-bg.png", mobile: "/images/testes/cacadores-bg-mobile.png" },
  poneis: { desktop: "/images/testes/poneis-bg.png", mobile: "/images/testes/poneis-bg-mobile.png" },
  pokemon: { desktop: "/images/testes/pokemon-bg.png", mobile: "/images/testes/pokemon-bg-mobile.png" },
  eneagrama: { desktop: "/images/testes/eneagrama-bg.png", mobile: "/images/testes/eneagrama-bg-mobile.png" },
  descendentes: { desktop: "/images/testes/descendentes-bg.png", mobile: "/images/testes/descendentes-bg-mobile.png" },
  crepusculo: { desktop: "/images/testes/crepusculo-bg.png", mobile: "/images/testes/crepusculo-bg-mobile.png" },
  monster: { desktop: "/images/testes/monster-bg.png", mobile: "/images/testes/monster-bg-mobile.png" },
  temperamentos: { desktop: "/images/testes/temperamentos-bg.png", mobile: "/images/testes/temperamentos-bg-mobile.png" },
  emocoes: { desktop: "/images/testes/emocoes-bg.png", mobile: "/images/testes/emocoes-bg-mobile.png" },
  vingadores: { desktop: "/images/testes/vingadores-bg.png", mobile: "/images/testes/vingadores-bg-mobile.png" },
  xmen: { desktop: "/images/testes/xmen-bg.png", mobile: "/images/testes/xmen-bg-mobile.png" },
  liga: { desktop: "/images/testes/liga-bg.png", mobile: "/images/testes/liga-bg-mobile.png" },
  gotham: { desktop: "/images/testes/gotham-bg.png", mobile: "/images/testes/gotham-bg-mobile.png" },
};

/** Primeira parte do aviso de fã, igual ao README. */
export const AVISO_FA = "Projeto de fã, feito por diversão e sem fins comerciais.";
