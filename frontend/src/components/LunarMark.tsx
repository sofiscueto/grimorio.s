import { useId } from "react";
import { estrela } from "./GrimoireMark";

/**
 * A Lunar: um eclipse dormindo, com o mesmo anel de luz e a mesma estrela do logo. Dorme enquanto não está pronta (lib/luna.ts).
 * As cores vêm das variáveis --lunar-* (globals.css): no tema claro ela é uma lua lilás clara; no escuro, a lua escura com o anel aceso.
 */
export default function LunarMark({ className = "h-16 w-16" }: { className?: string }) {
  const id = useId().replace(/:/g, "");
  const anel = "M256 70a186 186 0 1 0 .01 0ZM272 102a164 164 0 1 1-.01 0Z";
  return (
    <svg viewBox="0 0 512 512" fill="none" aria-hidden className={`overflow-visible ${className}`}>
      <defs>
        <linearGradient id={`${id}-anel`} x1="70" y1="70" x2="440" y2="450" gradientUnits="userSpaceOnUse">
          <stop offset="0" style={{ stopColor: "var(--lunar-anel-a)" }} />
          <stop offset="0.35" style={{ stopColor: "var(--lunar-anel-b)" }} />
          <stop offset="1" style={{ stopColor: "var(--lunar-anel-c)" }} />
        </linearGradient>
        <radialGradient id={`${id}-disco`} cx="0.62" cy="0.62" r="0.75">
          <stop offset="0.45" style={{ stopColor: "var(--lunar-disco-a)" }} />
          <stop offset="0.8" style={{ stopColor: "var(--lunar-disco-b)" }} />
          <stop offset="1" style={{ stopColor: "var(--lunar-disco-c)" }} />
        </radialGradient>
        <filter id={`${id}-brilho`} x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="16" />
        </filter>
      </defs>
      <circle cx="256" cy="256" r="176" fill={`url(#${id}-disco)`} />
      <path d={anel} fill={`url(#${id}-anel)`} fillRule="evenodd" filter={`url(#${id}-brilho)`} opacity="0.75" />
      <path d={anel} fill={`url(#${id}-anel)`} fillRule="evenodd" />
      <g className="grimoire-star" style={{ transformOrigin: "126px 132px" }}>
        <path d={estrela(126, 132, 60)} style={{ fill: "var(--lunar-estrela)" }} />
      </g>
      <g style={{ stroke: "var(--lunar-rosto)" }} strokeLinecap="round">
        <path d="M188 270q26 26 52 0M304 270q26 26 52 0" strokeWidth="13" />
        <path d="M256 314q16 14 32 0" strokeWidth="10" />
      </g>
    </svg>
  );
}
