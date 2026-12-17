"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Check, Loader2, X } from "lucide-react";
import type { TimePendente } from "@/types";
import * as api from "@/lib/api";
import { corLegivel } from "@/lib/times";
import Starfield from "../Starfield";
import Reveal from "../Reveal";
import { errorText, useFeedback } from "../Feedback";
import { avisarNotificacoes } from "../Notificacoes";

const ESPORTE = { futebol: "Futebol", basquete: "Basquete" } as const;

/** Fila de aprovação: cada time com o brasão (sobre fundo claro e escuro, para ver se ficou sem fundo), aprovar ou recusar. */
export default function TimesParaAprovar() {
  const [times, setTimes] = useState<TimePendente[] | null>(null);
  const [erro, setErro] = useState<string | null>(null);
  const [ocupado, setOcupado] = useState<number | null>(null);
  const { toast, confirm } = useFeedback();

  useEffect(() => {
    api
      .timesPendentes()
      .then(setTimes)
      .catch((e) => setErro(errorText(e)));
  }, []);

  async function decidir(t: TimePendente, aprovar: boolean) {
    if (!aprovar) {
      const ok = await confirm({
        title: `Recusar ${t.nome}?`,
        description: "O time e o brasão são apagados. Quem já tinha escolhido fica com o nome do time no resultado, sem o brasão.",
        confirmLabel: "Recusar",
        tone: "danger",
      });
      if (!ok) return;
    }
    setOcupado(t.id);
    try {
      if (aprovar) await api.aprovarTime(t.id);
      else await api.removerTime(t.id);
      setTimes((lista) => lista?.filter((x) => x.id !== t.id) ?? null);
      toast("success", aprovar ? `${t.nome} aprovado` : `${t.nome} recusado`, aprovar ? "Já aparece na lista de todo mundo." : undefined);
      avisarNotificacoes();
    } catch (error) {
      toast("error", aprovar ? "Não deu para aprovar" : "Não deu para recusar", errorText(error));
    } finally {
      setOcupado(null);
    }
  }

  return (
    <main className="sky relative flex-grow overflow-hidden text-ink">
      <Starfield />
      <div className="relative mx-auto max-w-3xl px-5 pb-20 pt-28 md:px-8 md:pt-32">
        <Reveal className="text-center">
          <Link href="/configuracoes#times" className="inline-flex items-center gap-1.5 text-sm font-semibold text-mute hover:text-ink">
            <ArrowLeft className="h-4 w-4" />
            Configurações
          </Link>
          <h1 className="mt-4 font-serif text-5xl font-medium leading-[1.05] sm:text-6xl">Times para aprovar</h1>
          <p className="mx-auto mt-4 max-w-xl text-mute">Confira o nome e o brasão. Aprovado, o time entra na lista de todo mundo.</p>
        </Reveal>

        <div className="mt-10 grid gap-4">
          {erro ? (
            <p className="text-center text-mute">{erro}</p>
          ) : !times ? (
            <p className="flex items-center justify-center gap-2 text-mute">
              <Loader2 className="h-4 w-4 animate-spin" />
              Carregando…
            </p>
          ) : times.length === 0 ? (
            <p className="rounded-3xl bg-glass p-8 text-center text-mute ring-1 ring-glass-line backdrop-blur-xl">Nenhum time esperando. Tudo em dia.</p>
          ) : (
            times.map((t) => (
              <div key={t.id} className="flex flex-col gap-4 rounded-3xl bg-glass p-5 ring-1 ring-glass-line backdrop-blur-xl sm:flex-row sm:items-center sm:p-6" style={{ borderLeft: `4px solid ${t.cor}` }}>
                {/* o brasão no claro e no escuro: se sobrou fundo, aparece em um dos dois */}
                <div className="flex flex-none justify-center gap-2">
                  {["#f4f1ea", "#120a24"].map((fundo) => (
                    <span key={fundo} className="flex h-20 w-20 items-center justify-center rounded-2xl ring-1 ring-line" style={{ background: fundo }}>
                      <Image src={t.brasao_url} alt={fundo === "#120a24" ? `Brasão do ${t.nome}` : ""} width={64} height={64} className="h-16 w-16 object-contain" />
                    </span>
                  ))}
                </div>
                <div className="min-w-0 flex-1 text-center sm:text-left">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-mute">{ESPORTE[t.esporte]}</p>
                  <p className="mt-1 font-serif text-2xl leading-tight" style={{ color: corLegivel(t.cor) }}>
                    {t.nome}
                  </p>
                  <p className="mt-1 text-sm text-mute">
                    {[t.sigla, t.cidade].filter(Boolean).join(" · ") || "Sem sigla e sem cidade"}
                    {t.autor && <> · adicionado por @{t.autor}</>}
                  </p>
                </div>
                <div className="flex flex-none justify-center gap-2">
                  {ocupado === t.id ? (
                    <Loader2 className="h-5 w-5 animate-spin text-mute" />
                  ) : (
                    <>
                      <button
                        type="button"
                        onClick={() => decidir(t, false)}
                        className="inline-flex h-10 items-center gap-1.5 rounded-full px-4 text-sm font-semibold text-mute ring-1 ring-line hover:text-ink cursor-pointer"
                      >
                        <X className="h-4 w-4" />
                        Recusar
                      </button>
                      <button
                        type="button"
                        onClick={() => decidir(t, true)}
                        className="inline-flex h-10 items-center gap-1.5 rounded-full bg-violet px-4 text-sm font-semibold text-white hover:brightness-110 cursor-pointer"
                      >
                        <Check className="h-4 w-4" />
                        Aprovar
                      </button>
                    </>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </main>
  );
}
