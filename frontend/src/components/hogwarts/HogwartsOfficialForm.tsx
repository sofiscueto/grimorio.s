"use client";

import { useState } from "react";
import { Loader2, X } from "lucide-react";
import type { Person } from "@/types";
import { COMPRIMENTOS, CORES, FLEXIBILIDADES_FORM, HOUSES, HOUSE_ORDER, houseText, PETS, WOODS, type HogwartsResult, type House } from "@/lib/hogwarts";
import { PATRONO_FORMAS } from "@/lib/patronos";
import HouseCrest from "./HouseCrest";

interface Props {
  person: Person;
  initial?: HogwartsResult;
  onCancel: () => void;
  onSave: (result: HogwartsResult) => Promise<void>;
}

const field =
  "w-full rounded-xl border border-line bg-bg/60 px-3.5 py-2.5 text-base text-ink outline-none transition-shadow focus:border-gold focus:shadow-[0_0_0_4px_rgb(217_178_74/0.18)]";

/** Para registrar o que a pessoa tirou no site oficial (casa, varinha, patrono…). */
export default function HogwartsOfficialForm({ person, initial, onCancel, onSave }: Props) {
  const [house, setHouse] = useState<House | null>(initial?.house ?? null);
  const [wood, setWood] = useState(initial?.wand?.wood ?? "");
  const [core, setCore] = useState(initial?.wand?.core ?? "");
  const [length, setLength] = useState(initial?.wand?.length ?? "");
  const [flex, setFlex] = useState(initial?.wand?.flexibility ?? "");
  const [patronus, setPatronus] = useState(initial?.patronus ?? "");
  const [pet, setPet] = useState(initial?.pet ?? "");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!house) {
      setError("Escolha a casa.");
      return;
    }
    setBusy(true);
    setError(null);
    try {
      await onSave({
        source: "oficial",
        house,
        wand: { wood: wood.trim(), core: core.trim(), length: length.trim(), flexibility: flex.trim() },
        patronus: patronus.trim(),
        pet: pet.trim(),
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Não deu para salvar agora.");
      setBusy(false);
    }
  }

  return (
    <form onSubmit={submit} className="parchment rounded-[28px] p-6 sm:p-10 ring-1 ring-glass-line">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">Guardar o que você já sabe</p>
          <h3 className="mt-1 font-hogwarts text-3xl text-ink">Casa, varinha e patrono de {person.name}</h3>
        </div>
        <button type="button" onClick={onCancel} aria-label="Fechar" className="flex h-9 w-9 items-center justify-center rounded-full text-mute hover:bg-surface-2 cursor-pointer">
          <X className="h-4 w-4" />
        </button>
      </div>

      <p className="mt-6 text-[0.8125rem] text-mute">Casa</p>
      <div className="mt-2 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {HOUSE_ORDER.map((h) => {
          const on = house === h;
          return (
            <button
              key={h}
              type="button"
              onClick={() => setHouse(h)}
              aria-pressed={on}
              className={`flex flex-col items-center gap-2 rounded-2xl p-3 transition-all cursor-pointer ${
                on ? "bg-surface ring-2 shadow-lg" : "bg-surface/50 ring-1 ring-line opacity-80 hover:opacity-100"
              }`}
              style={on ? { boxShadow: `0 0 0 2px ${HOUSES[h].color}, 0 15px 30px -18px ${HOUSES[h].color}` } : undefined}
            >
              <HouseCrest house={h} className="h-16 w-14" />
              <span className={`font-hogwarts text-lg ${on ? "house-text" : ""}`} style={on ? houseText(h) : undefined}>
                {HOUSES[h].name}
              </span>
            </button>
          );
        })}
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Field label="Madeira da varinha" value={wood} onChange={setWood} list="hw-woods" placeholder="Ex.: Carvalho" />
        <Field label="Núcleo" value={core} onChange={setCore} list="hw-cores" placeholder="Ex.: Pelo de unicórnio" />
        <Escolha label="Comprimento" value={length} onChange={setLength} options={COMPRIMENTOS} />
        <Escolha label="Flexibilidade" value={flex} onChange={setFlex} options={FLEXIBILIDADES_FORM} />
        <Field label="Patrono" value={patronus} onChange={setPatronus} list="hw-patronus" placeholder="Ex.: Lontra" />
        <Field label="Mascote" value={pet} onChange={setPet} list="hw-pets" placeholder="Ex.: Gato" />
      </div>

      <datalist id="hw-woods">{WOODS.map((w) => <option key={w.name} value={w.name} />)}</datalist>
      <datalist id="hw-cores">{CORES.map((c) => <option key={c.name} value={c.name} />)}</datalist>
      <datalist id="hw-patronus">{PATRONO_FORMAS.filter((p) => p.oficial).map((p) => <option key={p.name} value={p.name} label={p.en} />)}</datalist>
      <datalist id="hw-pets">{PETS.map((p) => <option key={p.name} value={p.name} />)}</datalist>

      {error && <p className="mt-4 text-sm font-semibold text-[#a6192e]">{error}</p>}

      <div className="mt-6 flex flex-wrap gap-2">
        <button
          type="submit"
          disabled={busy}
          className="inline-flex h-11 items-center gap-2 rounded-full bg-gold px-6 text-sm font-semibold text-[#1b1208] disabled:opacity-60 cursor-pointer"
        >
          {busy && <Loader2 className="h-4 w-4 animate-spin" />}
          Salvar no perfil
        </button>
        <button type="button" onClick={onCancel} className="h-11 rounded-full px-5 text-sm font-semibold text-mute hover:bg-surface-2 cursor-pointer">
          Cancelar
        </button>
      </div>
    </form>
  );
}

/** Número de polegadas de um texto como "11 ¾ polegadas" (NaN se não for um comprimento). */
function polegadas(text: string): number {
  const m = text.match(/^(\d+)\s*([¼½¾])?/);
  return m ? Number(m[1]) + ({ "¼": 0.25, "½": 0.5, "¾": 0.75 }[m[2] ?? ""] ?? 0) : NaN;
}

/** Põe o valor salvo antes na lista: comprimentos no lugar certo da ordem, o resto no começo. */
function comValorAntigo(options: string[], value: string): string[] {
  const n = polegadas(value);
  if (Number.isNaN(n)) return [value, ...options];
  const i = options.findIndex((o) => polegadas(o) > n);
  return i < 0 ? [...options, value] : [...options.slice(0, i), value, ...options.slice(i)];
}

/** Lista de escolha; um valor antigo que não está na lista continua aparecendo como opção. */
function Escolha({ label, value, onChange, options }: { label: string; value: string; onChange: (v: string) => void; options: string[] }) {
  const todas = value && !options.includes(value) ? comValorAntigo(options, value) : options;
  return (
    <label className="grid gap-1.5">
      <span className="text-[0.8125rem] text-mute">{label}</span>
      <select value={value} onChange={(e) => onChange(e.target.value)} className={`${field} cursor-pointer`}>
        <option value="">Não sei</option>
        {todas.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
    </label>
  );
}

function Field({ label, value, onChange, list, placeholder }: { label: string; value: string; onChange: (v: string) => void; list?: string; placeholder?: string }) {
  return (
    <label className="grid gap-1.5">
      <span className="text-[0.8125rem] text-mute">{label}</span>
      <input value={value} onChange={(e) => onChange(e.target.value)} list={list} placeholder={placeholder} maxLength={80} autoComplete="off" className={field} />
    </label>
  );
}
