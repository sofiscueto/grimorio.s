import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

/**
 * Peças visuais do guia: o cabeçalho centralizado de cada seção e os "ladrilhos" (imagem + nome) que levam a cada página.
 * A grade é um flex centralizado: a última linha incompleta fica no meio, e não encostada à esquerda.
 */

export function CabecalhoSecao({
  eyebrow,
  titulo,
  texto,
  cor,
  fonte = "font-serif",
  tamanho = "grande",
}: {
  eyebrow?: string;
  titulo: string;
  texto?: ReactNode;
  cor?: string;
  fonte?: string;
  tamanho?: "grande" | "pequeno";
}) {
  return (
    <div className="mx-auto mb-6 max-w-2xl text-center">
      {eyebrow && (
        <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.3em]" style={cor ? { color: cor } : undefined}>
          {eyebrow}
        </p>
      )}
      <h2 className={`${fonte} ${tamanho === "grande" ? "mt-2 text-3xl sm:text-4xl" : "mt-1 text-2xl"} font-semibold text-ink`}>{titulo}</h2>
      {texto && <p className="mt-2 text-sm text-mute text-pretty sm:text-[0.9375rem]">{texto}</p>}
    </div>
  );
}

const LARGURAS = {
  // 3 por linha no celular, 4 no tablet, 6 no computador
  normal: "w-[calc((100%-1.5rem)/3)] sm:w-[calc((100%-2.25rem)/4)] lg:w-[calc((100%-3.75rem)/6)]",
  // 2 por linha no celular, 4 no computador (cartões com mais texto)
  largo: "w-[calc((100%-0.75rem)/2)] lg:w-[calc((100%-2.25rem)/4)]",
  // 2 por linha no celular, 4 do tablet em diante (8 ou 16 itens fecham as linhas certinho)
  quatro: "w-[calc((100%-0.75rem)/2)] sm:w-[calc((100%-2.25rem)/4)]",
};

export function GradeLadrilhos({ children }: { children: ReactNode }) {
  return (
    <ul className="flex flex-wrap justify-center gap-3">
      {children}
    </ul>
  );
}

/** Um item do guia: imagem em cima, nome embaixo. `forma`: redonda (deuses, signos), livre (varinhas, brasões, planetas). */
export function Ladrilho({
  href,
  imagem,
  visual,
  destaque,
  nome,
  sub,
  cor,
  forma = "redonda",
  largura = "normal",
  fonteNome = "font-serif",
}: {
  href: string;
  imagem?: string | null;
  visual?: ReactNode;
  /** Substitui a moldura inteira (ex.: medalhão com o personagem ao lado, que é mais largo que o quadrado). */
  destaque?: ReactNode;
  nome: string;
  sub?: string;
  cor?: string;
  forma?: "redonda" | "livre" | "quadrada";
  largura?: keyof typeof LARGURAS;
  fonteNome?: string;
}) {
  const moldura =
    forma === "redonda" ? "rounded-full overflow-hidden" : forma === "quadrada" ? "rounded-2xl overflow-hidden" : "";
  return (
    <li className={LARGURAS[largura]}>
      <Link
        href={href}
        className="group flex h-full flex-col items-center rounded-2xl bg-glass px-2 pb-3 pt-4 text-center ring-1 ring-glass-line backdrop-blur-xl transition-[transform,box-shadow] duration-300 hover:-translate-y-1"
        style={cor ? { boxShadow: `inset 0 -2px 0 ${cor}` } : undefined}
      >
        {destaque ?? (
          <span className={`relative block aspect-square w-[68%] max-w-24 flex-none ${moldura}`}>
          {visual ??
            (imagem ? (
              <Image
                src={imagem}
                alt=""
                fill
                sizes="120px"
                className={`${forma === "livre" ? "object-contain" : "object-cover"} transition-transform duration-500 group-hover:scale-105`}
              />
            ) : (
              <span className="flex h-full w-full items-center justify-center rounded-full font-serif text-3xl" style={{ color: cor, background: cor ? `color-mix(in srgb, ${cor} 15%, transparent)` : undefined }}>
                {nome.match(/\d+$/)?.[0] ?? nome.charAt(0)}
              </span>
            ))}
          </span>
        )}
        <span className={`mt-2.5 block ${fonteNome} text-[0.9375rem] font-semibold leading-tight text-ink sm:text-base`}>{nome}</span>
        {sub && <span className="mt-0.5 line-clamp-2 block text-[0.6875rem] leading-snug text-mute sm:text-xs">{sub}</span>}
      </Link>
    </li>
  );
}
