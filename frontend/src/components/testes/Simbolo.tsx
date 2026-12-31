import Image from "next/image";
import type { Categoria } from "@/lib/testes";

/** A partir deste tamanho, o recorte do personagem aparece na frente da ilustração. */
const PX_PERSONAGEM = 64;

/** Quanto o personagem sobe acima do topo do medalhão, em fração do tamanho: quem usa reserva esse espaço em cima. */
export const SOBRA_PERSONAGEM = 0.2;

/**
 * Versão dos recortes, somada ao endereço: ao trocar arquivos de recorte, aumente aqui e em images.localPatterns (next.config.ts),
 * senão o navegador continua mostrando a cópia antiga que guardou.
 */
export const VERSAO_RECORTES = "?v=12";

/** px em rem: em telas grandes a fonte da raiz cresce (globals.css) e os medalhões crescem junto com o resto. */
const rem = (n: number) => `${n / 16}rem`;

/** O personagem aparece neste tamanho? */
export const temPersonagem = (c: Categoria, px: number) => !!(c.imagem && c.personagem && px >= PX_PERSONAGEM);

/**
 * O símbolo de um resultado: a ilustração redonda da categoria. O site não usa emoji:
 * sem ilustração, mostra a sigla (ou a inicial do nome) na cor da categoria (`inicial`) ou nada (`nada`, quando o nome já aparece ao lado).
 * Com recorte do personagem e tamanho grande, o personagem fica à direita, na frente só da borda do medalhão, para não esconder a ilustração.
 */
export default function Simbolo({ c, px, className = "", semImagem = "inicial" }: { c: Categoria; px: number; className?: string; semImagem?: "inicial" | "nada" }) {
  if (c.imagem && c.imagemDepois) {
    // duas fotos (antes → depois): lado a lado em tamanho grande; pequeno, só a de depois
    if (px < PX_PERSONAGEM) return <Simbolo c={{ ...c, imagem: c.imagemDepois, imagemDepois: undefined }} px={px} className={className} />;
    const lado = Math.round(px * 0.86);
    return (
      <span className={`inline-flex flex-none items-center gap-1.5 ${className}`}>
        <Image src={c.imagem} alt="" width={lado} height={lado} className="rounded-full object-cover" style={{ width: rem(lado), height: rem(lado) }} />
        <span aria-hidden className="font-serif text-ink/60" style={{ fontSize: rem(Math.round(px * 0.2)) }}>
          →
        </span>
        <Image src={c.imagemDepois} alt="" width={lado} height={lado} className="rounded-full object-cover" style={{ width: rem(lado), height: rem(lado) }} />
      </span>
    );
  }
  if (c.imagem && temPersonagem(c, px)) {
    // a escala só alarga a caixa (personagem largo ou agachado não fica miúdo); a altura nunca passa do espaço reservado em cima
    const escala = c.personagemEscala ?? 1;
    const alto = Math.round(px * (1 + SOBRA_PERSONAGEM + 0.06));
    const largo = Math.round(px * 0.85 * escala);
    const inicio = Math.round(px * 0.74);
    // o conjunto ocupa a largura do medalhão mais a do personagem: centralizado, nada sai pela borda do cartão
    const sombra = className.split(" ").filter((k) => k.startsWith("shadow-")).join(" ");
    const resto = className.split(" ").filter((k) => !k.startsWith("shadow-")).join(" ");
    return (
      <span className={`relative inline-block flex-none ${resto}`} style={{ width: rem(inicio + largo), height: rem(px) }}>
        <Image src={c.imagem} alt="" width={px} height={px} className={`rounded-full object-cover ${sombra}`} style={{ width: rem(px), height: rem(px) }} />
        <span className="pointer-events-none absolute" style={{ width: rem(largo), height: rem(alto), left: rem(inicio), bottom: rem(-Math.round(px * 0.06)) }}>
          <Image src={c.personagem + VERSAO_RECORTES} alt="" fill sizes={`${largo}px`} className="object-contain object-left-bottom drop-shadow-[0_10px_14px_rgb(0_0_0/0.7)]" />
        </span>
      </span>
    );
  }
  if (c.imagem && c.brasao) {
    // brasão sem fundo: inteiro, sem recorte redondo
    return <Image src={c.imagem} alt="" width={px} height={px} className={`object-contain ${className}`} style={{ width: rem(px), height: rem(px) }} />;
  }
  if (c.imagem) {
    return <Image src={c.imagem} alt="" width={px} height={px} className={`rounded-full object-cover ${className}`} style={{ width: rem(px), height: rem(px) }} />;
  }
  if (semImagem === "nada") return null;
  return (
    <span aria-hidden className={`font-serif font-semibold leading-none ${className}`} style={{ color: c.color, fontSize: rem(Math.round(px * (c.sigla && c.sigla.length > 2 ? 0.34 : 0.5))) }}>
      {c.sigla ?? c.name.match(/\d+$/)?.[0] ?? c.name.charAt(0)}
    </span>
  );
}
