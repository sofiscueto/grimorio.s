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

export * from "./comum";

export const TESTES: Record<TesteId, TesteDef> = {
  narnia: NARNIA,
  avatar: AVATAR,
  fadas: FADAS,
  vorazes: VORAZES,
  divergente: DIVERGENTE,
  "terra-media": TERRA_MEDIA,
  winx: WINX,
  cacadores: CACADORES,
  mbti: MBTI,
  amor: AMOR,
  dere: DERE,
};

export const TESTES_LISTA: TesteDef[] = Object.values(TESTES);

/**
 * Capa de cada teste (public/images/testes): aparece no cartão do catálogo e no topo da página do teste.
 * Teste sem capa usa a cor dele. Faltando uma das versões, a outra é recortada no lugar (pelo meio).
 */
// Capas já salvas para os testes que ainda vão ser criados (use estes ids): poneis,
// emocoes, pokemon, eneagrama, descendentes, temperamentos, crepusculo e monster, todas com <id>-bg.png e <id>-bg-mobile.png.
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
};

/** Primeira parte do aviso de fã, igual ao README. */
export const AVISO_FA = "Projeto de fã, feito por diversão e sem fins comerciais.";
