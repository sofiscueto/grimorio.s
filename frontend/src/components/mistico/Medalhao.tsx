import Image from "next/image";
import type { Animal, Elemento } from "@/lib/mistico/chines";

/** A ilustração redonda de um animal ou elemento chinês; sem ilustração, a inicial do nome num círculo na cor dele. */
export default function Medalhao({ de, px, className = "" }: { de: Animal | Elemento; px: number; className?: string }) {
  // em rem, para crescer junto com o texto em telas grandes
  const lado = { width: `${px / 16}rem`, height: `${px / 16}rem` };
  if (de.imagem) return <Image src={de.imagem} alt="" width={px} height={px} className={`flex-none rounded-full object-cover ${className}`} style={lado} />;
  return (
    <span
      aria-hidden
      className={`inline-flex flex-none items-center justify-center rounded-full font-serif font-semibold leading-none ${className}`}
      style={{ ...lado, fontSize: `${(px * 0.45) / 16}rem`, color: de.color, background: `${de.color}22`, boxShadow: `inset 0 0 0 2px ${de.color}66` }}
    >
      {de.name.charAt(0)}
    </span>
  );
}
