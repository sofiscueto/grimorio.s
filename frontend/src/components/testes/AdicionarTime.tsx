"use client";

import { useEffect, useRef, useState } from "react";
import { ImageUp, Loader2, Plus, TriangleAlert } from "lucide-react";
import * as api from "@/lib/api";
import { lembrarTime } from "@/lib/times";
import type { TimeAdicionado } from "@/types";
import { errorText, useFeedback } from "../Feedback";

const MAX_MB = 2;

/** Nome comparável: sem acento, sem maiúscula e com espaços normalizados (o servidor compara do mesmo jeito). */
export const comparavel = (s: string) =>
  s
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/\s+/g, " ")
    .trim();

/**
 * A imagem tem fundo? Desenha num canvas pequeno e olha a borda: brasão sem fundo tem a borda (quase toda)
 * transparente. Se mais da metade dos pixels da borda for opaca, a imagem ainda tem fundo.
 */
async function temFundo(arquivo: File): Promise<boolean> {
  const url = URL.createObjectURL(arquivo);
  try {
    const img = await new Promise<HTMLImageElement>((ok, erro) => {
      const i = new window.Image();
      i.onload = () => ok(i);
      i.onerror = erro;
      i.src = url;
    });
    const L = 64;
    const canvas = document.createElement("canvas");
    canvas.width = L;
    canvas.height = L;
    const ctx = canvas.getContext("2d");
    if (!ctx) return false;
    ctx.drawImage(img, 0, 0, L, L);
    const { data } = ctx.getImageData(0, 0, L, L);
    let opacos = 0;
    let total = 0;
    for (let i = 0; i < L; i++)
      for (const [x, y] of [[i, 0], [i, L - 1], [0, i], [L - 1, i]]) {
        total++;
        if (data[(y * L + x) * 4 + 3] > 200) opacos++;
      }
    return opacos / total > 0.5;
  } finally {
    URL.revokeObjectURL(url);
  }
}

interface Props {
  esporte: TimeAdicionado["esporte"];
  cor: string;
  /** Nomes que já estão na lista (fixos e adicionados), para avisar antes de enviar. */
  nomes: string[];
  onPronto: (t: TimeAdicionado) => void;
  onCancelar: () => void;
}

/**
 * Formulário para adicionar um time que não está na lista: nome, sigla, cidade, cor e o brasão sem fundo.
 * O time entra na fila de aprovação; quem adicionou já pode escolher na hora.
 */
export default function AdicionarTime({ esporte, cor: corInicial, nomes, onPronto, onCancelar }: Props) {
  const { toast } = useFeedback();
  const [nome, setNome] = useState("");
  const [sigla, setSigla] = useState("");
  const [cidade, setCidade] = useState("");
  const [cor, setCor] = useState(corInicial);
  const [brasao, setBrasao] = useState<File | null>(null);
  const [previa, setPrevia] = useState<string | null>(null);
  const [erroBrasao, setErroBrasao] = useState<string | null>(null);
  const [enviando, setEnviando] = useState(false);
  const input = useRef<HTMLInputElement>(null);

  useEffect(() => () => void (previa && URL.revokeObjectURL(previa)), [previa]);

  const repetido = nome.trim().length >= 2 && nomes.some((n) => comparavel(n) === comparavel(nome));
  const pronto = nome.trim().length >= 2 && !repetido && !!brasao && !erroBrasao && !enviando;

  async function escolherArquivo(f: File | undefined) {
    if (!f) return;
    setBrasao(null);
    setPrevia(null);
    if (!["image/png", "image/webp"].includes(f.type)) return setErroBrasao("Envie um PNG ou WebP. JPG não tem fundo transparente.");
    if (f.size > MAX_MB * 1024 * 1024) return setErroBrasao(`A imagem passa de ${MAX_MB} MB. Use uma menor.`);
    const comFundo = await temFundo(f).catch(() => false);
    if (comFundo) return setErroBrasao("Essa imagem ainda tem fundo. Tire o fundo (deixe transparente) e envie de novo.");
    setErroBrasao(null);
    setBrasao(f);
    setPrevia(URL.createObjectURL(f));
  }

  async function enviar(e: React.FormEvent) {
    e.preventDefault();
    if (!pronto || !brasao) return;
    setEnviando(true);
    try {
      const t = await api.adicionarTime({ esporte, nome: nome.trim(), sigla: sigla.trim(), cidade: cidade.trim(), cor }, brasao);
      lembrarTime(t);
      toast("success", `${t.nome} adicionado`, "Você já pode escolher. Para os outros, ele aparece depois de aprovado.");
      onPronto(t);
    } catch (error) {
      toast("error", "Não deu para adicionar o time", errorText(error));
    } finally {
      setEnviando(false);
    }
  }

  const campo = "h-11 w-full rounded-full bg-surface px-5 text-ink ring-1 ring-line outline-none focus:ring-2 focus:ring-(--tc)";

  return (
    <form onSubmit={enviar} className="mt-6 rounded-3xl bg-surface/70 p-5 ring-1 ring-line sm:p-6">
      <p className="font-serif text-xl text-ink">Adicionar time</p>
      <p className="mt-1 text-sm text-mute">Não achou o seu time? Adicione com o nome e o brasão. Ele entra na lista de todo mundo depois de aprovado.</p>

      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        <label className="grid gap-1.5 sm:col-span-2">
          <span className="text-xs font-semibold uppercase tracking-[0.15em] text-mute">Nome do time</span>
          <input value={nome} onChange={(e) => setNome(e.target.value)} maxLength={60} required placeholder="Ex.: Ceará Sporting Club" className={campo} />
          {repetido && <span className="px-2 text-sm text-(--tc)">Esse time já está na lista. Procure por ele acima.</span>}
        </label>
        <label className="grid gap-1.5">
          <span className="text-xs font-semibold uppercase tracking-[0.15em] text-mute">Sigla (opcional)</span>
          <input value={sigla} onChange={(e) => setSigla(e.target.value.toUpperCase())} maxLength={4} placeholder="Ex.: CEA" className={campo} />
        </label>
        <label className="grid gap-1.5">
          <span className="text-xs font-semibold uppercase tracking-[0.15em] text-mute">Cidade (opcional)</span>
          <input value={cidade} onChange={(e) => setCidade(e.target.value)} maxLength={60} placeholder="Ex.: Fortaleza" className={campo} />
        </label>
        <label className="flex items-center gap-3 sm:col-span-2">
          <input type="color" value={cor} onChange={(e) => setCor(e.target.value)} className="h-11 w-14 flex-none cursor-pointer rounded-xl bg-transparent" />
          <span className="text-sm text-mute">Cor principal do time</span>
        </label>
      </div>

      {/* Brasão: o aviso de "sem fundo" fica sempre à vista */}
      <div className="mt-5 grid gap-4 sm:grid-cols-[auto_minmax(0,1fr)] sm:items-center">
        <button
          type="button"
          onClick={() => input.current?.click()}
          aria-label="Escolher a imagem do brasão"
          className="relative mx-auto flex h-28 w-28 items-center justify-center overflow-hidden rounded-2xl ring-1 ring-line transition-shadow hover:ring-2 hover:ring-(--tc) cursor-pointer"
          // xadrez: mostra que o fundo da imagem está mesmo transparente
          style={{ background: "repeating-conic-gradient(rgb(127 127 127 / 0.28) 0% 25%, transparent 0% 50%) 50% / 16px 16px" }}
        >
          {previa ? (
            // eslint-disable-next-line @next/next/no-img-element -- prévia local (blob:), antes de enviar
            <img src={previa} alt="Prévia do brasão" className="h-24 w-24 object-contain" />
          ) : (
            <ImageUp className="h-7 w-7 text-mute" />
          )}
        </button>
        <div className="text-center sm:text-left">
          <p className="font-semibold text-ink">Brasão do time</p>
          <p className="mt-1 text-sm text-mute">
            A imagem precisa estar <strong className="text-ink">sem fundo</strong>: PNG ou WebP com o fundo transparente (até {MAX_MB} MB). Imagem com fundo branco ou colorido não é aceita.
          </p>
          <button type="button" onClick={() => input.current?.click()} className="mt-2 text-sm font-semibold text-(--tc) hover:underline cursor-pointer">
            {brasao ? "Trocar a imagem" : "Escolher a imagem"}
          </button>
          {erroBrasao && (
            <p role="alert" className="mt-2 flex items-start justify-center gap-1.5 text-sm text-(--tc) sm:justify-start">
              <TriangleAlert className="mt-0.5 h-4 w-4 flex-none" />
              {erroBrasao}
            </p>
          )}
        </div>
        <input
          ref={input}
          type="file"
          accept="image/png,image/webp"
          className="hidden"
          onChange={(e) => {
            void escolherArquivo(e.target.files?.[0]);
            e.target.value = "";
          }}
        />
      </div>

      <div className="mt-6 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
        <button type="button" onClick={onCancelar} className="inline-flex h-11 items-center justify-center rounded-full px-6 text-sm font-semibold text-mute ring-1 ring-line hover:text-ink cursor-pointer">
          Cancelar
        </button>
        <button
          type="submit"
          disabled={!pronto}
          className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-(--tc) px-6 text-sm font-semibold text-white disabled:opacity-50 cursor-pointer disabled:cursor-not-allowed"
        >
          {enviando ? <Loader2 className="h-4 w-4 animate-spin" /> : <Plus className="h-4 w-4" />}
          Adicionar e escolher
        </button>
      </div>
    </form>
  );
}
