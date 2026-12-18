import HeroBackground from "./HeroBackground";
import type { Capa } from "@/lib/testes/capas";

/**
 * Capa no topo de uma página (testes, Místico, Animações), escurecida para o texto e sumindo no fundo da página embaixo.
 * Quem usa põe `dark` no conteúdo, para o texto ficar claro sobre a imagem.
 */
export default function FundoCapa({ capa }: { capa: Capa }) {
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
