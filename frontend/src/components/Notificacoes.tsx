"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { AtSign, Bell, Check, Loader2, Shield, UserRound, X } from "lucide-react";
import type { Contato, Notificacoes as Dados } from "@/types";
import * as api from "@/lib/api";
import { errorText, useFeedback } from "./Feedback";
import Avatar from "./Avatar";

/** Outras telas (ex.: Amigos) avisam por este evento que algo mudou, para o sino atualizar na hora. */
export const EVENTO_NOTIFICACOES = "grimorio:notificacoes";
export const avisarNotificacoes = () => window.dispatchEvent(new Event(EVENTO_NOTIFICACOES));

/** De quanto em quanto tempo o sino confere se chegou pedido novo (só com a aba aberta e visível). */
const INTERVALO = 60_000;

/**
 * Sino do cabeçalho: pedidos de amizade que chegaram (aceitar ou recusar dali mesmo) e o que falta na conta
 * (nome de usuário e a pessoa "você", nas contas antigas). O número mostra quantas coisas estão esperando.
 */
export default function Notificacoes({ accent }: { accent: string }) {
  const [dados, setDados] = useState<Dados | null>(null);
  const [open, setOpen] = useState(false);
  const [ocupado, setOcupado] = useState<number | null>(null);
  const ref = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const { toast } = useFeedback();

  const carregar = useCallback(async () => {
    try {
      setDados(await api.getNotificacoes());
    } catch {
      /* sem rede: fica o que já estava */
    }
  }, []);

  useEffect(() => {
    // primeira busca logo depois de montar (fora do corpo do efeito, como pede o React)
    const primeira = setTimeout(carregar, 0);
    const timer = setInterval(() => document.visibilityState === "visible" && carregar(), INTERVALO);
    const onFocus = () => carregar();
    window.addEventListener("focus", onFocus);
    window.addEventListener(EVENTO_NOTIFICACOES, onFocus);
    return () => {
      clearTimeout(primeira);
      clearInterval(timer);
      window.removeEventListener("focus", onFocus);
      window.removeEventListener(EVENTO_NOTIFICACOES, onFocus);
    };
  }, [carregar]);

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

  async function responder(c: Contato, aceitar: boolean) {
    setOcupado(c.id);
    try {
      if (aceitar) await api.acceptFriend(c.id);
      else await api.removeFriend(c.id);
      setDados((d) => (d ? { ...d, pedidos: d.pedidos.filter((p) => p.id !== c.id) } : d));
      if (aceitar) {
        toast("magic", `Você e ${c.name} agora são amigos`, "Os resultados de cada um já aparecem nos testes do outro.");
        // a pessoa do amigo passa a aparecer nos testes desta página
        router.refresh();
      } else {
        toast("success", "Pedido recusado");
      }
      avisarNotificacoes();
    } catch (error) {
      toast("error", aceitar ? "Não deu para aceitar" : "Não deu para recusar", errorText(error));
    } finally {
      setOcupado(null);
    }
  }

  const tarefas = dados ? Number(dados.semUsername) + Number(dados.semPessoa) + Number(dados.timesParaAprovar > 0) : 0;
  const total = (dados?.pedidos.length ?? 0) + tarefas;

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => {
          setOpen((o) => !o);
          if (!open) carregar();
        }}
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-label={total ? `Notificações: ${total} esperando` : "Notificações"}
        className="relative flex h-10 w-10 items-center justify-center rounded-full text-ink ring-1 ring-ink/15 transition-colors hover:bg-ink/10 cursor-pointer"
      >
        <Bell className="h-[1.1rem] w-[1.1rem]" />
        {total > 0 && (
          <span
            aria-hidden
            className="absolute -right-0.5 -top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full px-1 text-[0.6875rem] font-bold leading-none text-[#120a24] ring-2 ring-bg"
            style={{ background: accent }}
          >
            {total > 9 ? "9+" : total}
          </span>
        )}
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            role="dialog"
            aria-label="Notificações"
            initial={{ opacity: 0, y: -6, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.97 }}
            transition={{ duration: 0.18 }}
            // no celular ocupa a largura da tela (o sino não fica no canto); do sm em diante, preso ao botão
            className="fixed inset-x-3 top-[4.25rem] z-50 max-h-[min(70svh,32rem)] overflow-y-auto rounded-2xl bg-[#0d0a1a]/95 p-2 text-white ring-1 ring-white/10 backdrop-blur-xl shadow-[0_30px_60px_-20px_rgb(0_0_0/0.8)] sm:absolute sm:inset-x-auto sm:right-0 sm:top-12 sm:w-80 sm:origin-top-right"
          >
            <p className="px-3 pb-1 pt-2 text-[0.6875rem] font-semibold uppercase tracking-[0.25em] text-white/50">Notificações</p>

            {!dados ? (
              <p className="flex items-center gap-2 px-3 py-4 text-sm text-white/60">
                <Loader2 className="h-4 w-4 animate-spin" />
                Carregando…
              </p>
            ) : total === 0 ? (
              <p className="px-3 py-4 text-sm text-white/60">Nada novo por aqui.</p>
            ) : (
              <ul className="grid grid-cols-[minmax(0,1fr)] gap-1">
                {dados.semUsername && (
                  <Tarefa href="/configuracoes#perfil" icone={<AtSign className="h-4 w-4" />} titulo="Escolha o seu nome de usuário" texto="É por ele que os seus amigos te acham." onClick={() => setOpen(false)} />
                )}
                {dados.semPessoa && (
                  <Tarefa href="/configuracoes#dados" icone={<UserRound className="h-4 w-4" />} titulo="Marque quem é você" texto="É essa pessoa que faz os seus testes e que os amigos veem." onClick={() => setOpen(false)} />
                )}
                {dados.timesParaAprovar > 0 && (
                  <Tarefa
                    href="/configuracoes/times"
                    icone={<Shield className="h-4 w-4" />}
                    titulo={dados.timesParaAprovar === 1 ? "1 time para aprovar" : `${dados.timesParaAprovar} times para aprovar`}
                    texto="Times que as pessoas adicionaram e esperam a sua aprovação."
                    onClick={() => setOpen(false)}
                  />
                )}
                {dados.pedidos.map((c) => (
                  <li key={c.id} className="flex items-center gap-3 rounded-xl px-3 py-2.5">
                    <Avatar url={c.avatar_url} nome={c.name} px={36} className="bg-white/10 text-white" />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-semibold">{c.name}</p>
                      <p className="truncate text-xs text-white/55">{c.username ? `@${c.username} quer ser seu amigo` : "quer ser seu amigo"}</p>
                    </div>
                    {ocupado === c.id ? (
                      <Loader2 className="h-4 w-4 flex-none animate-spin text-white/60" />
                    ) : (
                      <div className="flex flex-none items-center gap-1">
                        <button
                          type="button"
                          onClick={() => responder(c, true)}
                          aria-label={`Aceitar o pedido de ${c.name}`}
                          className="flex h-9 w-9 items-center justify-center rounded-full text-[#120a24] transition-transform hover:-translate-y-0.5 cursor-pointer"
                          style={{ background: accent }}
                        >
                          <Check className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => responder(c, false)}
                          aria-label={`Recusar o pedido de ${c.name}`}
                          className="flex h-9 w-9 items-center justify-center rounded-full text-white/70 hover:bg-white/10 hover:text-white cursor-pointer"
                        >
                          <X className="h-4 w-4" />
                        </button>
                      </div>
                    )}
                  </li>
                ))}
              </ul>
            )}

            <div className="my-1 h-px bg-white/10" />
            <Link href="/amigos" onClick={() => setOpen(false)} className="block rounded-xl px-3 py-2.5 text-sm font-semibold text-white/80 hover:bg-white/10 hover:text-white">
              Ver todos os amigos
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function Tarefa({ href, icone, titulo, texto, onClick }: { href: string; icone: React.ReactNode; titulo: string; texto: string; onClick: () => void }) {
  return (
    <li>
      <Link href={href} onClick={onClick} className="flex items-start gap-3 rounded-xl px-3 py-2.5 hover:bg-white/10">
        <span aria-hidden className="mt-0.5 flex h-8 w-8 flex-none items-center justify-center rounded-full bg-[#b79bff]/20 text-[#d6c6ff]">
          {icone}
        </span>
        <span className="min-w-0">
          <span className="block text-sm font-semibold">{titulo}</span>
          <span className="block text-xs text-white/60">{texto}</span>
        </span>
      </Link>
    </li>
  );
}
