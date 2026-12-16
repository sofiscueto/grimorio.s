import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, LogIn, Users } from "lucide-react";
import type { CSSProperties, ReactNode } from "react";
import { loginHref } from "@/lib/constants";

/**
 * Molde das páginas do guia (um deus, um signo, um ponto do mapa…): topo com a imagem, blocos de texto
 * e a seção dos amigos. Abertas a visitantes; quem entrou vê também quem, entre você e seus amigos, tem aquilo.
 */
export default function GuiaPagina({
  voltar,
  eyebrow,
  titulo,
  subtitulo,
  imagem,
  imagemRedonda = true,
  visual,
  cor: corFixa,
  corTema,
  fonteTitulo = "font-serif",
  etiquetas = [],
  children,
  anterior,
  proximo,
}: {
  voltar: { href: string; texto: string };
  eyebrow: string;
  titulo: string;
  subtitulo?: string;
  imagem?: string | null;
  imagemRedonda?: boolean;
  /** No lugar da imagem (ex.: o brasão da casa). */
  visual?: ReactNode;
  /** Cor de destaque da página (CSS: hex ou var(--x)). */
  cor?: string;
  /** Cor que muda com o tema (casas de Hogwarts): use cor="var(--gc)" nos blocos. */
  corTema?: { claro: string; escuro: string };
  fonteTitulo?: string;
  etiquetas?: string[];
  children: ReactNode;
  anterior?: { href: string; texto: string };
  proximo?: { href: string; texto: string };
}) {
  const cor = corTema ? "var(--gc)" : (corFixa ?? "var(--color-violet)");
  return (
    <main
      style={corTema ? ({ "--hc": corTema.claro, "--hc-dark": corTema.escuro } as CSSProperties) : undefined}
      className="guia-cor relative flex-grow overflow-hidden bg-bg px-5 pb-20 pt-24 text-ink md:px-8">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-[32rem] opacity-60"
        style={{ background: `radial-gradient(ellipse 60% 70% at 50% 0%, color-mix(in srgb, ${cor} 22%, transparent), transparent 70%)` }}
      />
      <div className="relative mx-auto max-w-5xl">
        <Link href={voltar.href} className="inline-flex items-center gap-2 text-sm text-mute transition-colors hover:text-ink">
          <ArrowLeft className="h-4 w-4" />
          {voltar.texto}
        </Link>

        <header className="mt-6 flex flex-col items-center gap-6 text-center sm:flex-row sm:items-center sm:text-left">
          {visual}
          {!visual && imagem && (
            <span
              className={`relative block h-40 w-40 flex-none sm:h-48 sm:w-48 ${imagemRedonda ? "overflow-hidden rounded-full shadow-[0_24px_60px_-24px_rgb(0_0_0/0.8)]" : ""}`}
              style={imagemRedonda ? { boxShadow: `0 0 0 1px color-mix(in srgb, ${cor} 40%, transparent), 0 24px 60px -24px ${cor}` } : undefined}
            >
              <Image src={imagem} alt="" fill sizes="192px" className={imagemRedonda ? "object-cover" : "object-contain drop-shadow-[0_12px_30px_rgb(0_0_0/0.45)]"} priority />
            </span>
          )}
          <div className="min-w-0">
            <p className="text-xs font-semibold uppercase tracking-[0.28em]" style={{ color: cor }}>
              {eyebrow}
            </p>
            <h1 className={`${fonteTitulo} mt-2 text-5xl font-semibold leading-none sm:text-6xl`}>{titulo}</h1>
            {subtitulo && <p className="mt-3 max-w-2xl text-lg text-mute">{subtitulo}</p>}
            {etiquetas.length > 0 && (
              <div className="mt-4 flex flex-wrap justify-center gap-2 sm:justify-start">
                {etiquetas.map((e) => (
                  <span
                    key={e}
                    className="rounded-full px-3 py-1 text-xs font-semibold"
                    style={{ color: cor, background: `color-mix(in srgb, ${cor} 12%, transparent)`, boxShadow: `inset 0 0 0 1px color-mix(in srgb, ${cor} 35%, transparent)` }}
                  >
                    {e}
                  </span>
                ))}
              </div>
            )}
          </div>
        </header>

        <div className="mt-10 grid gap-4">{children}</div>

        {(anterior || proximo) && (
          <nav className="mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-glass-line pt-6 text-sm">
            {anterior ? (
              <Link href={anterior.href} className="inline-flex items-center gap-2 text-mute hover:text-ink">
                <ArrowLeft className="h-4 w-4" />
                {anterior.texto}
              </Link>
            ) : (
              <span />
            )}
            {proximo && (
              <Link href={proximo.href} className="inline-flex items-center gap-2 text-mute hover:text-ink">
                {proximo.texto}
                <ArrowRight className="h-4 w-4" />
              </Link>
            )}
          </nav>
        )}
      </div>
    </main>
  );
}

/** Um bloco de texto do guia, com título. `largura="metade"` para ficar lado a lado com outro. */
export function Bloco({ titulo, children, cor, className = "" }: { titulo: string; children: ReactNode; cor?: string; className?: string }) {
  return (
    <section className={`rounded-3xl bg-glass p-6 ring-1 ring-glass-line backdrop-blur-xl sm:p-7 ${className}`}>
      <h2 className="text-xs font-semibold uppercase tracking-[0.22em]" style={cor ? { color: cor } : undefined}>
        {titulo}
      </h2>
      <div className="mt-3 text-[0.9375rem] leading-relaxed text-ink/90">{children}</div>
    </section>
  );
}

/** Lista com marcadores na cor da página. */
export function Lista({ itens, cor }: { itens: string[]; cor: string }) {
  return (
    <ul className="grid gap-2">
      {itens.map((i) => (
        <li key={i} className="flex gap-3">
          <span aria-hidden className="mt-2 h-1.5 w-1.5 flex-none rounded-full" style={{ background: cor }} />
          <span>{i}</span>
        </li>
      ))}
    </ul>
  );
}

/** Grade de dois blocos lado a lado (empilha no celular). */
export function Lado({ children }: { children: ReactNode }) {
  return <div className="grid grid-cols-1 gap-4 md:grid-cols-2">{children}</div>;
}

/**
 * "Você e seus amigos": quem entrou vê as pessoas ligadas a esta página; quem não entrou, o convite.
 * `pessoas` = null quando a pessoa não entrou.
 */
export function EntreAmigos({
  pessoas,
  vazio,
  voltarPara,
  cor,
  titulo = "Você e seus amigos",
}: {
  pessoas: { nome: string; detalhe?: string; href?: string }[] | null;
  vazio: string;
  voltarPara: string;
  cor: string;
  titulo?: string;
}) {
  return (
    <Bloco titulo={titulo} cor={cor}>
      {pessoas === null ? (
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-mute">Entre na sua conta para ver quem, entre você e seus amigos, tem isso.</p>
          <Link
            href={loginHref(voltarPara)}
            className="inline-flex h-10 items-center gap-2 rounded-full px-5 text-sm font-semibold text-[#14100a]"
            style={{ background: cor }}
          >
            <LogIn className="h-4 w-4" />
            Entrar
          </Link>
        </div>
      ) : pessoas.length === 0 ? (
        <p className="text-mute">{vazio}</p>
      ) : (
        <ul className="flex flex-wrap gap-2">
          {pessoas.map((p, i) => {
            const conteudo = (
              <>
                <Users className="h-3.5 w-3.5 opacity-60" />
                <span className="font-semibold">{p.nome}</span>
                {p.detalhe && <span className="text-mute">{p.detalhe}</span>}
              </>
            );
            const classe = "inline-flex items-center gap-2 rounded-full bg-surface/70 px-4 py-2 text-sm ring-1 ring-glass-line";
            return (
              <li key={`${p.nome}-${i}`}>
                {p.href ? (
                  <Link href={p.href} className={`${classe} transition-colors hover:ring-current`}>
                    {conteudo}
                  </Link>
                ) : (
                  <span className={classe}>{conteudo}</span>
                )}
              </li>
            );
          })}
        </ul>
      )}
    </Bloco>
  );
}
