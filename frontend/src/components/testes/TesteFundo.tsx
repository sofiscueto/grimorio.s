import HeroBackground from "../HeroBackground";
import { CAPAS, type TesteDef } from "@/lib/testes";

/** O topo do teste tem capa? Quem usa o TesteFundo põe `dark` no conteúdo para o texto ficar claro sobre a imagem. */
export const temCapa = (def: TesteDef) => !!CAPAS[def.id];

/**
 * Fundo do topo da página de um teste (apresentação e teste em si): a capa do teste, escurecida para o texto,
 * que some no fundo da página embaixo. Sem capa, um brilho na cor do teste.
 */
export default function TesteFundo({ def }: { def: TesteDef }) {
  const capa = CAPAS[def.id];
  if (!capa) {
    return <div aria-hidden className="absolute inset-0" style={{ background: `radial-gradient(ellipse 60% 55% at 50% 30%, ${def.cor}33, transparent 70%)` }} />;
  }
  return (
    <div aria-hidden className="absolute inset-0">
      <div className="absolute inset-0 bg-[#060812]">
        <HeroBackground
          desktop={capa.desktop ?? capa.mobile!}
          mobile={capa.mobile ?? capa.desktop!}
          desktopPosition={capa.desktop ? "object-center" : "object-[center_45%]"}
          mobilePosition={capa.mobile ? "object-top" : "object-center"}
        />
        <div className="absolute inset-x-0 top-0 h-40 bg-linear-to-b from-black/70 to-transparent" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_55%_at_50%_40%,rgb(0_0_0/0.6),transparent_75%)]" />
      </div>
      <div className="absolute inset-x-0 bottom-0 h-64 bg-linear-to-b from-transparent via-bg/70 to-bg" />
    </div>
  );
}
