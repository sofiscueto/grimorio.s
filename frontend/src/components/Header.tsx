"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, BookOpen, ChevronDown, Compass, LogIn, Menu, X } from "lucide-react";
import type { User } from "@/types";
import { loginHref } from "@/lib/constants";
import { GUIA_NAV, MUNDOS_NAV, mundoAtual } from "@/lib/navegacao";
import ThemeToggle from "./ThemeToggle";
import UserMenu from "./UserMenu";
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

  const solid = scrolled || open || !!painel;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${
        solid ? "bg-[#070815]/85 backdrop-blur-xl border-b border-white/10" : "border-b border-white/[0.06]"
      }`}
      style={{ "--accent": accent } as React.CSSProperties}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-5 md:px-8">
        <Link href="/" className="group flex items-center gap-2 text-white">
          <span className="flex items-center transition-transform duration-500 group-hover:-translate-y-0.5">
            <GrimoireMark className="h-8 w-8" animated />
          </span>
          <Wordmark />
        </Link>

        <div ref={navRef} className="hidden md:block" onMouseLeave={sair}>
          <nav aria-label="Principal" className="flex items-center gap-1">
            <Gatilho
              aberto={painel === "mundos"}
              ativo={!!active}
              onClick={() => setPainel((p) => (p === "mundos" ? null : "mundos"))}
              onMouseEnter={() => entrar("mundos")}
              icone={<Compass className="h-4 w-4" />}
            >
              {active ? (
                <>
                  Mundos <span className="text-white/40">·</span> <span style={{ color: accent }}>{active.titulo}</span>
                </>
              ) : (
                "Mundos"
              )}
            </Gatilho>
            <Gatilho
              aberto={painel === "guia"}
              ativo={noGuia}
              onClick={() => setPainel((p) => (p === "guia" ? null : "guia"))}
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
                className="absolute left-1/2 top-[calc(100%+1px)] w-[min(94vw,880px)] -translate-x-1/2 rounded-b-3xl border border-t-0 border-white/10 bg-[#0a0b1c] p-6 shadow-[0_40px_80px_-30px_rgb(0_0_0/0.9)] backdrop-blur-2xl"
              >
                {painel === "mundos" ? <PainelMundos atual={active?.href} /> : <PainelGuia />}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="flex items-center gap-1">
          <ThemeToggle className="text-white ring-1 ring-white/15 hover:bg-white/10" />
          {user ? (
            <UserMenu user={user} accent={accent} />
          ) : (
            <Link
              href={loginHref(pathname)}
              className="ml-1 inline-flex h-10 items-center gap-2 rounded-full bg-[var(--accent)] px-4 text-sm font-semibold text-[#120a24] transition-transform hover:-translate-y-0.5"
            >
              <LogIn className="h-4 w-4" />
              Entrar
            </Link>
          )}
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            aria-expanded={open}
            className="md:hidden flex h-10 w-10 items-center justify-center rounded-full text-white hover:bg-white/10 cursor-pointer"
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
            className="md:hidden max-h-[calc(100svh-4rem)] overflow-y-auto border-t border-white/10"
          >
            <div className="px-5 py-4">
              {MUNDOS_NAV.map((g) => (
                <div key={g.titulo} className="mb-4">
                  <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.25em] text-white/40">{g.titulo}</p>
                  <ul className="grid grid-cols-2 gap-2">
                    {g.itens.map((m) => (
                      <li key={m.href}>
                        <Link
                          href={m.href}
                          className={`flex items-center gap-2.5 rounded-xl px-2.5 py-2 text-sm ${m.href === active?.href ? "bg-white/10 text-white" : "text-white/75"}`}
                        >
                          <Miniatura src={m.imagem} cor={m.cor} px={28} />
                          {m.titulo}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
              <p className="mb-2 mt-2 text-[11px] font-semibold uppercase tracking-[0.25em] text-white/40">Guia</p>
              <ul className="grid grid-cols-2 gap-x-3 gap-y-1 pb-2">
                {GUIA_NAV.flatMap((s) => s.links.map((l) => ({ ...l, cor: s.cor }))).map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="flex items-center gap-2 py-1.5 text-sm text-white/75">
                      <span className="h-1.5 w-1.5 flex-none rounded-full" style={{ background: l.cor }} />
                      {l.texto}
                    </Link>
                  </li>
                ))}
              </ul>
              <Link href="/guia" className="mt-2 flex items-center justify-center gap-2 rounded-full bg-white/10 py-2.5 text-sm font-semibold text-white">
                Abrir o guia completo
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}

function Gatilho({
  aberto,
  ativo,
  onClick,
  onMouseEnter,
  icone,
  children,
}: {
  aberto: boolean;
  ativo: boolean;
  onClick: () => void;
  onMouseEnter: () => void;
  icone: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      onMouseEnter={onMouseEnter}
      aria-expanded={aberto}
      className={`relative inline-flex items-center gap-2 rounded-full px-4 py-2 font-serif text-[15px] transition-colors cursor-pointer ${
        aberto || ativo ? "text-white" : "text-white/65 hover:text-white"
      }`}
    >
      {(aberto || ativo) && <span aria-hidden className="absolute inset-0 rounded-full bg-[var(--accent)]/10 ring-1 ring-[var(--accent)]/60" />}
      <span className="relative opacity-70">{icone}</span>
      <span className="relative">{children}</span>
      <ChevronDown className={`relative h-3.5 w-3.5 opacity-60 transition-transform ${aberto ? "rotate-180" : ""}`} />
    </button>
  );
}

function Miniatura({ src, cor, px }: { src?: string; cor: string; px: number }) {
  return (
    <span className="relative block flex-none overflow-hidden rounded-lg" style={{ width: px, height: px, boxShadow: `0 0 0 1px ${cor}66` }}>
      {src ? (
        <Image src={src} alt="" fill sizes={`${px * 2}px`} className="object-cover" />
      ) : (
        <span className="absolute inset-0" style={{ background: `linear-gradient(135deg, ${cor}, ${cor}33)` }} />
      )}
    </span>
  );
}

function PainelMundos({ atual }: { atual?: string }) {
  return (
    <div>
      <div className="grid gap-6 sm:grid-cols-[1.6fr_1fr]">
        {MUNDOS_NAV.map((g) => (
          <div key={g.titulo}>
            <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.25em] text-white/40">{g.titulo}</p>
            <ul className={`grid gap-1 ${g.itens.length > 4 ? "sm:grid-cols-2" : ""}`}>
              {g.itens.map((m) => (
                <li key={m.href}>
                  <Link href={m.href} className={`group flex items-center gap-3 rounded-2xl p-2 transition-colors hover:bg-white/[0.06] ${m.href === atual ? "bg-white/[0.08]" : ""}`}>
                    <Miniatura src={m.imagem} cor={m.cor} px={44} />
                    <span className="min-w-0">
                      <span className="block font-serif text-[15px] font-semibold text-white" style={m.href === atual ? { color: m.cor } : undefined}>
                        {m.titulo}
                      </span>
                      <span className="block truncate text-xs text-white/50">{m.sub}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4 text-sm">
        <p className="text-white/50">Cada mundo tem o seu teste e um guia explicando cada resultado.</p>
        <Link href="/testes" className="inline-flex items-center gap-1.5 font-semibold text-white/80 hover:text-white">
          Ver todos lado a lado
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}

function PainelGuia() {
  return (
    <div>
      <div className="grid gap-6 sm:grid-cols-4">
        {GUIA_NAV.map((s) => (
          <div key={s.titulo}>
            <p className="mb-2 flex items-center gap-2 font-serif text-base font-semibold" style={{ color: s.cor }}>
              {s.titulo}
            </p>
            <ul className="grid gap-0.5">
              {s.links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="block rounded-lg px-2 py-1.5 -mx-2 text-sm text-white/70 transition-colors hover:bg-white/[0.06] hover:text-white">
                    {l.texto}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4 text-sm">
        <p className="text-white/50">O que é cada signo, casa, deus, patrono e resultado de teste, para quem entrou ou não.</p>
        <Link href="/guia" className="inline-flex items-center gap-1.5 font-semibold text-white/80 hover:text-white">
          Abrir o guia completo
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}
