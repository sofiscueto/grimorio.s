import { useId } from "react";

/**
 * Logo do Grimório: estrela de quatro pontas dentro de um anel de constelação, em linhas finas com brilho.
 * Mesmo desenho de public/logo.svg (viewBox 512, centro 256); lá estão os comentários de cada camada.
 *
 * As cores vêm de variáveis CSS (--mark-*, em globals.css), com versão para o tema claro e para o escuro.
 * `glow`: intensidade do brilho (desvio do desfoque, em unidades do viewBox; 0 desliga, 6 é o padrão).
 * `animated`: a estrela do meio cintila devagar. `girar`: o anel em volta dela dá voltas inteiras, sem parar.
 * As duas respeitam "reduzir movimento".
 */

const sparkle = (x: number, y: number, s: number) => {
  const k = s * 0.16;
  return `M${x} ${y - s}Q${x + k} ${y - k} ${x + s} ${y}Q${x + k} ${y + k} ${x} ${y + s}Q${x - k} ${y + k} ${x - s} ${y}Q${x - k} ${y - k} ${x} ${y - s}Z`;
};

const ANEL = [
  "M283.3 61.9A196 196 0 0 1 450.1 228.7",
  "M450.1 283.3A196 196 0 0 1 283.3 450.1",
  "M228.7 450.1A196 196 0 0 1 61.9 283.3",
  "M61.9 228.7A196 196 0 0 1 228.7 61.9",
];
const NOS: [number, number][] = [
  [394.6, 117.4],
  [394.6, 394.6],
  [117.4, 394.6],
  [117.4, 117.4],
];
const ESTRELA_FORA = "M256 84Q286 226 428 256Q286 286 256 428Q226 286 84 256Q226 226 256 84Z";
const ESTRELA_MEIO = "M256 118Q296 216 394 256Q296 296 256 394Q216 296 118 256Q216 216 256 118Z";
const ESTRELA_DENTRO = "M256 182Q280 232 330 256Q280 280 256 330Q232 280 182 256Q232 232 256 182Z";
const NERVURAS = "M256 182V128M330 256H384M256 330V384M182 256H128";
const CARDEAIS = [sparkle(256, 60, 15), sparkle(452, 256, 15), sparkle(256, 452, 15), sparkle(60, 256, 15)];
const BRILHOS_OURO = [sparkle(166, 178, 13), sparkle(194, 146, 7), sparkle(346, 334, 13), sparkle(318, 366, 7)];
const BRILHOS_LILAS = [sparkle(348, 170, 8), sparkle(164, 344, 8)];

export default function GrimoireMark({
  className = "h-7 w-7",
  animated = false,
  girar = false,
  glow = 6,
}: {
  className?: string;
  animated?: boolean;
  girar?: boolean;
  glow?: number;
}) {
  const id = useId().replace(/:/g, "");
  const roxo = `url(#${id}-roxo)`;
  const ouro = `url(#${id}-ouro)`;
  return (
    <svg viewBox="0 0 512 512" fill="none" strokeLinecap="round" strokeLinejoin="round" aria-hidden className={className}>
      <defs>
        <linearGradient id={`${id}-roxo`} x1="76" y1="436" x2="436" y2="76" gradientUnits="userSpaceOnUse">
          <stop offset="0" style={{ stopColor: "var(--mark-a)" }} />
          <stop offset="0.55" style={{ stopColor: "var(--mark-b)" }} />
          <stop offset="1" style={{ stopColor: "var(--mark-c)" }} />
        </linearGradient>
        <linearGradient id={`${id}-ouro`} x1="160" y1="160" x2="352" y2="352" gradientUnits="userSpaceOnUse">
          <stop offset="0" style={{ stopColor: "var(--mark-ouro-a)" }} />
          <stop offset="1" style={{ stopColor: "var(--mark-ouro-b)" }} />
        </linearGradient>
        {glow > 0 && (
          <filter id={`${id}-glow`} x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur in="SourceGraphic" stdDeviation={glow} result="borrado" />
            <feMerge>
              <feMergeNode in="borrado" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        )}
      </defs>

      <g filter={glow > 0 ? `url(#${id}-glow)` : undefined}>
        {/* anel de constelação (aberto nos pontos cardeais), os nós das diagonais e as estrelinhas cardeais;
            com `girar`, o anel inteiro dá voltas em torno da estrela parada */}
        <g className={girar ? "grimoire-spin" : ""}>
          <g stroke={roxo} strokeWidth={5} opacity={0.85}>
            {ANEL.map((d) => (
              <path key={d} d={d} />
            ))}
          </g>
          <g style={{ fill: "var(--mark-c)" }}>
            {NOS.map(([cx, cy]) => (
              <circle key={cx + "-" + cy} cx={cx} cy={cy} r={6} />
            ))}
          </g>
          <g style={{ fill: "var(--mark-luz)" }}>
            {CARDEAIS.map((d) => (
              <path key={d} d={d} />
            ))}
          </g>
        </g>

        {/* estrela central: contorno externo, do meio, estrela vazada e as nervuras douradas */}
        <g className={animated ? "grimoire-star" : ""}>
          <path d={ESTRELA_FORA} stroke={roxo} strokeWidth={9} />
          <path d={ESTRELA_MEIO} stroke={roxo} strokeWidth={4} opacity={0.7} />
          <path d={ESTRELA_DENTRO} stroke={ouro} strokeWidth={5} />
          <path d={NERVURAS} stroke={ouro} strokeWidth={3} opacity={0.9} />
        </g>

        {/* pontos de luz: brilhos nos espaços internos */}
        <g fill={ouro}>
          {BRILHOS_OURO.map((d) => (
            <path key={d} d={d} />
          ))}
        </g>
        <g style={{ fill: "var(--mark-b)" }}>
          {BRILHOS_LILAS.map((d) => (
            <path key={d} d={d} />
          ))}
        </g>
      </g>
    </svg>
  );
}
