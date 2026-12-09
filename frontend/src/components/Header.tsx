"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Castle, Landmark, LogIn, Menu, Shapes, Sparkles, X, type LucideIcon } from "lucide-react";
import type { User } from "@/types";
import { loginHref } from "@/lib/constants";
import ThemeToggle from "./ThemeToggle";
import UserMenu from "./UserMenu";
import Wordmark from "./Wordmark";
import GrimoireMark from "./GrimoireMark";

/** Os três mundos principais e a aba Testes (onde ficam todos os outros universos), cada um com ícone e cor própria. */
const WORLDS: { label: string; href: string; icon: LucideIcon; accent: string; font: string }[] = [
  { label: "Astros", href: "/astros", icon: Sparkles, accent: "#a68cff", font: "font-serif" },
  { label: "Hogwarts", href: "/hogwarts", icon: Castle, accent: "#d9b24a", font: "font-serif" },
  { label: "Meio-Sangue", href: "/meio-sangue", icon: Landmark, accent: "#e0ab4a", font: "font-serif" },
  { label: "Testes", href: "/testes", icon: Shapes, accent: "#e879b9", font: "font-serif" },
];

/** Cor do cabeçalho na página inicial (nenhum mundo selecionado). */
const HOME_ACCENT = "#b79bff";

/** `user` é null para visitantes: aparece o botão "Entrar" no lugar do menu da conta. */
export default function Header({ user }: { user: User | null }) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const active = WORLDS.find((w) => pathname.startsWith(w.href));
  const accent = active?.accent ?? HOME_ACCENT;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const solid = scrolled || open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${
        solid ? "bg-[#070815]/80 backdrop-blur-xl border-b border-white/10" : "border-b border-white/[0.06]"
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

        <nav aria-label="Mundos" className="hidden md:flex items-center gap-1">
          {WORLDS.map((w) => {
            const isActive = w === active;
            return (
              <Link
                key={w.href}
                href={w.href}
                aria-current={isActive ? "page" : undefined}
                className={`relative rounded-full px-5 py-2 text-[15px] transition-colors ${w.font} ${isActive ? "text-white" : "text-white/60 hover:text-white"}`}
              >
                {isActive && (
                  <motion.span
                    layoutId="world-pill"
                    className="absolute inset-0 rounded-full ring-1 ring-[var(--accent)]/70 bg-[var(--accent)]/10"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
                <span className="relative">{w.label}</span>
              </Link>
            );
          })}
        </nav>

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
            aria-label="Mundos"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="md:hidden overflow-hidden border-t border-white/10"
          >
            <ul className="flex flex-col px-5 py-2">
              {WORLDS.map((w) => (
                <li key={w.href}>
                  <Link
                    href={w.href}
                    onClick={() => setOpen(false)}
                    className={`flex items-center gap-3 py-3.5 border-b border-white/10 text-base ${w.font} ${w === active ? "text-white" : "text-white/65"}`}
                  >
                    <w.icon className="h-4 w-4" style={{ color: w.accent }} />
                    {w.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
