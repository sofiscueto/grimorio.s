"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, BookOpen, ChevronDown, Compass, House, LogIn, Menu, X } from "lucide-react";
import type { User } from "@/types";
import { loginHref } from "@/lib/constants";
import { GUIA_NAV, MUNDOS_NAV, mundoAtual } from "@/lib/navegacao";
import ThemeToggle from "./ThemeToggle";
import UserMenu from "./UserMenu";
import Notificacoes from "./Notificacoes";
import Wordmark from "./Wordmark";
import GrimoireMark from "./GrimoireMark";

/** Cor do cabeçalho fora de um mundo (página inicial, guia…). */
const HOME_ACCENT = "#b79bff";

type Painel = "mundos" | "guia" | null;

/**
 * Cabeçalho: "Mundos" abre todos os mundos e testes do Grimório; "Guia" abre as explicações (signos, casas, deuses,
 * resultados…). `user` é null para visitantes: aparece o botão "Entrar" no lugar do menu da conta.
 */
export default function Header({ user }: { user: User | null }) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [painel, setPainel] = useState<Painel>(null);
  const navRef = useRef<HTMLDivElement>(null);
  const fechar = useRef<ReturnType<typeof setTimeout> | null>(null);
  const active = mundoAtual(pathname);
  const accent = active?.cor ?? HOME_ACCENT;
  const noGuia = pathname === "/guia";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Fecha tudo ao mudar de página (ajuste durante a renderização, sem efeito)
  const [rota, setRota] = useState(pathname);
  if (rota !== pathname) {
    setRota(pathname);
    setPainel(null);
    setOpen(false);
  }

  useEffect(() => {
    if (!open && !painel) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        setPainel(null);
      }
    };
    const onClick = (e: MouseEvent) => {
      if (painel && navRef.current && !navRef.current.contains(e.target as Node)) setPainel(null);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("mousedown", onClick);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("mousedown", onClick);
    };
  }, [open, painel]);

  // No computador, abre ao passar o mouse e fecha com um pequeno atraso (para dar tempo de chegar ao painel)
  const entrar = (p: Painel) => {
    if (fechar.current) clearTimeout(fechar.current);
    setPainel(p);
  };
  const sair = () => {
    if (fechar.current) clearTimeout(fechar.current);
    fechar.current = setTimeout(() => setPainel(null), 180);
  };

  // O cabeçalho segue o tema (claro ou escuro) em todas as páginas. Fora da home ele já começa com fundo,
  // para o texto não sumir em cima do que estiver atrás.
  const solid = scrolled || open || !!painel || pathname !== "/";
  // Descendo a página, a barra encolhe e vira uma pílula solta do topo
  const pilula = scrolled;

  return (
    <header
      className={`pointer-events-none fixed inset-x-0 top-0 z-50 text-ink transition-[padding] duration-500 ${pilula ? "px-2 pt-2 sm:px-3 sm:pt-3" : ""}`}
      style={{ "--accent": accent } as React.CSSProperties}
    >
      <div
        className={`pointer-events-auto relative mx-auto transition-[max-width,border-radius,background-color,border-color,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          pilula ? "max-w-[66rem] rounded-[2rem] border border-ink/12 shadow-[0_20px_50px_-25px_rgb(0_0_0/0.7)]" : "max-w-full rounded-none"
        } ${solid ? "bg-bg/95 dark:bg-[#0d0a1c]/85 backdrop-blur-xl" : ""}`}
      >
      <div className={`mx-auto flex h-16 max-w-7xl items-center justify-between gap-2 px-4 sm:gap-4 sm:px-5 ${pilula ? "" : "md:px-8"}`}>
        <Link href="/" className="group flex min-w-0 items-center gap-2.5 text-ink">
          <span className="flex items-center transition-transform duration-500 group-hover:-translate-y-0.5">
            <GrimoireMark className="h-9 w-9" animated />
          </span>
          {/* só o símbolo em celular minúsculo (menos de 300px) e no tablet (768 a 1023px), onde o menu inteiro
              aparece e não sobra espaço para o nome sem passar por baixo dos botões */}
          <Wordmark data-logo-nome className="text-[0.8125rem] max-[359px]:hidden sm:text-base md:max-lg:hidden" />
        </Link>

        <div ref={navRef} className="hidden md:block" onMouseLeave={sair}>
          <nav aria-label="Principal" className="flex items-center gap-1">
            <LinkTopo href="/" ativo={pathname === "/"} icone={<House className="h-4 w-4" />} onMouseEnter={sair}>
              Início
            </LinkTopo>
            <Gatilho
              aberto={painel === "mundos"}
              ativo={!!active}
              href="/#catalogo"
              onClick={() => setPainel(null)}
              onMouseEnter={() => entrar("mundos")}
              icone={<Compass className="h-4 w-4" />}
            >
              {active ? (
                <>
                  Mundos
                  <span className="hidden lg:inline">
                    {" "}
                    <span className="text-ink/40">·</span> <span style={{ color: accent }}>{active.titulo}</span>
                  </span>
                </>
              ) : (
                "Mundos"
              )}
            </Gatilho>
            <Gatilho
              aberto={painel === "guia"}
              ativo={noGuia}
              href="/guia"
              onClick={() => setPainel(null)}
              onMouseEnter={() => entrar("guia")}
              icone={<BookOpen className="h-4 w-4" />}
            >
              Guia
            </Gatilho>
          </nav>

          <AnimatePresence>
            {painel && (
              <motion.div
                key={painel}
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                onMouseEnter={() => entrar(painel)}
                className={`absolute left-1/2 top-full w-[min(96vw,1120px)] -translate-x-1/2 ${pilula ? "pt-2" : "pt-px"}`}
              >
                <div className={`max-h-[calc(100svh-6rem)] overflow-y-auto overscroll-contain border border-ink/10 ${pilula ? "rounded-3xl" : "rounded-b-3xl border-t-0"} bg-surface dark:bg-[#0a0b1c] p-6 shadow-[0_40px_80px_-30px_rgb(0_0_0/0.25)] dark:shadow-[0_40px_80px_-30px_rgb(0_0_0/0.9)] backdrop-blur-2xl`}
              >
                  {painel === "mundos" ? <PainelMundos atual={active?.href} /> : <PainelGuia />}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="flex flex-none items-center gap-1">
          {/* Em telas bem estreitas o tema vai para dentro do menu, para o cabeçalho caber */}
          <ThemeToggle className="text-ink ring-1 ring-ink/15 hover:bg-ink/10 max-[359px]:hidden" />
          {user ? (
            <>
              <Notificacoes accent={accent} />
              <UserMenu user={user} accent={accent} />
            </>
          ) : (
            <Link
              href={loginHref(pathname)}
              className="ml-1 inline-flex h-10 items-center gap-2 rounded-full bg-[var(--accent)] px-3.5 text-sm font-semibold sm:px-4 text-[#120a24] transition-transform hover:-translate-y-0.5"
            >
              <LogIn className="h-4 w-4 max-[359px]:hidden" />
              Entrar
            </Link>
          )}
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            aria-expanded={open}
            className="md:hidden flex h-10 w-10 items-center justify-center rounded-full text-ink hover:bg-ink/10 cursor-pointer"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            aria-label="Principal"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className={`md:hidden max-h-[calc(100svh-5rem)] overflow-y-auto border-t border-ink/10 ${pilula ? "rounded-b-[2rem]" : ""}`}
          >
            <div className="px-5 py-4">
              <div className="mb-5">
                <Link href="/" className="flex items-center justify-center gap-2 rounded-full bg-ink/10 py-2.5 text-sm font-semibold text-ink">
                  <House className="h-4 w-4" />
                  Início
                </Link>
              </div>
              <div className="mb-5 flex items-center justify-between rounded-full bg-ink/10 py-1 pl-4 pr-1 min-[360px]:hidden">
                <span className="text-sm font-semibold text-ink">Tema</span>
                <ThemeToggle className="text-ink hover:bg-ink/10" />
              </div>
              {MUNDOS_NAV.map((g) => (
                <div key={g.titulo} className="mb-5">
                  <Rotulo>{g.titulo}</Rotulo>
                  <ul className="grid grid-cols-2 gap-x-3">
                    {g.itens.map((m) => (
                      <li key={m.href}>
                        <Link href={m.href} className={`block truncate py-1.5 text-sm ${m.href === active?.href ? "font-semibold text-ink" : "text-ink/70"}`}>
                          {m.titulo}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
              <Rotulo>Guia</Rotulo>
              <ul className="grid grid-cols-2 gap-x-3 pb-2">
                {/* no celular, os testes já estão nos Mundos logo acima: aqui só as partes do guia que não são um teste */}
                {GUIA_NAV.flatMap((sec) => sec.links)
                  .filter((l) => !l.href.startsWith("/guia#"))
                  .map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="block truncate py-1.5 text-sm text-ink/70">
                      {l.texto}
                    </Link>
                  </li>
                ))}
              </ul>
              <Link href="/guia" className="mt-2 flex items-center justify-center gap-2 rounded-full bg-ink/10 py-2.5 text-sm font-semibold text-ink">
                Abrir o guia completo
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
      </div>
    </header>
  );
}

/** Link simples do topo (Início, Amigos), no mesmo formato dos botões que abrem os painéis. */
function LinkTopo({ href, ativo, icone, onMouseEnter, children }: { href: string; ativo: boolean; icone: React.ReactNode; onMouseEnter: () => void; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      onMouseEnter={onMouseEnter}
      aria-current={ativo ? "page" : undefined}
      className={`relative inline-flex items-center gap-2 rounded-full px-4 py-2 font-serif text-[0.9375rem] transition-colors ${ativo ? "text-ink" : "text-ink/65 hover:text-ink"}`}
    >
      {ativo && <span aria-hidden className="absolute inset-0 rounded-full bg-[var(--accent)]/10 ring-1 ring-[var(--accent)]/60" />}
      <span className="relative opacity-70">{icone}</span>
      <span className="relative">{children}</span>
    </Link>
  );
}

/** Mundos e Guia: o clique leva à página completa; passar o mouse abre o painel com os atalhos. */
function Gatilho({
  aberto,
  ativo,
  href,
  onClick,
  onMouseEnter,
  icone,
  children,
}: {
  aberto: boolean;
  ativo: boolean;
  href: string;
  onClick: () => void;
  onMouseEnter: () => void;
  icone: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      onClick={onClick}
      onMouseEnter={onMouseEnter}
      className={`relative inline-flex items-center gap-2 rounded-full px-4 py-2 font-serif text-[0.9375rem] transition-colors cursor-pointer ${
        aberto || ativo ? "text-ink" : "text-ink/65 hover:text-ink"
      }`}
    >
      {(aberto || ativo) && <span aria-hidden className="absolute inset-0 rounded-full bg-[var(--accent)]/10 ring-1 ring-[var(--accent)]/60" />}
      <span className="relative opacity-70">{icone}</span>
      <span className="relative">{children}</span>
      <ChevronDown className={`relative h-3.5 w-3.5 opacity-60 transition-transform ${aberto ? "rotate-180" : ""}`} />
    </Link>
  );
}

/** Título pequeno de cada grupo do menu. */
function Rotulo({ children }: { children: React.ReactNode }) {
  return <p className="mb-2 text-[0.6875rem] font-semibold uppercase tracking-[0.25em] text-ink/40">{children}</p>;
}

/** Link de texto do painel, com um pontinho na cor do mundo quando é a página atual. */
function ItemPainel({ href, ativo, cor, children }: { href: string; ativo?: boolean; cor?: string; children: React.ReactNode }) {
  return (
    <li className="break-inside-avoid">
      <Link
        href={href}
        className={`-mx-2 flex items-center gap-2 rounded-lg px-2 py-1 text-sm transition-colors hover:bg-ink/[0.06] hover:text-ink ${ativo ? "font-semibold text-ink" : "text-ink/70"}`}
      >
        {ativo && <span aria-hidden className="h-1.5 w-1.5 flex-none rounded-full" style={{ background: cor }} />}
        <span className="truncate">{children}</span>
      </Link>
    </li>
  );
}

/**
 * Painel "Mundos": só nomes, em ordem alfabética (descendo por coluna). Universos, o grupo maior, em cima, em
 * 3 colunas no tablet e 5 no computador; embaixo, os outros grupos lado a lado, cada um inteiro com seu título.
 * Assim o painel fica largo e baixo; se a tela for baixa demais, ele rola por dentro (max-h), em vez de cortar.
 */
function PainelMundos({ atual }: { atual?: string }) {
  const [universos, ...outros] = MUNDOS_NAV;
  const maiorGrupo = Math.max(...outros.map((g) => g.itens.length));
  return (
    <div>
      <Rotulo>{universos.titulo}</Rotulo>
      <ul className="columns-3 gap-x-6 lg:columns-5">
        {universos.itens.map((m) => (
          <ItemPainel key={m.href} href={m.href} ativo={m.href === atual} cor={m.cor}>
            {m.titulo}
          </ItemPainel>
        ))}
      </ul>
      <div className="mt-5 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-ink/10 pt-5 md:grid-cols-3 lg:grid-cols-5">
        {outros.map((g) => {
          // o maior grupo (Personalidade) ocupa a linha toda no tablet e duas colunas no computador, para o painel ficar baixo
          const largo = g.itens.length === maiorGrupo;
          return (
            <div key={g.titulo} className={largo ? "col-span-2 md:col-span-3 lg:col-span-2" : ""}>
              <Rotulo>{g.titulo}</Rotulo>
              <ul className={largo ? "columns-2 gap-x-6 md:columns-3 lg:columns-2" : ""}>
                {g.itens.map((m) => (
                  <ItemPainel key={m.href} href={m.href} ativo={m.href === atual} cor={m.cor}>
                    {m.titulo}
                  </ItemPainel>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
      <div className="mt-5 flex justify-end border-t border-ink/10 pt-4 text-sm">
        <Link href="/#catalogo" className="inline-flex items-center gap-1.5 font-semibold text-ink/80 hover:text-ink">
          Ver todos, com os que vêm em breve
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}

/**
 * Painel "Guia": o mesmo desenho do painel Mundos. Universos, o grupo maior, em cima em colunas; embaixo, os outros
 * grupos lado a lado. Se a tela for baixa, rola por dentro.
 */
function PainelGuia() {
  const [universos, ...outros] = GUIA_NAV;
  const maiorGrupo = Math.max(0, ...outros.map((g) => g.links.length));
  return (
    <div>
      {universos && (
        <>
          <Rotulo>{universos.titulo}</Rotulo>
          <ul className="columns-3 gap-x-6 lg:columns-5">
            {universos.links.map((l) => (
              <ItemPainel key={l.href} href={l.href}>
                {l.texto}
              </ItemPainel>
            ))}
          </ul>
        </>
      )}
      <div className="mt-5 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-ink/10 pt-5 md:grid-cols-3 lg:grid-cols-5">
        {outros.map((g) => {
          const largo = g.links.length === maiorGrupo;
          return (
            <div key={g.titulo} className={largo ? "col-span-2 md:col-span-3 lg:col-span-2" : ""}>
              <Rotulo>{g.titulo}</Rotulo>
              <ul className={largo ? "columns-2 gap-x-6 md:columns-3 lg:columns-2" : ""}>
                {g.links.map((l) => (
                  <ItemPainel key={l.href} href={l.href}>
                    {l.texto}
                  </ItemPainel>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
      <div className="mt-5 flex justify-end border-t border-ink/10 pt-4 text-sm">
        <Link href="/guia" className="inline-flex items-center gap-1.5 font-semibold text-ink/80 hover:text-ink">
          Abrir o guia completo
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}
