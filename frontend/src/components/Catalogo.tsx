import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CATALOGO, GRUPOS, type ItemCatalogo } from "@/lib/catalogo";
import { SectionTitle } from "./Ornament";

/**
 * Tudo o que tem no Grimório num lugar só, separado nos grupos do catálogo (os grupos ainda sem nada não aparecem).
 * Os mundos principais aparecem com a imagem do cenário; os testes, com a cor de cada um.
 * `rodape` troca o texto de baixo de cada cartão (ex.: "2 de 5 já fizeram").
 */
export default function Catalogo({ rodape }: { rodape?: (item: ItemCatalogo) => string | undefined }) {
  return (
    <div className="grid gap-16">
      {GRUPOS.filter((g) => CATALOGO.some((item) => item.grupo === g.key)).map((g) => (
        <section key={g.key} id={g.key}>
          <SectionTitle title={g.titulo} subtitle={g.subtitulo} />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {CATALOGO.filter((item) => item.grupo === g.key).map((item) => (
              <CatalogoCard key={item.key} item={item} rodape={rodape?.(item)} />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}

function CatalogoCard({ item, rodape }: { item: ItemCatalogo; rodape?: string }) {
  const footer = (
    <p className="relative mt-5 flex items-center justify-between gap-3 text-sm">
      <span className={item.imagem ? "text-white/70" : "text-mute"}>{rodape ?? item.acao ?? (item.href.startsWith("/testes/") ? "Fazer o teste" : `Entrar em ${item.titulo}`)}</span>
      <ArrowRight className="h-4 w-4 flex-none transition-transform group-hover:translate-x-1" style={{ color: item.cor }} />
    </p>
  );

  // Mundo principal ou teste com capa: cartão com o cenário ao fundo
  if (item.imagem) {
    return (
      <Link
        href={item.href}
        className="dark group relative flex min-h-[300px] flex-col justify-end overflow-hidden rounded-3xl p-6 text-white ring-1 ring-white/10 shadow-[0_30px_60px_-40px_rgb(0_0_0/0.9)]"
      >
        <Image src={item.imagem} alt="" fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
        <div aria-hidden className="absolute inset-0 bg-linear-to-t from-black/90 via-black/50 to-black/10" />
        <p className="relative text-xs font-semibold uppercase tracking-[0.22em]" style={{ color: item.cor }}>
          {item.titulo}
        </p>
        <h3 className="relative mt-1 font-serif text-2xl font-semibold leading-tight">{item.pergunta}</h3>
        <p className="relative mt-2 line-clamp-3 text-sm text-white/75">{item.descricao}</p>
        {footer}
      </Link>
    );
  }

  return (
    <Link
      href={item.href}
      className="group relative flex min-h-[300px] flex-col overflow-hidden rounded-3xl bg-glass p-6 ring-1 ring-glass-line backdrop-blur-xl transition-all hover:-translate-y-1"
      style={{ boxShadow: `0 30px 60px -45px ${item.cor}` }}
    >
      <span aria-hidden className="absolute inset-x-0 top-0 h-28 opacity-30 transition-opacity group-hover:opacity-50" style={{ background: `radial-gradient(circle at 25% 0%, ${item.cor}, transparent 70%)` }} />
      <p className="relative mt-4 text-xs font-semibold uppercase tracking-[0.22em]" style={{ color: item.cor }}>
        {item.titulo}
      </p>
      <h3 className="relative mt-1 font-serif text-2xl font-semibold leading-tight text-ink">{item.pergunta}</h3>
      <p className="relative mt-2 flex-1 text-sm text-mute">{item.descricao}</p>
      {footer}
    </Link>
  );
}
