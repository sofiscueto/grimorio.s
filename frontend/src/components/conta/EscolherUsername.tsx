"use client";

import { useEffect, useState, type FormEvent } from "react";
import { AtSign, Check, Loader2 } from "lucide-react";
import { limparUsername, regraUsername } from "@/lib/username";
import * as api from "@/lib/api";
import { errorText } from "../Feedback";

/** Escolher ou trocar o @, com aviso ao vivo se já tem alguém com ele. */
export default function EscolherUsername({ atual, onSalvo, onCancelar }: { atual: string | null; onSalvo: (u: string) => void; onCancelar?: () => void }) {
  const [valor, setValor] = useState(atual ?? "");
  const [salvando, setSalvando] = useState(false);
  const [erro, setErro] = useState<string | null>(null);
  const [livre, setLivre] = useState<{ para: string; ok: boolean; texto: string } | null>(null);
  const u = limparUsername(valor);
  const regraAtual = u ? regraUsername(u) : null;

  // enquanto digita: avisa se o @ está livre ou se já tem alguém com ele
  useEffect(() => {
    if (!u || regraAtual || u === atual) return;
    let vivo = true;
    const t = setTimeout(async () => {
      try {
        const r = await api.usernameDisponivel(u);
        if (vivo) setLivre({ para: u, ok: r.disponivel, texto: r.disponivel ? `@${u} está livre` : (r.motivo ?? `Já tem alguém com @${u}`) });
      } catch {
        if (vivo) setLivre(null);
      }
    }, 300);
    return () => {
      vivo = false;
      clearTimeout(t);
    };
  }, [u, regraAtual, atual]);

  async function salvar(e: FormEvent) {
    e.preventDefault();
    const regra = regraUsername(u);
    if (regra) return setErro(regra);
    if (u === atual) return onCancelar?.();
    setSalvando(true);
    setErro(null);
    try {
      const conta = await api.setUsername(u);
      onSalvo(conta.username ?? u);
    } catch (error) {
      setErro(errorText(error));
    } finally {
      setSalvando(false);
    }
  }

  return (
    <form onSubmit={salvar} noValidate>
      <label htmlFor="meu-username" className="text-sm font-semibold text-ink">
        {atual ? "Trocar o seu nome de usuário" : "Escolha o seu nome de usuário"}
      </label>
      <p className="mt-1 text-sm text-mute">
        {atual ? "Depois de trocar, o @ antigo fica livre para outra pessoa, e os seus amigos continuam seus amigos." : "É por ele que os seus amigos te acham. Ninguém mais pode ter o mesmo."}
      </p>
      <div className="mt-3 flex flex-col gap-2 sm:flex-row">
        <span className="relative flex-1">
          <AtSign className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-mute" />
          <input
            id="meu-username"
            value={valor}
            onChange={(e) => setValor(e.target.value.replace(/\s/g, ""))}
            placeholder="seu.nome"
            autoComplete="off"
            autoCapitalize="none"
            spellCheck={false}
            maxLength={21}
            className="h-11 w-full rounded-full border border-line bg-bg/70 pl-10 pr-4 text-[0.9375rem] text-ink outline-none transition-shadow focus:border-violet focus:shadow-[0_0_0_4px_rgb(90_59_194/0.15)]"
          />
        </span>
        <button
          type="submit"
          disabled={salvando || !u}
          className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-violet px-5 text-sm font-semibold text-white disabled:opacity-50 cursor-pointer"
        >
          {salvando ? <Loader2 className="h-4 w-4 animate-spin" /> : <Check className="h-4 w-4" />}
          Salvar
        </button>
        {onCancelar && (
          <button type="button" onClick={onCancelar} className="inline-flex h-11 items-center justify-center rounded-full px-4 text-sm font-semibold text-mute hover:bg-surface-2 cursor-pointer">
            Cancelar
          </button>
        )}
      </div>
      {!erro && u && u !== atual && (regraAtual || livre?.para === u) && (
        <p aria-live="polite" className={`mt-2 text-sm ${!regraAtual && livre?.ok ? "text-[#2f9a5a] dark:text-[#9fe0a8]" : "text-coral"}`}>
          {regraAtual ?? livre?.texto}
        </p>
      )}
      {erro && (
        <p role="alert" className="mt-2 text-sm text-coral">
          {erro}
        </p>
      )}
    </form>
  );
}
