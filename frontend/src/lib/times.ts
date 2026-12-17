"use client";

import { useEffect, useState } from "react";
import * as api from "@/lib/api";
import { OUTRO, type Categoria, type TesteDef, type TesteResult } from "@/lib/testes";
import type { TimeAdicionado } from "@/types";

/**
 * Times adicionados pelas pessoas (futebol e basquete). O resultado de quem escolheu um deles é "outro", com o id
 * em extra.time: aqui o site busca o time para mostrar o brasão, a cor e a cidade no lugar de "Outro time".
 */

/**
 * A cor do time, clara o bastante para o nome aparecer no fundo escuro do site: cores escuras (preto, azul-marinho)
 * vão sendo misturadas com branco até ficarem legíveis, como os cinzas dos times alvinegros da lista.
 */
export function corLegivel(hex: string): string {
  const m = /^#([0-9a-f]{6})$/i.exec(hex);
  if (!m) return hex;
  let [r, g, b] = [0, 2, 4].map((i) => parseInt(m[1].slice(i, i + 2), 16));
  const luz = () => (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
  for (let i = 0; i < 10 && luz() < 0.45; i++) [r, g, b] = [r, g, b].map((v) => Math.round(v + (255 - v) * 0.2));
  return `#${[r, g, b].map((v) => v.toString(16).padStart(2, "0")).join("")}`;
}

/** O time como categoria do teste (para a grade e para o resultado). */
export const categoriaDoTime = (t: TimeAdicionado): Categoria => ({
  key: `time-${t.id}`,
  name: t.nome,
  sigla: t.sigla ?? undefined,
  sub: t.cidade ?? undefined,
  emoji: "",
  color: corLegivel(t.cor),
  imagem: t.brasao_url,
  brasao: true,
  description: "",
});

/** Cada time buscado uma vez por visita (null: não existe mais, ou ainda não foi aprovado). */
const CACHE = new Map<number, Promise<TimeAdicionado | null>>();

function buscar(id: number) {
  let p = CACHE.get(id);
  if (!p) {
    p = api.buscarTime(id).catch(() => null);
    CACHE.set(id, p);
  }
  return p;
}

/** Guarda um time que o site já tem em mãos (ex.: logo depois de adicionar), para não buscar de novo. */
export const lembrarTime = (t: TimeAdicionado) => CACHE.set(t.id, Promise.resolve(t));

/** A categoria do resultado, com o time adicionado no lugar de "Outro time" quando for o caso. */
export function useCategoriaComTime(def: TesteDef, c: Categoria | undefined, r: TesteResult | undefined): Categoria | undefined {
  const id = def.escolha?.times && c?.key === OUTRO ? Number(r?.extra?.time) : NaN;
  const [time, setTime] = useState<{ id: number; t: TimeAdicionado | null } | null>(null);
  useEffect(() => {
    if (!Number.isInteger(id) || id <= 0) return;
    let vivo = true;
    void buscar(id).then((t) => vivo && setTime({ id, t }));
    return () => {
      vivo = false;
    };
  }, [id]);
  if (!c || !time || time.id !== id || !time.t) return c;
  return { ...categoriaDoTime(time.t), key: c.key, description: "Um time que a própria torcida trouxe para cá: o que vale é o coração." };
}
