import Image from "next/image";

interface Props {
  /** Imagem horizontal (computador). */
  desktop: string;
  /** Imagem vertical (celular). */
  mobile: string;
  /** Recorte da imagem do computador (classe object-position do Tailwind). */
  desktopPosition?: string;
  mobilePosition?: string;
}

/**
 * Fundo do topo de cada mundo: imagem vertical no celular e horizontal a partir de 768px.
 * O `sizes` faz o navegador baixar só a versão que vai aparecer.
 */
export default function HeroBackground({ desktop, mobile, desktopPosition = "object-center", mobilePosition = "object-bottom" }: Props) {
  return (
    <>
      <Image
        src={mobile}
        alt=""
        fill
        priority
        quality={85}
        sizes="(max-width: 767px) 100vw, 1px"
        className={`object-cover md:hidden ${mobilePosition}`}
      />
      <Image
        src={desktop}
        alt=""
        fill
        priority
        quality={85}
        sizes="(min-width: 768px) 100vw, 1px"
        className={`hidden object-cover md:block ${desktopPosition}`}
      />
    </>
  );
}
