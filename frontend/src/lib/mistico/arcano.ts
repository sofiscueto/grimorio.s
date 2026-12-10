/**
 * Arcano de nascimento: soma todos os dígitos da data (dd/mm/aaaa) e, enquanto passar de 22, soma os dígitos de novo.
 * O resultado (1 a 22) é um dos Arcanos Maiores; 22 é O Louco (a carta 0). Usa as mesmas cartas do teste do Tarot.
 */

import { ARCANOS } from "@/lib/testes/tarot";
import type { Categoria } from "@/lib/testes/comum";
import type { DataNascimento } from "./data";

const somaDigitos = (n: number) => String(n).split("").reduce((s, d) => s + Number(d), 0);

export interface ArcanoNascimento {
  /** Número da carta no baralho (0 = O Louco … 21 = O Mundo). */
  numero: number;
  carta: Categoria;
  /** As contas, para mostrar: ex. "1+2+0+3+1+9+9+8 = 33 → 3+3 = 6". */
  conta: string;
}

export function arcanoDeNascimento(d: DataNascimento): ArcanoNascimento {
  const digitos = `${String(d.dia).padStart(2, "0")}${String(d.mes).padStart(2, "0")}${d.ano}`.split("").map(Number);
  let n = digitos.reduce((s, x) => s + x, 0);
  const passos = [`${digitos.join("+")} = ${n}`];
  while (n > 22) {
    const proximo = somaDigitos(n);
    passos.push(`${String(n).split("").join("+")} = ${proximo}`);
    n = proximo;
  }
  const numero = n === 22 ? 0 : n;
  return { numero, carta: ARCANOS[numero], conta: passos.join(" → ") };
}
