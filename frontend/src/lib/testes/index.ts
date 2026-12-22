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
import { MBTI_COGNITIVO } from "./mbti-cognitivo";
import { URSINHOS } from "./ursinhos";
import { WANDINHA } from "./wandinha";
import { CYBERPUNK } from "./cyberpunk";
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
import { APEGO } from "./apego";
import { DEFESA } from "./defesa";
import { SOMBRA } from "./sombra";
import { COMUNICACAO } from "./comunicacao";
import { CONFLITO } from "./conflito";
import { NECESSIDADES } from "./necessidades";
import { PAPEL } from "./papel";
import { FLAGS } from "./flags";
import { TROPE } from "./trope";
import { ROMANCE } from "./romance";
import { ESTACAO } from "./estacao";
import { FLOR } from "./flor";
import { PEDRA } from "./pedra";
import { COR } from "./cor";
import { PERFUME } from "./perfume";
import { CRIATURA } from "./criatura";
import { PODER } from "./poder";
import { ELEMENTO } from "./elemento";
import { MALDICAO } from "./maldicao";
import { STOPMOTION } from "./stopmotion";
import { STARWARS } from "./starwars";
import { GOT } from "./got";
import { HP_PERSONAGEM } from "./hp-personagem";
import { HP_FAMILIA } from "./hp-familia";
import { TESTES_FILMES } from "./animacoes";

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
  "mbti-cognitivo": MBTI_COGNITIVO,
  ursinhos: URSINHOS,
  wandinha: WANDINHA,
  cyberpunk: CYBERPUNK,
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
  apego: APEGO,
  defesa: DEFESA,
  sombra: SOMBRA,
  comunicacao: COMUNICACAO,
  conflito: CONFLITO,
  necessidades: NECESSIDADES,
  papel: PAPEL,
  flags: FLAGS,
  trope: TROPE,
  romance: ROMANCE,
  estacao: ESTACAO,
  flor: FLOR,
  pedra: PEDRA,
  cor: COR,
  perfume: PERFUME,
  criatura: CRIATURA,
  poder: PODER,
  elemento: ELEMENTO,
  maldicao: MALDICAO,
  stopmotion: STOPMOTION,
  starwars: STARWARS,
  got: GOT,
  "hp-personagem": HP_PERSONAGEM,
  "hp-familia": HP_FAMILIA,
  // filmes da Pixar e da DreamWorks (animacoes/)
  ...TESTES_FILMES,
};

export const TESTES_LISTA: TesteDef[] = Object.values(TESTES);

export { CAPA_ANIMACOES, CAPAS, DENTRO_DE_MUNDO, INDISPONIVEIS, MISTICOS_INDISPONIVEIS, hrefIndisponivel, hrefTeste, voltarDoTeste, type Capa } from "./capas";

/** Primeira parte do aviso de fã, igual ao README. */
export const AVISO_FA = "Projeto de fã, feito por diversão e sem fins comerciais.";
