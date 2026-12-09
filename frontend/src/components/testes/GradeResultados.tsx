import type { CSSProperties, ReactNode } from "react";

/** Colunas no computador para `n` cartões, sem deixar um sozinho na última linha (5 → 3+2, 6 → 3+3, 7 → 4+3). */
function colunas(n: number) {
  if (n <= 4) return n;
  if (n === 5 || n === 6 || n === 9) return 3;
  return 4;
}

/**
 * Grade dos resultados de um teste: as linhas incompletas ficam centralizadas, e o número de colunas
 * se ajusta à quantidade (2 no celular, até 3 no tablet, até 4 no computador).
 */
export default function GradeResultados({ n, children }: { n: number; children: ReactNode }) {
  const lg = colunas(n);
  // no tablet, 3 colunas, a não ser que sobre um sozinho (4 → 2+2, 16 → 2 por linha)
  const sm = Math.min(lg, 3) === 3 && n % 3 === 1 ? 2 : Math.min(lg, 3);
  const xs = Math.min(lg, 2);
  return (
    <div className="grade-resultados flex flex-wrap justify-center gap-3" style={{ "--xs": xs, "--sm": sm, "--lg": lg } as CSSProperties}>
      {children}
    </div>
  );
}
