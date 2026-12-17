"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ChevronDown, ImageUp, Loader2, Trash2, X } from "lucide-react";
import type { Person, PersonInput, Placements } from "@/types";
import { POINTS, SIGNS, type PointKey } from "@/lib/astro";
import { importChart } from "@/lib/api";
import { LUNA_DISPONIVEL } from "@/lib/luna";
import { mascaraData } from "@/lib/mistico/data";
import { errorText, useFeedback } from "./Feedback";

type Row = { sign: string; degree: string; retrograde: boolean };
type Rows = Record<PointKey, Row>;

function toRows(placements: Placements): Rows {
  return Object.fromEntries(
    POINTS.map(({ key }) => {
      const p = placements[key];
      return [key, { sign: p ? String(p.sign) : "", degree: p?.degree != null ? String(p.degree) : "", retrograde: !!p?.retrograde }];
    })
  ) as Rows;
}

function toPlacements(rows: Rows): Placements {
  const out: Placements = {};
  for (const { key } of POINTS) {
    const r = rows[key];
    if (r.sign === "") continue;
    const d = r.degree.trim() === "" ? null : Math.max(0, Math.min(29, Math.round(Number(r.degree))));
    out[key] = { sign: Number(r.sign), degree: Number.isFinite(d) ? d : null, retrograde: r.retrograde };
  }
  return out;
}

interface Props {
  person: Person | null;
  onClose: () => void;
  onSave: (input: PersonInput) => Promise<void>;
  onDelete: () => Promise<void>;
  /** Pessoa nova: nome já preenchido e título do formulário (ex.: criar a pessoa "você", com eu: true). */
  novo?: { nome?: string; titulo?: string; eu?: boolean };
}

const field =
  "w-full rounded-xl border border-line bg-bg/70 px-3.5 py-2.5 text-base text-ink outline-none transition-shadow focus:border-violet focus:shadow-[0_0_0_4px_rgb(90_59_194/0.15)]";

export default function PersonEditor({ person, onClose, onSave, onDelete, novo }: Props) {
  const [name, setName] = useState(person?.name ?? novo?.nome ?? "");
  const [relation, setRelation] = useState(person?.relation ?? "");
  const [birth, setBirth] = useState(mascaraData(person?.birth_info ?? ""));
  const [birthName, setBirthName] = useState(person?.birth_name ?? "");
  const [rows, setRows] = useState<Rows>(() => toRows(person?.placements ?? {}));
  // o mapa astral é opcional: fica recolhido, e já aberto se a pessoa tiver alguma posição salva
  const [mapaAberto, setMapaAberto] = useState(() => Object.keys(person?.placements ?? {}).length > 0);
  const [busy, setBusy] = useState(false);
  const [importing, setImporting] = useState(false);
  const [importMsg, setImportMsg] = useState("Mande os prints da lista de posições do Astrolink. Confira antes de salvar.");
  const { toast } = useFeedback();
  const nameRef = useRef<HTMLInputElement>(null);
  // a pessoa é a própria conta: o formulário fala com ela ("Seu nome") e não pergunta "quem é"
  const eu = person?.is_self ?? novo?.eu ?? false;

  useEffect(() => {
    nameRef.current?.focus();
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  const setRow = (key: PointKey, patch: Partial<Row>) => setRows((r) => ({ ...r, [key]: { ...r[key], ...patch } }));

  async function onImages(files: File[]) {
    if (!files.length) return;
    setImporting(true);
    setImportMsg("Lendo o print…");
    try {
      const found = await importChart(files);
      const count = Object.keys(found).length;
      if (count) setRows((r) => ({ ...r, ...toRows({ ...toPlacements(r), ...found }) }));
      setImportMsg(count ? `Preenchi ${count} posições. Confira antes de salvar.` : "Não achei posições nesse print.");
    } catch (error) {
      setImportMsg(error instanceof Error ? error.message : "Não consegui ler o print. Tente outro.");
    } finally {
      setImporting(false);
    }
  }

  async function save() {
    if (!name.trim()) {
      toast("info", "Falta o nome", "Coloque um nome antes de salvar.");
      nameRef.current?.focus();
      return;
    }
    setBusy(true);
    try {
      await onSave({ name, relation, birth_info: birth, birth_name: birthName, placements: toPlacements(rows) });
    } catch (error) {
      toast("error", "Não deu para salvar", errorText(error));
      setBusy(false);
    }
  }

  return (
    <motion.div
      className="fixed inset-0 z-[55] flex items-end justify-center bg-[rgb(12_6_22/0.6)] backdrop-blur-sm sm:items-center sm:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-labelledby="editor-title"
        initial={{ y: 60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 60, opacity: 0 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="relative flex max-h-[92svh] w-full max-w-2xl flex-col overflow-hidden rounded-t-[28px] bg-surface shadow-2xl ring-1 ring-line sm:rounded-[28px]"
      >
        <div className="flex items-center justify-between border-b border-line px-5 py-4 sm:px-7">
          <h2 id="editor-title" className="font-serif text-2xl text-ink">
            {eu ? "Seus dados" : person ? "Editar pessoa" : (novo?.titulo ?? "Nova pessoa")}
          </h2>
          <button type="button" onClick={onClose} aria-label="Fechar" className="flex h-10 w-10 items-center justify-center rounded-full hover:bg-surface-2 cursor-pointer">
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="overflow-y-auto px-5 py-5 sm:px-7">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <label className="grid gap-1.5 sm:col-span-2">
              <span className="text-[0.8125rem] text-mute">{eu ? "Seu nome" : "Nome"}</span>
              <input ref={nameRef} value={name} onChange={(e) => setName(e.target.value)} maxLength={80} autoComplete="off" className={field} />
            </label>
            {!eu && (
              <label className="grid gap-1.5">
                <span className="text-[0.8125rem] text-mute">Quem é (ex.: amiga, namorado, mãe)</span>
                <input value={relation} onChange={(e) => setRelation(e.target.value)} maxLength={60} autoComplete="off" className={field} />
              </label>
            )}
            <label className={`grid gap-1.5 ${eu ? "sm:col-span-2" : ""}`}>
              <span className="text-[0.8125rem] text-mute">{eu ? "Quando você nasceu" : "Nascimento"} (opcional: data, hora e cidade)</span>
              <input value={birth} onChange={(e) => setBirth(mascaraData(e.target.value))} maxLength={160} autoComplete="off" inputMode="text" placeholder="12/03/1998, 14:30, São Paulo" className={field} />
            </label>
            <label className="grid gap-1.5 sm:col-span-2">
              <span className="text-[0.8125rem] text-mute">{eu ? "Seu nome completo de nascimento" : "Nome completo de nascimento"} (opcional, para a Numerologia)</span>
              <input value={birthName} onChange={(e) => setBirthName(e.target.value)} maxLength={160} autoComplete="off" className={field} />
            </label>
          </div>

          {/* Mapa astral: opcional e recolhido, para o cadastro não depender de signo */}
          <button
            type="button"
            onClick={() => setMapaAberto((a) => !a)}
            aria-expanded={mapaAberto}
            className="mt-6 flex w-full items-center justify-between gap-3 rounded-2xl bg-surface-2/70 px-4 py-3 text-left transition-colors hover:bg-surface-2 cursor-pointer"
          >
            <span>
              <span className="block text-sm font-semibold text-ink">{eu ? "Seu mapa astral" : "Mapa astral"} (opcional)</span>
              <span className="block text-[0.8125rem] text-mute">Signo, ascendente, lua e as outras posições. Dá para preencher depois.</span>
            </span>
            <ChevronDown className={`h-5 w-5 flex-none text-mute transition-transform ${mapaAberto ? "rotate-180" : ""}`} />
          </button>

          {mapaAberto && (
            <>
              {/* ler o print usa a Lunar (IA), que está indisponível por enquanto */}
              {LUNA_DISPONIVEL && (
          <div className="mt-5 rounded-2xl border border-dashed border-violet/40 bg-violet/5 p-4">
            <label className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-violet px-4 py-2.5 text-sm font-semibold text-white shadow-md shadow-violet/30 has-[:disabled]:opacity-60">
              {importing ? <Loader2 className="h-4 w-4 animate-spin" /> : <ImageUp className="h-4 w-4" />}
              Preencher a partir do print
              <input
                type="file"
                accept="image/*"
                multiple
                disabled={importing}
                className="sr-only"
                onChange={(e) => {
                  const files = [...(e.target.files ?? [])];
                  e.target.value = "";
                  onImages(files);
                }}
              />
            </label>
            <p className="mt-2 text-[0.8125rem] text-mute">{importMsg}</p>
          </div>
              )}

          <div className="mt-5">
            <div className="mb-2 hidden grid-cols-[8.5rem_minmax(0,1fr)_5rem_3rem] gap-2 px-1 text-[0.75rem] font-semibold uppercase tracking-wider text-mute sm:grid">
              <span>Ponto</span>
              <span>Signo</span>
              <span>Grau</span>
              <span className="text-center">R</span>
            </div>
            <div className="grid gap-1.5">
              {POINTS.map(({ key, label, glyph }) => {
                const r = rows[key];
                return (
                  <div
                    key={key}
                    className="grid grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)_4.2rem_2.6rem] items-center gap-2 rounded-xl px-1 py-1 sm:grid-cols-[8.5rem_minmax(0,1fr)_5rem_3rem] hover:bg-surface-2/60"
                  >
                    <label htmlFor={`s_${key}`} className="flex items-center gap-2 text-sm text-ink">
                      <span className="sym w-6 text-center text-mute">{glyph}</span>
                      <span className="truncate">{label}</span>
                    </label>
                    <select id={`s_${key}`} value={r.sign} onChange={(e) => setRow(key, { sign: e.target.value })} className={`${field} py-2 text-sm`}>
                      <option value="">—</option>
                      {SIGNS.map((s, i) => (
                        <option key={s} value={i}>
                          {s}
                        </option>
                      ))}
                    </select>
                    <input
                      type="number"
                      min={0}
                      max={29}
                      inputMode="numeric"
                      placeholder="grau"
                      aria-label={`Grau de ${label}`}
                      value={r.degree}
                      onChange={(e) => setRow(key, { degree: e.target.value })}
                      className={`${field} py-2 text-sm`}
                    />
                    <label className="flex justify-center" title="Retrógrado">
                      <input
                        type="checkbox"
                        aria-label={`${label} retrógrado`}
                        checked={r.retrograde}
                        onChange={(e) => setRow(key, { retrograde: e.target.checked })}
                        className="h-[18px] w-[18px] accent-violet"
                      />
                    </label>
                  </div>
                );
              })}
            </div>
          </div>
            </>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2 border-t border-line px-5 py-4 sm:px-7">
          <button
            type="button"
            onClick={save}
            disabled={busy}
            className="inline-flex h-11 items-center gap-2 rounded-full bg-linear-to-r from-violet to-coral px-6 text-[0.9375rem] font-semibold text-white shadow-lg shadow-violet/30 disabled:opacity-60 cursor-pointer"
          >
            {busy && <Loader2 className="h-4 w-4 animate-spin" />}
            Salvar
          </button>
          <button type="button" onClick={onClose} className="h-11 rounded-full px-5 text-[0.9375rem] font-semibold text-mute hover:bg-surface-2 cursor-pointer">
            Cancelar
          </button>
          {person && !person.is_self && (
            <button
              type="button"
              onClick={onDelete}
              className={`ml-auto inline-flex h-11 items-center gap-2 rounded-full px-5 text-sm font-semibold transition-colors cursor-pointer ${
                "text-coral hover:bg-coral/10"
              }`}
            >
              <Trash2 className="h-4 w-4" />
              Excluir pessoa
            </button>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}
