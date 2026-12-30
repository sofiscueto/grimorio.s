import { useId } from "react";

/** Estrela de quatro pontas centrada em (x, y), com `a` de largura e `b` de altura. */
export const estrela = (x: number, y: number, a: number, b = a, k = 0.12) =>
  `M${x} ${y - b}Q${x + a * k} ${y - b * k} ${x + a} ${y}Q${x + a * k} ${y + b * k} ${x} ${y + b}Q${x - a * k} ${y + b * k} ${x - a} ${y}Q${x - a * k} ${y - b * k} ${x} ${y - b}Z`;

/**
 * Logo do Grimório: um G feito do anel de luz do eclipse, com uma estrela no lugar da barra.
 * Mesmo desenho de public/logo.svg e app/icon.svg (viewBox 512). As cores vêm das variáveis --mark-* (globals.css), com versão clara e escura.
 *
 * `glow`: intensidade do brilho (desvio do desfoque, em unidades do viewBox; 0 desliga).
 * `animated`: a estrela cintila devagar. `girar`: uma estrelinha dá voltas em torno do anel. As duas respeitam "reduzir movimento".
 */
export default function GrimoireMark({
  className = "h-7 w-7",
  animated = false,
  girar = false,
  glow = 14,
}: {
  className?: string;
  animated?: boolean;
  girar?: boolean;
  glow?: number;
}) {
  const id = useId().replace(/:/g, "");
  return (
    <svg viewBox="0 0 512 512" fill="none" aria-hidden className={`overflow-visible ${className}`}>
      <defs>
        <linearGradient id={`${id}-anel`} x1="80" y1="80" x2="430" y2="430" gradientUnits="userSpaceOnUse">
          <stop offset="0" style={{ stopColor: "var(--mark-c)" }} />
          <stop offset="0.5" style={{ stopColor: "var(--mark-b)" }} />
          <stop offset="1" style={{ stopColor: "var(--mark-a)" }} />
        </linearGradient>
        {glow > 0 && (
          <filter id={`${id}-brilho`} x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur in="SourceGraphic" stdDeviation={glow} result="borrado" />
            <feMerge>
              <feMergeNode in="borrado" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        )}
      </defs>
      <g filter={glow > 0 ? `url(#${id}-brilho)` : undefined}>
        <path d="M388 136A178 178 0 1 0 434 256H330" stroke={`url(#${id}-anel)`} strokeWidth={30} strokeLinecap="round" strokeLinejoin="round" />
        <g className={animated ? "grimoire-star" : ""}>
          <path d={estrela(272, 256, 84, 100)} style={{ fill: "var(--mark-luz)" }} />
        </g>
        {girar && (
          <g className="grimoire-spin">
            <path d={estrela(256, 30, 20, 26)} style={{ fill: "var(--mark-luz)" }} />
          </g>
        )}
      </g>
    </svg>
  );
}
