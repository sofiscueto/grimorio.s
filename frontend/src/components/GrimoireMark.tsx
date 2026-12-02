import { useId } from "react";

/** Traços do símbolo (24×24): livro aberto em linha contínua com um ramo em espiral brotando da lombada. */
export const MARK_BOOK = [
  "M2.2 20.6h8.4c.5.6.9.8 1.4.8s.9-.2 1.4-.8h8.4",
  "M5.3 13.6h-.5L3 19.4h1.4",
  "M18.7 13.6h.5l1.8 5.8h-1.4",
  "M11 13.4c-1.2-.8-2.9-.8-4.8-.4L4.6 18.5c2.6-.9 5.3-.9 7.4.9",
  "M13 13.4c1.2-.8 2.9-.8 4.8-.4l1.6 5.5c-2.6-.9-5.3-.9-7.4.9",
];
export const MARK_VINE =
  "M12 19.4c-.8-1.9 1-3.6.5-5.8-.2-1-.7-1.8-1.4-2.4-.9-.7-2.4-.6-2.4.6 0 1.2 1.6 1.3 2.4.5.7-.7 1.1-1.4 2-1.6 1.1-.2 1.9.6 1.5 1.4-.4.8-1.6.7-1.7-.2-.1-.6.1-1.2.1-1.9 0-.5-.2-1-.5-1.4-.6-.8-.7-2 .1-2.3.9-.3 1.4.8.9 1.6-.3.5-.6.8-.6 1.4";

/**
 * Ícone do Grimório: o livro com o ramo, num degradê do roxo para o lilás
 * (da esquerda para a direita). Com `animated`, o ramo balança devagar (respeita "reduzir movimento").
 */
export default function GrimoireMark({ className = "h-7 w-7", animated = false }: { className?: string; animated?: boolean }) {
  const id = useId().replace(/:/g, "");
  return (
    <svg viewBox="0 0 24 24" fill="none" strokeLinecap="round" strokeLinejoin="round" aria-hidden className={className}>
      <defs>
        <linearGradient id={`${id}-g`} x1="2" y1="10" x2="22" y2="18" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#8b5cf6" />
          <stop offset="0.55" stopColor="#a979f0" />
          <stop offset="1" stopColor="#e2cbff" />
        </linearGradient>
      </defs>
      <g transform="translate(0 -1)" stroke={`url(#${id}-g)`} strokeWidth={1.2}>
        {MARK_BOOK.map((d) => (
          <path key={d} d={d} />
        ))}
        <path className={animated ? "grimoire-vine" : ""} d={MARK_VINE} />
      </g>
    </svg>
  );
}
