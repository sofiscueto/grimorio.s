import { useId } from "react";
import Image from "next/image";
import { HOUSES, type House } from "@/lib/hogwarts";

/** Brasões ilustrados em public/images. Casa que ainda não tem imagem usa o escudo desenhado abaixo. */
const CREST_IMAGES: Partial<Record<House, string>> = {
  grifinoria: "/images/brasao-grifinoria.webp",
  sonserina: "/images/brasao-sonserina.webp",
  corvinal: "/images/brasao-corvinal.webp",
  lufalufa: "/images/brasao-lufalufa.webp",
};

/** Brasão da casa: a ilustração, se existir, ou o escudo desenhado nas cores da casa com a inicial. */
export default function HouseCrest({ house, className = "h-24 w-20" }: { house: House; className?: string }) {
  const id = useId().replace(/:/g, "");
  const h = HOUSES[house];
  const shield = "M10 8 H90 V58 C90 88 72 104 50 114 C28 104 10 88 10 58 Z";
  const src = CREST_IMAGES[house];

  if (src) {
    return (
      <span className={`relative inline-block ${className}`}>
        <Image src={src} alt={`Brasão da ${h.name}`} fill sizes="200px" className="object-contain" />
      </span>
    );
  }

  return (
    <svg viewBox="0 0 100 122" className={className} role="img" aria-label={`Brasão da ${h.name}`}>
      <defs>
        <linearGradient id={`g${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={h.color} stopOpacity="1" />
          <stop offset="1" stopColor={h.color} stopOpacity="0.78" />
        </linearGradient>
        <clipPath id={`c${id}`}>
          <path d={shield} />
        </clipPath>
      </defs>
      <path d={shield} fill={`url(#g${id})`} />
      <g clipPath={`url(#c${id})`}>
        <path d="M-10 92 L110 12 L110 34 L-10 114 Z" fill={h.accent} opacity="0.9" />
        <path d="M-10 100 L110 20" stroke={h.color} strokeWidth="1.5" opacity="0.6" />
      </g>
      <path d={shield} fill="none" stroke={h.accent} strokeWidth="3" />
      <path d="M17 14 H83 V58 C83 83 68 97 50 106 C32 97 17 83 17 58 Z" fill="none" stroke={h.accent} strokeOpacity="0.55" strokeWidth="1" />
      <circle cx="50" cy="52" r="20" fill={h.color} stroke={h.accent} strokeWidth="2" />
      <text x="50" y="53" textAnchor="middle" dominantBaseline="central" fontSize="26" fill={h.accent} style={{ fontFamily: "var(--font-hogwarts)" }}>
        {h.name.charAt(0)}
      </text>
      <path d="M50 116 l2.4 4.8 h-4.8 z" fill={h.accent} />
    </svg>
  );
}

/** Emblema da escola (ilustração em public/images/emblema-escola.webp, proporção 2:3). */
export function SchoolEmblem({ className = "h-40 w-28" }: { className?: string }) {
  return (
    <span className={`relative inline-block ${className}`}>
      <Image src="/images/emblema-escola.webp" alt="Emblema da escola" fill sizes="220px" className="object-contain" />
    </span>
  );
}
