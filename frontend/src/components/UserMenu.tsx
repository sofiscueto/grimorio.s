"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { AtSign, LogOut, Settings, Users } from "lucide-react";
import type { User } from "@/types";
import { logoutAction } from "@/app/(auth)/actions";
import Avatar from "./Avatar";

/** Círculo com a inicial de quem entrou; abre um pop-up com nome, e-mail e o botão de sair. */
export default function UserMenu({ user, accent }: { user: User; accent: string }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  // Fecha com Esc ou clicando fora
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("mousedown", onClick);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("mousedown", onClick);
    };
  }, [open]);

  const initial = user.name.trim().charAt(0).toUpperCase() || "?";

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={`Conta de ${user.name}`}
        className="relative flex h-10 w-10 items-center justify-center overflow-hidden rounded-full font-serif text-lg text-white ring-1 ring-white/25 transition-colors hover:bg-white/10 cursor-pointer"
        style={{ background: `color-mix(in srgb, ${accent} 30%, transparent)` }}
      >
        {user.avatar_url ? <Avatar url={user.avatar_url} nome={user.name} px={40} /> : initial}
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            role="menu"
            initial={{ opacity: 0, y: -6, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.97 }}
            transition={{ duration: 0.18 }}
            className="absolute right-0 top-12 z-50 w-64 origin-top-right rounded-2xl bg-[#0d0a1a]/95 p-2 text-white ring-1 ring-white/10 backdrop-blur-xl shadow-[0_30px_60px_-20px_rgb(0_0_0/0.8)]"
          >
            <div className="flex items-center gap-3 px-3 py-2.5">
              {user.avatar_url && <Avatar url={user.avatar_url} nome={user.name} px={44} />}
              <div className="min-w-0">
              <p className="font-serif text-xl leading-tight">{user.name}</p>
              <p className="truncate text-xs text-white/50">{user.username ? `@${user.username}` : user.email}</p>
              <Link href="/configuracoes#perfil" onClick={() => setOpen(false)} className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-[#c9b2ff] hover:underline">
                <AtSign className="h-3.5 w-3.5" />
                {user.username ? "Editar nome de usuário" : "Escolher meu nome de usuário"}
              </Link>
              </div>
            </div>
            <div className="my-1 h-px bg-white/10" />
            <Link
              href="/amigos"
              role="menuitem"
              onClick={() => setOpen(false)}
              className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-semibold text-white/85 transition-colors hover:bg-white/10 hover:text-white"
            >
              <Users className="h-4 w-4" />
              Amigos e pessoas
            </Link>
            <Link
              href="/configuracoes"
              role="menuitem"
              onClick={() => setOpen(false)}
              className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-semibold text-white/85 transition-colors hover:bg-white/10 hover:text-white"
            >
              <Settings className="h-4 w-4" />
              Configurações
            </Link>
            <form action={logoutAction}>
            <button
              type="submit"
              role="menuitem"
              className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-semibold text-white/85 transition-colors hover:bg-white/10 hover:text-white cursor-pointer"
            >
              <LogOut className="h-4 w-4" />
              Sair da conta
            </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
