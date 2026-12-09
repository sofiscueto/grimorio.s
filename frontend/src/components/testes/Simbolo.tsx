import Image from "next/image";
import type { Categoria } from "@/lib/testes";

/**
 * O símbolo de um resultado: a ilustração redonda da categoria. O site não usa emoji:
 * sem ilustração, mostra a inicial do nome na cor da categoria (`inicial`) ou nada (`nada`, quando o nome já aparece ao lado).
 */
export default function Simbolo({ c, px, className = "", semImagem = "inicial" }: { c: Categoria; px: number; className?: string; semImagem?: "inicial" | "nada" }) {
  if (c.imagem) {
    return <Image src={c.imagem} alt="" width={px} height={px} className={`rounded-full object-cover ${className}`} style={{ width: px, height: px }} />;
  }
  if (semImagem === "nada") return null;
  return (
    <span aria-hidden className={`font-serif font-semibold leading-none ${className}`} style={{ color: c.color, fontSize: Math.round(px * 0.5) }}>
      {c.name.match(/\d+$/)?.[0] ?? c.name.charAt(0)}
    </span>
  );
}
