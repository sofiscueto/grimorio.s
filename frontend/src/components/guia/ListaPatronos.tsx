"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Search, Sparkles } from "lucide-react";
import { patronusImage, slug } from "@/lib/hogwarts";
import { PATRONO_FORMAS } from "@/lib/patronos";

const FORMAS = [...PATRONO_FORMAS].sort((a, b) => a.name.localeCompare(b.name, "pt-BR"));
const sem = (t: string) => t.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

/** Todas as formas de patrono, com busca pelo nome (em português ou inglês). */
export default function ListaPatronos() {
  const [busca, setBusca] = useState("");
  const lista = useMemo(() => {
    const q = sem(busca.trim());
    return q ? FORMAS.filter((f) => sem(f.name).includes(q) || sem(f.en ?? "").includes(q)) : FORMAS;
  }, [busca]);

  return (
    <div>
      <label className="mx-auto mb-8 flex max-w-md items-center gap-2 rounded-full bg-glass px-4 py-2.5 ring-1 ring-glass-line focus-within:ring-violet/60">
        <Search className="h-4 w-4 text-mute" />
        <input
          value={busca}
          onChange={(e) => setBusca(e.target.value)}
          placeholder="Procurar um patrono (ex.: lontra, corça, otter)"
          className="w-full bg-transparent text-sm text-ink outline-none placeholder:text-mute"
        />
      </label>
      {lista.length === 0 && <p className="text-center text-mute">Nenhum patrono com esse nome.</p>}
      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-6">
        {lista.map((f) => {
          const img = patronusImage(f.name);
          return (
            <li key={f.name}>
              <Link href={`/hogwarts/patronos/${slug(f.name)}`} className="group block text-center">
                <span className="relative mx-auto flex aspect-square w-full items-center justify-center overflow-hidden rounded-2xl bg-[#0b1230] ring-1 ring-glass-line">
                  {img ? (
                    <Image src={img} alt="" fill sizes="180px" className="object-cover transition-transform duration-500 group-hover:scale-105" />
                  ) : (
                    <Sparkles className="h-8 w-8 text-[#8fb3ff]/60" />
                  )}
                </span>
                <span className="mt-2 block text-sm font-semibold text-ink">{f.name}</span>
                {f.de && !f.de.startsWith("só") && <span className="block text-xs text-mute">{f.de}</span>}
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
