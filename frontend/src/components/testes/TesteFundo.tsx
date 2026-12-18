import FundoCapa from "../FundoCapa";
import { CAPAS, type TesteDef } from "@/lib/testes";

/** O topo do teste tem capa? Quem usa o TesteFundo põe `dark` no conteúdo para o texto ficar claro sobre a imagem. */
export const temCapa = (def: TesteDef) => !!CAPAS[def.id];

/** Fundo do topo da página de um teste (apresentação e teste em si): a capa do teste ou, sem capa, um brilho na cor dele. */
export default function TesteFundo({ def }: { def: TesteDef }) {
  const capa = CAPAS[def.id];
  if (capa) return <FundoCapa capa={capa} />;
  return <div aria-hidden className="absolute inset-0" style={{ background: `radial-gradient(ellipse 60% 55% at 50% 30%, ${def.cor}33, transparent 70%)` }} />;
}
